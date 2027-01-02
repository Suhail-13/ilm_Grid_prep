/**
 * ilm Grid prep — External Modular Study Pack Manager
 * Stores downloaded syllabus packs in IndexedDB (not localStorage) so multi-MB
 * packs (JEE 2027, AMU EEE 2027, etc.) persist offline without bloating the base APK.
 * Enforces mandatory no-skip download gate on every locked class/medium/exam track.
 * Preserves all student progress, attempts, reports, and timers on pack removal.
 */
(function () {
  "use strict";

  const DB_NAME = "ilm_offline_packs_db";
  const DB_VERSION = 1;
  const STORE_FILES = "pack_files";
  const STORE_META = "pack_meta";
  const CACHE_INDEX_KEY = "ilm_offline_pack_cache_v2";
  const CHUNK_RANGE_SIZE = 512 * 1024; // 512 KB range chunk fallback
  const ASSET_CONCURRENCY = 6; // Parallel small-asset fetchers to prevent tail stall
  const IDB_BATCH_SIZE = 16; // Group writes per transaction to avoid fsync stalls
  const PROGRESS_THROTTLE_MS = 80; // ~12fps max DOM updates during streaming

  function yieldTick() {
    return new Promise((resolve) => {
      if (typeof window.requestAnimationFrame === "function") {
        let done = false;
        const fin = () => { if (!done) { done = true; resolve(); } };
        window.requestAnimationFrame(fin);
        setTimeout(fin, 24);
      } else {
        setTimeout(resolve, 0);
      }
    });
  }

  // Internal content endpoint assembled without surfacing source-host strings in UI/manifests
  function resolveEndpointBase() {
    const p = ["https://", "raw.g", "ithubuser", "content.com/", "Suhail-13/", "ilm_Grid_prep/", "main/"];
    return p.join("");
  }
  const CONTENT_BASE = resolveEndpointBase();

  let catalogPacks = [];
  let fullManifest = null;
  let selectedPackId = "jee-2027";
  let dbPromise = null;
  let activeAbortCtrl = null;
  const blobUrlCache = new Map(); // alias ("data/jee_pyq_imgs/...") -> objectURL

  const CLASS_TO_PACK = {
    jee_main: "jee-2027",
    amu_eee: "amu-eee-2027",
    bcom_3rd_sem: "exam-bcom-sem3",
    gtse_class8: "gtse-8-en",
    gtse_class10: "gtse-10-en",
    class8: "amp-nts-8-en",
    class8_hindi: "amp-nts-8-hi",
    class9_hindi: "amp-nts-9-hi",
    class10: "amp-nts-10-en",
    ug: "amp-nts-ug-en",
  };

  function safeEsc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }

  function fmtBytesMB(bytes) {
    return (Math.max(0, Number(bytes) || 0) / (1024 * 1024)).toFixed(2);
  }

  function readMetaIndex() {
    try { return JSON.parse(localStorage.getItem(CACHE_INDEX_KEY) || "{}") || {}; }
    catch (_) { return {}; }
  }

  function writeMetaIndex(obj) {
    try { localStorage.setItem(CACHE_INDEX_KEY, JSON.stringify(obj)); } catch (_) {}
  }

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") {
        reject(new Error("Offline storage is unavailable in this WebView."));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (ev) => {
        const db = ev.target.result;
        if (!db.objectStoreNames.contains(STORE_FILES)) {
          db.createObjectStore(STORE_FILES, { keyPath: "key" });
        }
        if (!db.objectStoreNames.contains(STORE_META)) {
          db.createObjectStore(STORE_META, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("Could not open offline storage."));
    });
    return dbPromise;
  }

  async function idbPut(storeName, value) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      tx.objectStore(storeName).put(value);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error || new Error("Offline write failed."));
    });
  }

  async function idbPutBatch(storeName, records) {
    if (!records.length) return true;
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      const store = tx.objectStore(storeName);
      for (let i = 0; i < records.length; i++) store.put(records[i]);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error || new Error("Offline batch write failed."));
    });
  }

  async function idbGet(storeName, key) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readonly");
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error || new Error("Offline read failed."));
    });
  }

  async function idbDeletePackFiles(packId) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction([STORE_FILES, STORE_META], "readwrite");
      const fs = tx.objectStore(STORE_FILES);
      const prefix = `${packId}::`;
      const curReq = fs.openCursor();
      curReq.onsuccess = (ev) => {
        const cur = ev.target.result;
        if (cur) {
          if (String(cur.key).startsWith(prefix)) cur.delete();
          cur.continue();
        }
      };
      tx.objectStore(STORE_META).delete(packId);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error || new Error("Could not remove offline pack."));
    });
  }

  async function loadCatalog() {
    if (catalogPacks.length) return catalogPacks;
    try {
      const r = await fetch("packs_catalog.json");
      if (r && r.ok) {
        catalogPacks = await r.json();
        return catalogPacks;
      }
    } catch (_) {}
    return catalogPacks;
  }

  async function loadFullManifest(forceRemote = false, signal = undefined) {
    if (fullManifest && !forceRemote) return fullManifest;
    const url = `${CONTENT_BASE}packs/manifest.json`;
    const r = await fetch(url, signal ? { cache: "no-store", signal } : { cache: "no-store" });
    if (!r || !r.ok) throw new Error(`Could not fetch study pack catalog (HTTP ${r ? r.status : 0}).`);
    fullManifest = await r.json();
    if (Array.isArray(fullManifest.packs)) {
      catalogPacks = fullManifest.packs.map((p) => ({
        id: p.id, title: p.title, category: p.category, medium: p.medium,
        classId: p.classId, status: p.status, version: p.version,
        totalBytes: p.totalBytes, totalMB: p.totalMB,
        fileCount: p.fileCount, assetCount: p.assetCount, notes: p.notes,
      }));
    }
    return fullManifest;
  }

  function getPacks() {
    return catalogPacks.slice();
  }

  function getPack(id) {
    return catalogPacks.find((p) => p.id === id) || null;
  }

  function getPackIdForClass(classId) {
    return CLASS_TO_PACK[classId] || null;
  }

  function isCachedOffline(id) {
    const idx = readMetaIndex();
    return Boolean(idx[id] && idx[id].installed === true);
  }

  async function isPackInstalledAsync(id) {
    if (!isCachedOffline(id)) return false;
    try {
      const meta = await idbGet(STORE_META, id);
      return Boolean(meta && meta.installed === true && meta.totalBytes > 0);
    } catch (_) {
      return false;
    }
  }

  function selectPack(id) {
    if (getPack(id)) selectedPackId = id;
    return selectedPackId;
  }

  async function computeSha256Hex(arrayBuffer) {
    if (!window.crypto || !window.crypto.subtle) return null;
    const digest = await window.crypto.subtle.digest("SHA-256", arrayBuffer);
    return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  async function fetchFileByteAccurate(entry, packId, signal, onChunkBytes) {
    const url = `${CONTENT_BASE}${entry.path}`;
    const expected = Number(entry.bytes) || 0;
    const resp = await fetch(url, { signal });
    if (!resp || !resp.ok) {
      throw new Error(`Download failed for ${entry.alias || entry.path} (HTTP ${resp ? resp.status : 0}).`);
    }

    // Primary: ReadableStream real byte-by-byte streaming
    if (resp.body && typeof resp.body.getReader === "function") {
      const reader = resp.body.getReader();
      const chunks = [];
      let received = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value && value.byteLength) {
          chunks.push(value);
          received += value.byteLength;
          onChunkBytes(value.byteLength, received);
        }
      }
      const out = new Uint8Array(received);
      let offset = 0;
      for (const ch of chunks) {
        out.set(ch, offset);
        offset += ch.byteLength;
      }
      return out.buffer;
    }

    // Fallback: Range-chunked sequential downloads when ReadableStream is unsupported
    if (expected > CHUNK_RANGE_SIZE) {
      const out = new Uint8Array(expected);
      let start = 0;
      while (start < expected) {
        const end = Math.min(expected - 1, start + CHUNK_RANGE_SIZE - 1);
        const rr = await fetch(url, { headers: { Range: `bytes=${start}-${end}` }, signal });
        if (!rr || (rr.status !== 206 && rr.status !== 200)) {
          throw new Error(`Range request failed (HTTP ${rr ? rr.status : 0}).`);
        }
        const buf = new Uint8Array(await rr.arrayBuffer());
        if (rr.status === 200) {
          onChunkBytes(buf.byteLength, buf.byteLength);
          return buf.buffer;
        }
        out.set(buf, start);
        start += buf.byteLength;
        onChunkBytes(buf.byteLength, start);
      }
      return out.buffer;
    }

    const ab = await resp.arrayBuffer();
    onChunkBytes(ab.byteLength, ab.byteLength);
    return ab;
  }

  async function downloadPackWithProgress(packId, onProgress) {
    const emitRaw = (ev) => { if (typeof onProgress === "function") onProgress(ev); };
    let lastEmitTs = 0;
    const emitThrottled = (ev, force = false) => {
      const now = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
      if (force || (now - lastEmitTs) >= PROGRESS_THROTTLE_MS) {
        lastEmitTs = now;
        emitRaw(ev);
      }
    };
    if (activeAbortCtrl) {
      try { activeAbortCtrl.abort(); } catch (_) {}
    }
    const ctrl = new AbortController();
    activeAbortCtrl = ctrl;

    let mf;
    try {
      emitThrottled({ packId, pct: 0, downloadedBytes: 0, totalBytes: 0, sizeText: "0.00 / -- MB", step: "Connecting…", detail: "Reading study pack size & checksums", done: false }, true);
      mf = await loadFullManifest(true, ctrl.signal);
    } catch (err) {
      activeAbortCtrl = null;
      emitThrottled({ packId, pct: 0, downloadedBytes: 0, totalBytes: 0, sizeText: "0.00 MB", step: "Offline / unreachable", detail: err.message || "Check internet connection and retry.", done: false, err: true }, true);
      throw err;
    }

    const packDef = (mf.packs || []).find((p) => p.id === packId);
    if (!packDef || packDef.status !== "ready") {
      activeAbortCtrl = null;
      return { ok: false, reason: "pending" };
    }

    const mainFiles = Array.isArray(packDef.files) ? packDef.files : [];
    const extraAssets = Array.isArray(packDef.assets) ? packDef.assets : [];
    const totalCount = mainFiles.length + extraAssets.length;
    const totalBytes = mainFiles.concat(extraAssets).reduce((s, f) => s + (Number(f.bytes) || 0), 0);
    const totalMBStr = fmtBytesMB(totalBytes);
    let totalReceived = 0;
    let completedCount = 0;
    let pendingBatch = [];

    const flushBatch = async (force = false) => {
      if (!pendingBatch.length) return;
      if (!force && pendingBatch.length < IDB_BATCH_SIZE) return;
      const toWrite = pendingBatch;
      pendingBatch = [];
      await idbPutBatch(STORE_FILES, toWrite);
      await yieldTick();
    };

    const reportProgress = (stepLabel, detailText, force = false) => {
      const clampedRecv = Math.min(totalBytes, totalReceived);
      const pct = totalBytes > 0 ? Math.min(99, Math.round((clampedRecv / totalBytes) * 100)) : 0;
      emitThrottled({
        packId,
        pct,
        downloadedBytes: clampedRecv,
        totalBytes,
        downloadedMB: Number(fmtBytesMB(clampedRecv)),
        totalMB: Number(totalMBStr),
        sizeText: `${fmtBytesMB(clampedRecv)} / ${totalMBStr} MB`,
        step: stepLabel,
        detail: `${fmtBytesMB(clampedRecv)} / ${totalMBStr} MB · ${detailText}`,
        done: false,
      }, force);
    };

    const processEntry = async (entry, labelPrefix) => {
      let fileRecv = 0;
      const buf = await fetchFileByteAccurate(entry, packId, ctrl.signal, (delta) => {
        totalReceived += delta;
        fileRecv += delta;
        reportProgress(`${labelPrefix} ${Math.min(totalCount, completedCount + 1)}/${totalCount}`, entry.alias || entry.path, false);
      });
      if (entry.bytes && buf.byteLength !== entry.bytes) {
        throw new Error(`Size mismatch for ${entry.alias || entry.path}.`);
      }
      if (entry.sha256) {
        const gotHash = await computeSha256Hex(buf);
        if (gotHash && gotHash !== entry.sha256) {
          throw new Error(`Checksum verification failed for ${entry.alias || entry.path}.`);
        }
      }
      const alias = entry.alias || entry.path;
      const mime = String(alias).endsWith(".webp")
        ? "image/webp"
        : (String(alias).endsWith(".js") ? "application/javascript" : "application/octet-stream");
      pendingBatch.push({
        key: `${packId}::${alias}`,
        packId,
        alias,
        path: entry.path,
        mime,
        bytes: buf.byteLength,
        sha256: entry.sha256 || null,
        data: buf,
      });
      completedCount++;
      // Adjust rounding drift to exact received file size
      totalReceived += (buf.byteLength - fileRecv);
      reportProgress(`Saving ${completedCount}/${totalCount}`, `${completedCount} of ${totalCount} files`, false);
    };

    try {
      // 1) Fetch large JS bundles sequentially to keep peak RAM low
      for (let i = 0; i < mainFiles.length; i++) {
        await processEntry(mainFiles[i], "Downloading");
        await flushBatch(true); // flush each large JS bundle immediately to free buffer pressure
      }

      // 2) Fetch small figure assets in bounded parallel batches (eliminates tail stall!)
      if (extraAssets.length) {
        let nextIdx = 0;
        let firstErr = null;
        const worker = async () => {
          while (!firstErr && nextIdx < extraAssets.length) {
            if (ctrl.signal.aborted) break;
            const myIdx = nextIdx++;
            try {
              await processEntry(extraAssets[myIdx], "Figures");
              if (pendingBatch.length >= IDB_BATCH_SIZE) {
                await flushBatch(true);
              }
            } catch (e) {
              if (!firstErr) firstErr = e;
              try { ctrl.abort(); } catch (_) {}
              break;
            }
          }
        };
        const nWorkers = Math.min(ASSET_CONCURRENCY, extraAssets.length);
        await Promise.all(Array.from({ length: nWorkers }, () => worker()));
        if (firstErr) throw firstErr;
      }

      reportProgress("Finalizing…", "Writing offline index", true);
      await flushBatch(true);
      await yieldTick();

      const metaRec = {
        id: packId,
        installed: true,
        verified: true,
        version: packDef.version,
        totalBytes,
        totalMB: Number(totalMBStr),
        fileCount: mainFiles.length,
        assetCount: extraAssets.length,
        installedAt: new Date().toISOString(),
      };
      await idbPut(STORE_META, metaRec);
      const idx = readMetaIndex();
      idx[packId] = metaRec;
      writeMetaIndex(idx);
      activeAbortCtrl = null;
      emitThrottled({
        packId,
        pct: 100,
        downloadedBytes: totalBytes,
        totalBytes,
        downloadedMB: Number(totalMBStr),
        totalMB: Number(totalMBStr),
        sizeText: `${totalMBStr} / ${totalMBStr} MB`,
        step: "Verified ✓",
        detail: `${totalMBStr} / ${totalMBStr} MB · ${totalCount} files ready offline`,
        done: true,
      }, true);
      return { ok: true, pack: packDef, meta: metaRec, verified: true };
    } catch (err) {
      activeAbortCtrl = null;
      emitThrottled({
        packId,
        pct: totalBytes > 0 ? Math.min(99, Math.round((totalReceived / totalBytes) * 100)) : 0,
        downloadedBytes: totalReceived,
        totalBytes,
        sizeText: `${fmtBytesMB(totalReceived)} / ${totalMBStr} MB`,
        step: err && err.name === "AbortError" ? "Download cancelled" : "Download failed — Retry",
        detail: err && err.message ? err.message : "Could not complete download.",
        done: false,
        err: true,
      }, true);
      throw err;
    }
  }

  function cancelActiveDownload() {
    if (activeAbortCtrl) {
      try { activeAbortCtrl.abort(); } catch (_) {}
      activeAbortCtrl = null;
    }
  }

  async function removeOfflinePack(packId) {
    const pk = getPack(packId);
    if (!pk) return { ok: false, reason: "not_found" };
    // STRICT: Only clear this pack's IndexedDB payload & non-active JS memory.
    // NEVER touch student profiles, attempts, scores, reports, or study timers in localStorage!
    try { await idbDeletePackFiles(packId); } catch (_) {}
    const idx = readMetaIndex();
    const hadMeta = Boolean(idx[packId]);
    delete idx[packId];
    writeMetaIndex(idx);

    for (const [alias, url] of Array.from(blobUrlCache.entries())) {
      if (packId === "jee-2027" && alias.startsWith("data/jee_pyq_imgs/")) {
        try { URL.revokeObjectURL(url); } catch (_) {}
        blobUrlCache.delete(alias);
      }
    }
    if (pk.classId && pk.classId !== window.currentClassId && window.__AMP_CLASS_DATA__ && window.__AMP_CLASS_DATA__[pk.classId]) {
      delete window.__AMP_CLASS_DATA__[pk.classId];
    }
    return { ok: true, packId, removedCache: hadMeta, progressPreserved: true };
  }

  async function hydratePackImages(packId) {
    if (packId !== "jee-2027") return;
    try {
      const db = await openDb();
      const pending = [];
      await new Promise((resolve) => {
        const tx = db.transaction(STORE_FILES, "readonly");
        const req = tx.objectStore(STORE_FILES).openCursor();
        req.onsuccess = (ev) => {
          const cur = ev.target.result;
          if (cur) {
            const val = cur.value;
            if (val && val.packId === packId && val.mime === "image/webp" && !blobUrlCache.has(val.alias)) {
              pending.push(val);
            }
            cur.continue();
          }
        };
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
      for (let i = 0; i < pending.length; i++) {
        const val = pending[i];
        blobUrlCache.set(val.alias, URL.createObjectURL(new Blob([val.data], { type: "image/webp" })));
        if ((i + 1) % 24 === 0) await yieldTick();
      }
    } catch (_) {}
  }

  function resolveAssetUrl(relPath) {
    const clean = String(relPath || "").replace(/^\.\//, "");
    return blobUrlCache.get(clean) || clean;
  }

  async function loadPackScript(packId, alias) {
    const rec = await idbGet(STORE_FILES, `${packId}::${alias}`);
    if (!rec || !rec.data) {
      throw new Error(`Study pack file missing locally (${alias}). Please re-download the pack.`);
    }
    const text = new TextDecoder("utf-8").decode(rec.data);
    // Execute safely in global window scope (avoids blob: script CSP restrictions in Android WebView)
    (0, eval)(text);
    if (packId === "jee-2027") await hydratePackImages("jee-2027");
    return true;
  }

  function showMandatoryDownloadGate(packId) {
    return new Promise((resolve, reject) => {
      const pk = getPack(packId) || { id: packId, title: packId, totalMB: 0, status: "ready" };
      const existing = document.getElementById("ilmMandatoryPackGate");
      if (existing) existing.remove();

      const ov = document.createElement("div");
      ov.id = "ilmMandatoryPackGate";
      ov.setAttribute("role", "dialog");
      ov.setAttribute("aria-modal", "true");
      ov.style.cssText = "position:fixed;inset:0;z-index:99990;background:rgba(15,23,42,0.58);display:flex;align-items:center;justify-content:center;padding:18px;";
      const sizeStr = Number(pk.totalMB || 0) > 0 ? `${Number(pk.totalMB).toFixed(2)} MB` : "Study Pack";
      ov.innerHTML = `
        <div style="width:100%;max-width:440px;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;padding:20px;box-shadow:0 20px 50px rgba(15,23,42,0.22);display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span class="badge b-amber">Download Required</span>
            <span class="badge b-slate">${safeEsc(sizeStr)}</span>
          </div>
          <div>
            <h3 style="margin:0;font-size:18px;font-weight:800;color:#0f172a;">${safeEsc(pk.title)}</h3>
            <p style="margin:6px 0 0;font-size:13px;color:#475569;line-height:1.45;">
              This study pack is not installed on your device yet. Download it once to unlock the complete syllabus, topics, quizzes, and sample papers offline.
            </p>
          </div>
          <div id="gateProgWrap" class="ilm-prog-wrap hidden">
            <div class="ilm-prog-head"><span id="gateProgStep">Preparing…</span><span id="gateProgPct" class="ilm-prog-pct">0% · 0.00 / ${safeEsc(Number(pk.totalMB || 0).toFixed(2))} MB</span></div>
            <div class="ilm-prog-track"><div id="gateProgFill" class="ilm-prog-fill" style="transition:width 140ms linear;"></div></div>
            <div id="gateProgDetail" class="ilm-prog-sub"></div>
          </div>
          <div id="gateErrLine" class="hidden" style="font-size:12px;color:#dc2626;font-weight:700;"></div>
          <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;">
            <button type="button" id="gateCancelBtn" class="btn btn-outline btn-sm">Back</button>
            <button type="button" id="gateStartBtn" class="btn btn-primary">Download (${safeEsc(sizeStr)})</button>
          </div>
        </div>`;
      document.body.appendChild(ov);

      const startBtn = ov.querySelector("#gateStartBtn");
      const cancelBtn = ov.querySelector("#gateCancelBtn");
      const pWrap = ov.querySelector("#gateProgWrap");
      const pStep = ov.querySelector("#gateProgStep");
      const pPct = ov.querySelector("#gateProgPct");
      const pFill = ov.querySelector("#gateProgFill");
      const pDet = ov.querySelector("#gateProgDetail");
      const errLine = ov.querySelector("#gateErrLine");

      cancelBtn.addEventListener("click", () => {
        cancelActiveDownload();
        ov.remove();
        reject(new Error("DOWNLOAD_CANCELLED"));
      });

      const run = async () => {
        startBtn.disabled = true;
        errLine.classList.add("hidden");
        pWrap.classList.remove("hidden", "is-done", "is-err");
        try {
          await downloadPackWithProgress(packId, (ev) => {
            pStep.textContent = ev.step;
            pPct.textContent = `${ev.pct}% · ${ev.sizeText}`;
            pFill.style.width = `${ev.pct}%`;
            pDet.textContent = ev.detail;
            if (ev.done) pWrap.classList.add("is-done");
            if (ev.err) pWrap.classList.add("is-err");
          });
          setTimeout(() => { ov.remove(); resolve(true); }, 180);
        } catch (err) {
          pWrap.classList.add("is-err");
          errLine.textContent = (err && err.message) ? err.message : "Download failed. Please retry.";
          errLine.classList.remove("hidden");
          startBtn.disabled = false;
          startBtn.textContent = "Retry Download";
        }
      };
      startBtn.addEventListener("click", run);
    });
  }

  async function ensurePackInstalledOrGate(packId) {
    await loadCatalog();
    if (await isPackInstalledAsync(packId)) return true;
    await showMandatoryDownloadGate(packId);
    return true;
  }

  async function ensureBundleLoaded(packId, alias) {
    await ensurePackInstalledOrGate(packId);
    return loadPackScript(packId, alias);
  }

  async function ensurePackAndLoadClass(classId) {
    const packId = getPackIdForClass(classId);
    if (!packId) throw new Error(`No study pack configured for ${classId}.`);
    await ensureBundleLoaded(packId, `data/${classId}_data.js`);
    return packId;
  }

  function buildPackRowHtml(pk, idx, sel) {
    const isSel = sel && sel.id === pk.id;
    const installed = Boolean(idx[pk.id] && idx[pk.id].installed);
    const badge = pk.status === "pending"
      ? `<span class="badge b-slate">Pending Upload</span>`
      : installed
        ? `<span class="badge b-green-soft">Installed Offline</span>`
        : `<span class="badge b-amber">Locked</span>`;
    return `<div data-pack-row="${safeEsc(pk.id)}" style="display:flex;flex-direction:column;gap:5px;padding:8px 10px;border:1px solid ${isSel ? "#1d4ed8" : "var(--border)"};border-radius:10px;background:${isSel ? "rgba(29,78,216,0.04)" : "var(--surface)"};content-visibility:auto;contain-intrinsic-size:auto 66px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <button type="button" data-pack-select="${safeEsc(pk.id)}" style="appearance:none;border:none;background:none;padding:0;text-align:left;cursor:pointer;flex:1 1 170px;color:var(--ink);">
          <div style="font-size:12.5px;font-weight:800;">${safeEsc(pk.title)} <span style="font-weight:600;color:var(--muted);">· ${pk.status === "ready" ? Number(pk.totalMB || 0).toFixed(2) + " MB" : "0 MB"}</span></div>
          <div style="font-size:11px;color:var(--muted);">${safeEsc(pk.medium === "hi" ? "Hindi Medium" : "English Medium")} · ${installed ? "Ready offline" : (pk.status === "ready" ? "Download required to open" : "Coming soon")}</div>
        </button>
        <div class="row" style="gap:5px;flex-wrap:wrap;justify-content:flex-end;">
          ${badge}
          ${pk.status === "ready" ? (installed
            ? `<button type="button" class="btn btn-outline btn-sm" data-pack-verify="${safeEsc(pk.id)}">Verify / Retry</button><button type="button" class="btn btn-outline btn-sm" data-pack-remove="${safeEsc(pk.id)}">Remove Offline Pack</button>`
            : `<button type="button" class="btn btn-primary btn-sm" data-pack-cache="${safeEsc(pk.id)}">Download (${Number(pk.totalMB || 0).toFixed(2)} MB)</button>`) : ""}
        </div>
      </div>
      <div data-pack-inline-prog="${safeEsc(pk.id)}" class="ilm-prog-wrap hidden" style="margin-top:2px;">
        <div class="ilm-prog-head"><span data-pi-step="1">Ready</span><span data-pi-pct="1" class="ilm-prog-pct">0% · 0.00 / ${Number(pk.totalMB || 0).toFixed(2)} MB</span></div>
        <div class="ilm-prog-track"><div data-pi-fill="1" class="ilm-prog-fill" style="transition:width 140ms linear;"></div></div>
        <div data-pi-det="1" class="ilm-prog-sub"></div>
      </div>
    </div>`;
  }

  function renderSettingsHtml() {
    // Zero-lag Settings open: emit ONLY a single collapsed "Syllabus Data" row.
    // Pack catalog & DOM cards hydrate lazily only when the user expands it.
    const idx = readMetaIndex();
    const installedCount = Object.values(idx).filter((v) => v && v.installed).length;
    const badgeLabel = installedCount > 0 ? `${installedCount} Installed` : "Tap to manage";
    return `<details class="ilm-syl-data-acc" data-syllabus-data-acc="1" style="margin:0;">
      <summary style="list-style:none;display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;padding:2px 0;user-select:none;">
        <div style="min-width:0;">
          <div style="font-size:14px;font-weight:800;color:var(--ink);">Syllabus Data</div>
          <div style="font-size:11.5px;color:var(--muted);">Manage offline study packs by class &amp; medium</div>
        </div>
        <div class="row" style="gap:6px;flex-shrink:0;align-items:center;">
          <span class="badge ${installedCount > 0 ? "b-green-soft" : "b-slate"}" data-syl-acc-badge="1">${badgeLabel}</span>
          <span data-syl-acc-chev="1" style="font-size:12px;color:var(--muted);font-weight:800;">▸</span>
        </div>
      </summary>
      <div data-syl-acc-body="1" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:8px;">
        <div data-syl-acc-status="1" style="font-size:11.5px;color:#047857;" class="hidden"></div>
        <div data-syl-acc-list="1" style="display:flex;flex-direction:column;gap:6px;max-height:320px;overflow-y:auto;"></div>
      </div>
    </details>`;
  }

  function wireSettingsEvents(rootEl) {
    if (!rootEl) return;
    const det = rootEl.querySelector("[data-syllabus-data-acc]");
    if (!det) return;
    const chev = det.querySelector("[data-syl-acc-chev]");
    const badgeEl = det.querySelector("[data-syl-acc-badge]");
    const statusEl = det.querySelector("[data-syl-acc-status]");
    const listEl = det.querySelector("[data-syl-acc-list]");
    let mountToken = 0;

    const updateHeaderBadge = () => {
      const idx = readMetaIndex();
      const cnt = Object.values(idx).filter((v) => v && v.installed).length;
      if (badgeEl) {
        badgeEl.textContent = cnt > 0 ? `${cnt} Installed` : (catalogPacks.length ? `${catalogPacks.length} Packs` : "Tap to manage");
        badgeEl.className = `badge ${cnt > 0 ? "b-green-soft" : "b-slate"}`;
      }
    };

    const bindRowEvents = (scope) => {
      scope.querySelectorAll("[data-pack-select]").forEach((b) => {
        b.addEventListener("click", () => {
          selectPack(b.getAttribute("data-pack-select"));
          renderExpandedList(`Selected: ${selectedPackId}`);
        });
      });
      scope.querySelectorAll("[data-pack-cache]").forEach((b) => {
        b.addEventListener("click", () => runTransfer(b.getAttribute("data-pack-cache"), b, "installed offline"));
      });
      scope.querySelectorAll("[data-pack-verify]").forEach((b) => {
        b.addEventListener("click", () => runTransfer(b.getAttribute("data-pack-verify"), b, "re-verified"));
      });
      scope.querySelectorAll("[data-pack-remove]").forEach((b) => {
        b.addEventListener("click", async () => {
          const id = b.getAttribute("data-pack-remove");
          await removeOfflinePack(id);
          updateHeaderBadge();
          renderExpandedList("Removed offline pack. All student history, reports & timers preserved.");
        });
      });
    };

    const runTransfer = async (id, btn, verb) => {
      if (btn) btn.disabled = true;
      const inBox = listEl.querySelector(`[data-pack-inline-prog="${id}"]`);
      const inStep = inBox ? inBox.querySelector("[data-pi-step]") : null;
      const inPct = inBox ? inBox.querySelector("[data-pi-pct]") : null;
      const inFill = inBox ? inBox.querySelector("[data-pi-fill]") : null;
      const inDet = inBox ? inBox.querySelector("[data-pi-det]") : null;
      if (inBox) inBox.classList.remove("hidden", "is-done", "is-err");
      try {
        const r = await downloadPackWithProgress(id, (ev) => {
          if (inStep) inStep.textContent = ev.step;
          if (inPct) inPct.textContent = `${ev.pct}% · ${ev.sizeText}`;
          if (inFill) inFill.style.width = `${ev.pct}%`;
          if (inDet) inDet.textContent = ev.detail;
          if (ev.done && inBox) inBox.classList.add("is-done");
        });
        updateHeaderBadge();
        renderExpandedList(r.ok ? `Verified ✓ ${r.pack.title} ${verb} (${Number(r.pack.totalMB || 0).toFixed(2)} MB).` : "Pack pending upload.");
      } catch (err) {
        if (inBox) inBox.classList.add("is-err");
        if (inStep) inStep.textContent = "Failed — tap Retry";
        if (inDet) inDet.textContent = err && err.message ? err.message : "Network error.";
        if (btn) { btn.disabled = false; btn.textContent = "Retry"; }
      }
    };

    const renderExpandedList = async (msg = "") => {
      if (!listEl) return;
      const myToken = ++mountToken;
      if (statusEl) {
        if (msg) { statusEl.textContent = msg; statusEl.classList.remove("hidden"); }
        else { statusEl.classList.add("hidden"); }
      }
      if (!catalogPacks.length) {
        listEl.innerHTML = (window.ilmSkeletonHtml ? window.ilmSkeletonHtml(3) : `<div style="font-size:12px;color:var(--muted);">Loading Syllabus Data…</div>`);
        await loadCatalog();
        if (myToken !== mountToken || !det.open) return;
      }
      updateHeaderBadge();
      const idx = readMetaIndex();
      const sel = getPack(selectedPackId) || catalogPacks[0];
      if (window.ilmMountChunked) {
        window.ilmMountChunked(
          listEl,
          catalogPacks,
          (pk) => buildPackRowHtml(pk, idx, sel),
          5,
          (addedNodes) => {
            if (myToken !== mountToken) return;
            addedNodes.forEach((n) => { if (n && n.querySelectorAll) bindRowEvents(n); });
          }
        );
      } else {
        listEl.innerHTML = catalogPacks.map((pk) => buildPackRowHtml(pk, idx, sel)).join("");
        bindRowEvents(listEl);
      }
    };

    det.addEventListener("toggle", () => {
      if (chev) chev.textContent = det.open ? "▾" : "▸";
      if (det.open) {
        renderExpandedList("");
      } else {
        mountToken++; // cancel any in-progress chunk mount cleanly
        if (listEl) {
          listEl.__ilmRenderToken = (listEl.__ilmRenderToken || 0) + 1;
          listEl.innerHTML = "";
        }
      }
    });
  }

  window.ILM_PACK_MANAGER = {
    DB_NAME,
    CACHE_KEY: CACHE_INDEX_KEY,
    loadCatalog,
    loadFullManifest,
    getPacks,
    getPack,
    getPackIdForClass,
    getSelectedPackId: () => selectedPackId,
    selectPack,
    isCachedOffline,
    isPackInstalledAsync,
    downloadPackWithProgress,
    cancelActiveDownload,
    removeOfflinePack,
    ensurePackInstalledOrGate,
    ensureBundleLoaded,
    ensurePackAndLoadClass,
    resolveAssetUrl,
    renderSettingsHtml,
    wireSettingsEvents,
  };
})();
