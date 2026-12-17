# AGENTS.md

Project notes for coding agents. The full notes (in Traditional Chinese) are in [CLAUDE.md](CLAUDE.md);
the shared rules for every project here are in the parent folder's `CLAUDE.md`.

- A C++ Win32 + WebView2 app: `build.ps1` -> `out\taiwan-units.exe`; `build.ps1 -Test` runs `tests/core_test.cpp`.
- `src/ui.html` is the whole window and does every conversion (the `CATEGORIES` table); its pure section is tested by
  `node tests/core.test.js`. `src/main.cpp` only keeps the settings, copies and keeps the window on top.
- A new unit goes in its category's array with both names; a new category also needs `c_<id>` in both `WORDS` and an id
  that core.h's `ValidCat` accepts.
- Every word is in `WORDS.en` and `WORDS['zh-TW']` (page) and `kEnglish` / `kChinese` (main.cpp).
- UI language: English and Traditional Chinese, following Windows, switchable.
- Units, settings, files and the page <-> app messages: [docs/PLAN.md](docs/PLAN.md).
