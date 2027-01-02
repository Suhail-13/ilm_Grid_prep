#!/usr/bin/env python3
"""Generate GitHub-only offline pack manifest (`packs/manifest.json`) for ilm Grid prep.

Covers every class, medium, scholarship, semester, and entrance track found in the repo.
Hosting is strictly GitHub raw URLs (NO Netlify, NO third-party CDN, NO oversized binaries).
"""
import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "app" / "src" / "main" / "assets" / "data"
PACKS_DIR = ROOT / "packs"
GH_OWNER_REPO = "Suhail-13/ilm_Grid_prep"
GH_BRANCH = "main"
GH_RAW_BASE = f"https://raw.githubusercontent.com/{GH_OWNER_REPO}/{GH_BRANCH}"
APP_VERSION = "2.0"
APP_BUILD = 3


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def file_entry(rel_path: str) -> dict:
    fp = ROOT / rel_path
    if not fp.exists():
        return {"path": rel_path, "url": f"{GH_RAW_BASE}/{rel_path}", "bytes": 0, "sha256": None, "exists": False}
    return {
        "path": rel_path,
        "url": f"{GH_RAW_BASE}/{rel_path}",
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
    files: list[str],
    split_manifests: list[str] | None = None,
    notes: str = "",
) -> dict:
    f_entries = [file_entry(f) for f in files]
    m_entries = [file_entry(m) for m in (split_manifests or [])]
    total_bytes = sum(e["bytes"] for e in f_entries) + sum(e["bytes"] for e in m_entries)
    return {
        "id": pack_id,
        "title": title,
        "category": category,
        "medium": medium,
        "classId": class_id,
        "status": status,
        "version": f"{APP_VERSION}.{APP_BUILD}",
        "removableOffline": True,
        "preservesProgressOnRemove": True,
        "totalBytes": total_bytes,
        "totalMB": round(total_bytes / (1024 * 1024), 2),
        "files": f_entries,
        "splitAssetManifests": m_entries,
        "notes": notes,
    }


