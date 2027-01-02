#!/usr/bin/env python3
"""Generate clean, byte-accurate offline pack manifest (`packs/manifest.json`)
and lightweight base catalog (`app/src/main/assets/packs_catalog.json`) for ilm Grid prep.

Zero source-host/repo/CDN/Netlify branding is emitted in manifests or UI catalogs.
Every file byte count and SHA-256 checksum matches the real file served from `packs/data/`.
"""
import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PACKS_DIR = ROOT / "packs"
PACKS_DATA_DIR = PACKS_DIR / "data"
CATALOG_OUT = ROOT / "app" / "src" / "main" / "assets" / "packs_catalog.json"
APP_VERSION = "2.0"
APP_BUILD = 3


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def file_entry(rel_path: str, alias: str | None = None) -> dict:
    fp = ROOT / rel_path
    if not fp.exists():
        return {"path": rel_path, "alias": alias or rel_path, "bytes": 0, "sha256": None, "exists": False}
    return {
        "path": rel_path,
        "alias": alias or rel_path,
        "bytes": fp.stat().st_size,
        "sha256": sha256_file(fp),
        "exists": True,
    }


def make_pack(
    pack_id: str,
    title: str,
    category: str,
    medium: str,
    class_id: str | None,
    status: str,
    files: list[tuple[str, str]],
    extra_asset_files: list[tuple[str, str]] | None = None,
    notes: str = "",
) -> dict:
    f_entries = [file_entry(p, a) for p, a in files]
    a_entries = [file_entry(p, a) for p, a in (extra_asset_files or [])]
    total_bytes = sum(e["bytes"] for e in f_entries) + sum(e["bytes"] for e in a_entries)
    return {
        "id": pack_id,
        "title": title,
        "category": category,
        "medium": medium,
        "classId": class_id,
        "status": status,
        "installedByDefault": False,
        "version": f"{APP_VERSION}.{APP_BUILD}",
        "removableOffline": True,
        "preservesProgressOnRemove": True,
        "totalBytes": total_bytes,
        "totalMB": round(total_bytes / (1024 * 1024), 2),
        "fileCount": len(f_entries),
        "assetCount": len(a_entries),
        "files": f_entries,
        "assets": a_entries,
        "notes": notes,
    }


