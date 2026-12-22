ilm Grid prep — Offline Study Suite (v2.0, Build 3)
===================================================
Repository: https://github.com/Suhail-13/ilm_Grid_prep
Package / App ID: com.techieverse.ilmgridprep

OPTION 1 (Instant — No Build Needed on Android / Desktop):
1. Copy `app/src/main/assets/index.html` (along with `app/src/main/assets/data/`, `fonts/`, and `study-cards/`) or open `desktop/Open_As_Desktop_App.bat` on Windows.
2. Open `index.html` in Chrome or any modern browser for offline study.

OPTION 2 (Build Installable .APK / .AAB in Android Studio or GitHub Actions):
1. Open this folder in Android Studio (or push to `Suhail-13/ilm_Grid_prep` to trigger `.github/workflows/build-apk.yml`).
2. Wait for Gradle sync, then run: Build -> Build Bundle(s) / APK(s) -> Build APK(s).
3. Install `app/build/outputs/apk/debug/app-debug.apk` on any Android 7.0+ (API 24+) phone.
   Note: Study content, schedules, revisions, Doubts & Ask with AI (offline syllabus corpus),
   quizzes, and mock exams work offline with local storage. `INTERNET` and `ACCESS_NETWORK_STATE`
   permissions are used strictly for optional Supabase cloud account sync.

OPTION 3 (Build Portable Windows Desktop EXE):
1. Run `npm install` and `npm run build:win` inside `desktop/` (or trigger `.github/workflows/build-desktop-exe.yml`).
2. Output: `desktop/dist/ilm-Grid-prep-Desktop.exe`.