def build_manifest() -> dict:
    packs = [
        make_pack(
            pack_id="jee-2027",
            title="JEE (Main) 2027 — Full PCM",
            category="entrance",
            medium="en",
            class_id="jee_main",
            status="ready",
            files=[
                "app/src/main/assets/data/jee_main_data.js",
                "app/src/main/assets/data/jee_physics_data.js",
                "app/src/main/assets/data/jee_chemistry_data.js",
                "app/src/main/assets/data/jee_maths_data.js",
                "app/src/main/assets/data/jee_schedule_mocks_data.js",
            ],
            split_manifests=[
                "packs/diagrams/jee_physics_diagrams.json",
                "packs/diagrams/jee_chemistry_diagrams.json",
                "packs/diagrams/jee_maths_diagrams.json",
                "packs/diagrams/jee_question_pngs_ocr_queue.json",
                "packs/diagrams/jee_pyq_imgs_index.json",
            ],
            notes="54 units (270 sub-topics, 270 valid inline SVGs), 17 daily 75-Q quizzes, 3 cumulative 75-Q mocks, 1,760 verified 15-digit PYQ IDs (664 2025 PYQs retained), 176 cropped #FFFFFF WebP figures in data/jee_pyq_imgs/ (2.96 MB).",
        ),
        make_pack(
            pack_id="amu-eee-2027",
            title="AMU EEE 2027 — Full PCM (B.Tech)",
            category="entrance",
            medium="en",
            class_id="amu_eee",
            status="ready",
            files=[
                "app/src/main/assets/data/amu_eee_data.js",
                "app/src/main/assets/data/amu_eee_physics_data.js",
                "app/src/main/assets/data/amu_eee_chemistry_data.js",
                "app/src/main/assets/data/amu_eee_maths_data.js",
            ],
            notes="60 units (19 Physics, 30 Chemistry, 11 Maths), 273 valid inline SVGs (228 topic + 45 question), 40 daily 30-Q quizzes, 8 cumulative 60-Q mocks. No other AMU degree/diploma tracks exist in the repo yet.",
        ),
        make_pack(
            pack_id="neet-pending",
            title="NEET (UG) — Syllabus Pending",
            category="entrance",
            medium="en",
            class_id=None,
            status="pending",
            files=["syllabus_data/syllabus_data_neet/README.md"],
            notes="Reserved stub only; no NEET syllabus or question bank uploaded yet.",
        ),
        make_pack(
            pack_id="exam-bcom-sem3",
            title="B.Com 3rd Semester — 5 Subjects",
            category="exam_study",
            medium="en",
            class_id="bcom_3rd_sem",
            status="ready",
            files=["app/src/main/assets/data/bcom_3rd_sem_data.js"],
            notes="BRF, Cost Accounting, Company Law, Office Management & Human Values/Env. (Z030301 OMR) with offline descriptive grading.",
        ),
        make_pack(
            pack_id="gtse-8-en",
            title="GTSE Coaching Scholarship — Class 8th (English)",
            category="scholarship_gtse",
            medium="en",
            class_id="gtse_class8",
            status="ready",
            files=["app/src/main/assets/data/gtse_class8_data.js"],
            notes="English medium Class 8th GTSE syllabus, 5-day Namaz timetable, daily quizzes & Sample Papers 1–2.",
        ),
        make_pack(
            pack_id="gtse-8-hi",
            title="GTSE Coaching Scholarship — Class 8th (Hindi)",
            category="scholarship_gtse",
            medium="hi",
            class_id=None,
            status="pending",
            files=[],
            notes="Reserved Hindi medium GTSE Class 8th pack; no Hindi GTSE syllabus uploaded yet.",
        ),
        make_pack(
            pack_id="gtse-10-en",
            title="GTSE Coaching Scholarship — Class 10th (English)",
            category="scholarship_gtse",
            medium="en",
            class_id="gtse_class10",
            status="ready",
            files=["app/src/main/assets/data/gtse_class10_data.js"],
            notes="English medium Class 10th GTSE syllabus, 5-day Namaz timetable, daily quizzes & Sample Papers 1–2.",
        ),
        make_pack(
            pack_id="gtse-10-hi",
            title="GTSE Coaching Scholarship — Class 10th (Hindi)",
            category="scholarship_gtse",
            medium="hi",
            class_id=None,
            status="pending",
            files=[],
            notes="Reserved Hindi medium GTSE Class 10th pack; no Hindi GTSE syllabus uploaded yet.",
        ),
        make_pack(
            pack_id="amp-nts-8-en",
            title="AMP NTS Scholarship — Class 8th (English)",
            category="scholarship_amp",
            medium="en",
            class_id="class8",
            status="ready",
            files=["app/src/main/assets/data/class8_data.js"],
            notes="Complete AMP NTS Class 8th English medium syllabus, schedules, quizzes & sample papers.",
        ),
        make_pack(
            pack_id="amp-nts-8-hi",
            title="AMP NTS Scholarship — Class 8th (Hindi)",
            category="scholarship_amp",
            medium="hi",
            class_id="class8_hindi",
            status="ready",
            files=["app/src/main/assets/data/class8_hindi_data.js"],
            notes="Complete AMP NTS कक्षा 8 हिंदी माध्यम syllabus & sample papers.",
        ),
        make_pack(
            pack_id="amp-nts-9-hi",
            title="AMP NTS Scholarship — Class 9th (Hindi)",
            category="scholarship_amp",
            medium="hi",
            class_id="class9_hindi",
            status="ready",
            files=["app/src/main/assets/data/class9_hindi_data.js"],
            notes="AMP NTS कक्षा 9 हिंदी माध्यम syllabus & sample papers (found in repo).",
        ),
        make_pack(
            pack_id="amp-nts-10-en",
            title="AMP NTS Scholarship — Class 10th (English)",
            category="scholarship_amp",
            medium="en",
            class_id="class10",
            status="ready",
            files=["app/src/main/assets/data/class10_data.js"],
            notes="Complete AMP NTS Class 10th English medium syllabus, Namaz timetable, quizzes & sample papers.",
        ),
        make_pack(
            pack_id="amp-nts-10-hi",
            title="AMP NTS Scholarship — Class 10th (Hindi)",
            category="scholarship_amp",
            medium="hi",
            class_id=None,
            status="pending",
            files=[],
            notes="Reserved Hindi medium AMP NTS Class 10th pack; no Hindi Class 10th files exist locally yet.",
        ),
        make_pack(
            pack_id="amp-nts-ug-en",
            title="AMP NTS Scholarship — UG / Degree College (English)",
            category="scholarship_amp",
            medium="en",
            class_id="ug",
            status="ready",
            files=["app/src/main/assets/data/ug_data.js"],
            notes="Complete AMP NTS UG / Degree College English medium syllabus, schedules, quizzes & sample papers.",
        ),
    ]

    return {
        "schema": "ilm-pack-manifest-v2",
        "appName": "ilm Grid prep",
        "applicationId": "com.techieverse.ilmgridprep",
        "appVersion": APP_VERSION,
        "appBuild": APP_BUILD,
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "hosting": {
            "provider": "github",
            "repository": GH_OWNER_REPO,
            "branch": GH_BRANCH,
            "rawBaseUrl": GH_RAW_BASE,
        },
        "progressPreservationPolicy": {
            "removeOfflinePackKeepsProgress": True,
            "protectedStoragePrefixes": [
                "amp_nts_profiles_",
                "amp_nts_state_",
                "amp_nts_active_",
                "ilm_grid_prep_study_timers_v1",
                "gtse_try_these_",
            ],
            "cacheStorageKey": "ilm_offline_pack_cache_v1",
        },
        "summary": {
            "totalPacks": len(packs),
            "readyPacks": sum(1 for p in packs if p["status"] == "ready"),
            "pendingPacks": sum(1 for p in packs if p["status"] == "pending"),
            "totalReadyMB": round(sum(p["totalBytes"] for p in packs if p["status"] == "ready") / (1024 * 1024), 2),
        },
        "packs": packs,
    }


def main():
    PACKS_DIR.mkdir(parents=True, exist_ok=True)
    manifest = build_manifest()
    out_path = PACKS_DIR / "manifest.json"
    out_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {out_path} ({out_path.stat().st_size:,} bytes): {manifest['summary']}")


if __name__ == "__main__":
    main()
