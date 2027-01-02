# JEE (Main) 2027 PYQ Integration & Cleanup Audit

- **Brand & Version:** ilm Grid prep (`com.techieverse.ilmgridprep`, version `2.0`, build `3`)
- **Source Corpus:** `sample_papers/sample_papers_jee/JEE_Main_PYQs_2019_2026` (`11,049` verified/reviewed records across 54 units: Physics `4,072`, Chemistry `3,417`, Mathematics `3,560`)
- **Excluded Scope:** `Unit_00_Extra_Deleted_Syllabus` excluded (`0` references). `Unit_00_Combined_Session_PDFs` (`6` consolidated 2025 PDFs) preserved untouched.

## Zero-Drop Question Counts (`jee_main_data.js`)

- **Units:** `54` (unchanged)
- **Worked Examples:** `1350` (unchanged)
- **Try These:** `4438` (unchanged)
- **Daily 75-Q Quizzes:** `1275` (unchanged)
- **Cumulative 75-Q Mock Exams:** `225` (unchanged)

## Deterministic 15-Digit PYQ ID Matching

- **Active PYQ Pool Audited:** `3017` (`TT`, `DQ`, `MK`)
- **Matched 1-to-1 Verified IDs:** `1760` (`duplicate_ids=0`, prefixes `101` Physics, `102` Chemistry, `103` Mathematics)
- **Matched by Pool:** Try These `849`, Daily Quizzes `777`, Mocks `134`
- **Matched by Subject:** Physics `638`, Chemistry `569`, Mathematics `553`
- **Retained Without Drop:** `664` consolidated 2025 PYQs plus unmatched existing questions (total retained: `1257`), preserving all vertical step-by-step solutions and interactive grading.

## Companion Bundle Sync

- **Physics Reader (`jee_physics_data.js`):** `1500` Try These retained, `215` canonical IDs synced, `3` figures attached.
- **Chemistry Reader (`jee_chemistry_data.js`):** `1500` Try These retained, `142` canonical IDs synced, `29` figures attached.
- **Mathematics Reader (`jee_maths_data.js`):** `1050` Try These retained, `64` canonical IDs synced, `0` figures attached.
- **Schedule & Mocks (`jee_schedule_mocks_data.js`):** `225` mock questions retained, `20` canonical IDs synced.

## Cropped `#FFFFFF` WebP Figure Wiring

- **Location:** `app/src/main/assets/data/jee_pyq_imgs/` (indexed in `packs/diagrams/jee_pyq_imgs_index.json`)
- **Total Attached:** `176` verified WebP figures (`2.96 MB` total)
- **By Subject:** Chemistry `159` (Organic/Inorganic structures, reaction schemes, coordination, stereochemistry), Physics `16`, Mathematics `1`
- **APK Asset Footprint:** `app/src/main/assets/` ZIP-compressed size is `27.81 MB` (under `30 MB` target).
- **Renderer Support:** `renderQuestionDiagramHtml()` renders `q.img` in JEE Main Hub Try These, Daily Quizzes, Mock Exams, Answer Keys, Reports, and all 3 standalone JEE subject readers (`JEE_PHYSICS_READER`, `JEE_CHEMISTRY_READER`, `JEE_MATHS_READER`).

## Selective PDF Cleanup (Local Disk Only)

- **Deleted Raw PDFs:** `1408`
- **Deleted Merged PDFs:** `54`
- **Total Deleted PDFs:** `1462` (`2277.1 MB` / `2.22 GB` freed)
- **Preserved Artifacts:** `54` `ALL_2019_2026_PYQs.md` files, `54` `questions_index.json` files, all cropped `images/` and `needs_review/` WebPs, and `178` `Unit_00_*` PDFs (`6` consolidated 2025 PDFs + `172` deleted-syllabus PDFs untouched).