def build_all() -> tuple[dict, list[dict]]:
    # Sync jee_pyq_imgs_index.json paths first to packs/data/jee_pyq_imgs/
    imgs_idx_path = PACKS_DIR / "diagrams" / "jee_pyq_imgs_index.json"
    jee_extra_assets: list[tuple[str, str]] = []
    img_dir = PACKS_DATA_DIR / "jee_pyq_imgs"
    if img_dir.exists():
        img_entries = []
        existing_meta = {}
        if imgs_idx_path.exists():
            try:
                old = json.loads(imgs_idx_path.read_text(encoding="utf-8"))
                for im in old.get("images", []):
                    existing_meta[Path(im.get("path", "")).name] = im
            except Exception:
                pass
        tot_ib = 0
        for p in sorted(img_dir.glob("*.webp")):
            rel_p = f"packs/data/jee_pyq_imgs/{p.name}"
            alias = f"data/jee_pyq_imgs/{p.name}"
            sz = p.stat().st_size
            sh = sha256_file(p)
            tot_ib += sz
            jee_extra_assets.append((rel_p, alias))
            meta = dict(existing_meta.get(p.name, {}))
            meta["path"] = rel_p
            meta["webPath"] = alias
            meta["bytes"] = sz
            meta["sha256"] = sh
            img_entries.append(meta)
        imgs_idx_path.write_text(
            json.dumps(
                {
                    "schema": "ilm-jee-pyq-imgs-v2",
                    "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
                    "totalImages": len(img_entries),
                    "totalBytes": tot_ib,
                    "totalMB": round(tot_ib / (1024 * 1024), 2),
                    "images": img_entries,
                },
                indent=2,
                ensure_ascii=False,
            ),
            encoding="utf-8",
        )

    packs = [
        make_pack(
            pack_id="jee-2027",
            title="JEE (Main) 2027 — Full PCM",
            category="entrance",
            medium="en",
            class_id="jee_main",
            status="ready",
            files=[
                ("packs/data/jee_main_data.js", "data/jee_main_data.js"),
                ("packs/data/jee_physics_data.js", "data/jee_physics_data.js"),
                ("packs/data/jee_chemistry_data.js", "data/jee_chemistry_data.js"),
                ("packs/data/jee_maths_data.js", "data/jee_maths_data.js"),
                ("packs/data/jee_schedule_mocks_data.js", "data/jee_schedule_mocks_data.js"),
            ],
            extra_asset_files=jee_extra_assets,
            notes="54 units (270 sub-topics, 270 inline SVGs), 17 daily 75-Q quizzes, 3 cumulative 75-Q mocks, and 176 cropped white-background PYQ figures.",
        ),
        make_pack(
            pack_id="amu-eee-2027",
            title="AMU EEE 2027 — Full PCM (B.Tech)",
            category="entrance",
            medium="en",
            class_id="amu_eee",
            status="ready",
            files=[
                ("packs/data/amu_eee_data.js", "data/amu_eee_data.js"),
                ("packs/data/amu_eee_physics_data.js", "data/amu_eee_physics_data.js"),
                ("packs/data/amu_eee_chemistry_data.js", "data/amu_eee_chemistry_data.js"),
                ("packs/data/amu_eee_maths_data.js", "data/amu_eee_maths_data.js"),
            ],
            notes="60 units (19 Physics, 30 Chemistry, 11 Maths), 273 inline SVGs, 40 daily 30-Q quizzes, and 8 cumulative 60-Q mocks.",
        ),
        make_pack(
            pack_id="neet-pending",
            title="NEET (UG) — Syllabus Pending",
            category="entrance",
            medium="en",
            class_id=None,
            status="pending",
            files=[],
            notes="Reserved track. No syllabus pack available yet.",
        ),
        make_pack(
            pack_id="exam-bcom-sem3",
            title="B.Com 3rd Semester — 5 Subjects",
            category="exam_study",
            medium="en",
            class_id="bcom_3rd_sem",
            status="ready",
            files=[("packs/data/bcom_3rd_sem_data.js", "data/bcom_3rd_sem_data.js")],
            notes="5 subjects including Z030301 OMR with offline descriptive grading.",
        ),
        make_pack(
            pack_id="gtse-8-en",
            title="GTSE Coaching Scholarship — Class 8th (English)",
            category="scholarship_gtse",
            medium="en",
            class_id="gtse_class8",
            status="ready",
            files=[("packs/data/gtse_class8_data.js", "data/gtse_class8_data.js")],
            notes="Class 8th English GTSE syllabus, 5-day Namaz timetable, quizzes, and sample papers.",
        ),
        make_pack(
            pack_id="gtse-8-hi",
            title="GTSE Coaching Scholarship — Class 8th (Hindi)",
            category="scholarship_gtse",
            medium="hi",
            class_id=None,
            status="pending",
            files=[],
            notes="Reserved Hindi medium Class 8th GTSE pack.",
        ),
        make_pack(
            pack_id="gtse-10-en",
            title="GTSE Coaching Scholarship — Class 10th (English)",
            category="scholarship_gtse",
            medium="en",
            class_id="gtse_class10",
            status="ready",
            files=[("packs/data/gtse_class10_data.js", "data/gtse_class10_data.js")],
            notes="Class 10th English GTSE syllabus, 5-day Namaz timetable, quizzes, and sample papers.",
        ),
        make_pack(
            pack_id="gtse-10-hi",
            title="GTSE Coaching Scholarship — Class 10th (Hindi)",
            category="scholarship_gtse",
            medium="hi",
            class_id=None,
            status="pending",
            files=[],
            notes="Reserved Hindi medium Class 10th GTSE pack.",
        ),
        make_pack(
            pack_id="amp-nts-8-en",
            title="AMP NTS Scholarship — Class 8th (English)",
            category="scholarship_amp",
            medium="en",
            class_id="class8",
            status="ready",
            files=[("packs/data/class8_data.js", "data/class8_data.js")],
            notes="Class 8th English AMP NTS syllabus, schedules, quizzes, and sample papers.",
        ),
        make_pack(
            pack_id="amp-nts-8-hi",
            title="AMP NTS Scholarship — Class 8th (Hindi)",
            category="scholarship_amp",
            medium="hi",
            class_id="class8_hindi",
            status="ready",
            files=[("packs/data/class8_hindi_data.js", "data/class8_hindi_data.js")],
            notes="कक्षा 8 हिंदी माध्यम AMP NTS syllabus and sample papers.",
        ),
        make_pack(
            pack_id="amp-nts-9-hi",
            title="AMP NTS Scholarship — Class 9th (Hindi)",
            category="scholarship_amp",
            medium="hi",
            class_id="class9_hindi",
            status="ready",
            files=[("packs/data/class9_hindi_data.js", "data/class9_hindi_data.js")],
            notes="कक्षा 9 हिंदी माध्यम AMP NTS syllabus and sample papers.",
        ),
        make_pack(
            pack_id="amp-nts-10-en",
            title="AMP NTS Scholarship — Class 10th (English)",
            category="scholarship_amp",
            medium="en",
            class_id="class10",
            status="ready",
            files=[("packs/data/class10_data.js", "data/class10_data.js")],
            notes="Class 10th English AMP NTS syllabus, Namaz timetable, quizzes, and sample papers.",
        ),
        make_pack(
            pack_id="amp-nts-10-hi",
            title="AMP NTS Scholarship — Class 10th (Hindi)",
            category="scholarship_amp",
            medium="hi",
            class_id=None,
            status="pending",
            files=[],
            notes="Reserved Hindi medium Class 10th AMP NTS pack.",
        ),
        make_pack(
            pack_id="amp-nts-ug-en",
            title="AMP NTS Scholarship — UG / Degree College (English)",
            category="scholarship_amp",
            medium="en",
            class_id="ug",
            status="ready",
            files=[("packs/data/ug_data.js", "data/ug_data.js")],
            notes="UG English AMP NTS syllabus, schedules, quizzes, and sample papers.",
        ),
    ]

    ready_packs = [p for p in packs if p["status"] == "ready"]
    total_ready_bytes = sum(p["totalBytes"] for p in ready_packs)
    manifest = {
        "schema": "ilm-pack-manifest-v3",
        "appName": "ilm Grid prep",
        "applicationId": "com.techieverse.ilmgridprep",
        "appVersion": APP_VERSION,
        "appBuild": APP_BUILD,
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "contentRoot": "packs",
        "allLockedByDefault": True,
        "progressPreservationPolicy": {
            "removeOfflinePackKeepsProgress": True,
            "preservedLocalKeys": [
                "amp_nts_profiles_*",
                "amp_nts_state_*",
                "amp_nts_active_*",
                "ilm_grid_prep_study_timers_v1",
            ],
        },
        "summary": {
            "totalPacks": len(packs),
            "readyPacks": len(ready_packs),
            "pendingPacks": len(packs) - len(ready_packs),
            "totalReadyBytes": total_ready_bytes,
            "totalReadyMB": round(total_ready_bytes / (1024 * 1024), 2),
        },
        "packs": packs,
    }

    # Slim base catalog bundled inside APK (~4 KB, zero bulky file lists inside index.html)
    catalog = [
        {
            "id": p["id"],
            "title": p["title"],
            "category": p["category"],
            "medium": p["medium"],
            "classId": p["classId"],
            "status": p["status"],
            "version": p["version"],
            "totalBytes": p["totalBytes"],
            "totalMB": p["totalMB"],
            "fileCount": p["fileCount"],
            "assetCount": p["assetCount"],
            "notes": p["notes"],
        }
        for p in packs
    ]
    return manifest, catalog


def main():
    manifest, catalog = build_all()
    missing = [
        e["path"]
        for p in manifest["packs"]
        for e in (p["files"] + p["assets"])
        if not e["exists"]
    ]
    assert not missing, f"Missing pack files: {missing[:10]}"
    out = PACKS_DIR / "manifest.json"
    out.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    CATALOG_OUT.write_text(json.dumps(catalog, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Wrote {out} ({out.stat().st_size:,} bytes): {manifest['summary']}")
    print(f"Wrote {CATALOG_OUT} ({CATALOG_OUT.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
