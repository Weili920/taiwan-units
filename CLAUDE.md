# 台灣單位換算（taiwan-units）

台灣常用單位邊打邊換算：坪、甲、台斤、台兩、台尺、台升，坪價、斤價，民國年和民國日期，旁邊是公制、美制、英制單位。功能與規則見 [docs/PLAN.md](docs/PLAN.md)。共用規則在上層的 `CLAUDE.md`；這裡只寫本專案的結構和例外。

## 結構
- `src/main.cpp`：視窗、WebView2、設定（`set:<key>=<value>`）、剪貼簿、視窗置頂（`ApplyTop`）；頁面訊息一律 `Defer` 後在 `OnPage` 處理
- `src/core.h`：settings.txt（`lang`、`cat`、`digits`、`group`、`top`）和 JSON，`tests/core_test.cpp` 測
- `src/ui.html`：所有換算都在這裡。單位表 `CATEGORIES`（每個單位的 `f` 是換成基本單位的倍數；溫度用 `to`／`from`；價格的 `f` 是單位大小的倒數），純函式區 `// ---------- core (pure: no DOM) ----------` 到 `// ---------- page ----------`，`tests/core.test.js` 測（別改這兩行）
  - 加單位：放進對應陣列（`id` 在同類別裡不能重複），中英名稱都要有；加類別：`CATEGORIES` 加一筆、`WORDS` 兩種語言都加 `c_<id>`，`id` 要符合 core.h 的 `ValidCat`（小寫英數和 `-`）
- 資料在 `%LOCALAPPDATA%\TaiwanUnits`：`settings.txt`、`window.bin`、`EBWebView\`

## 建置與驗證
- 建置 → `out\taiwan-units.exe`（約 260 KB）；視窗類別 `Weili920.TaiwanUnits`
- 測試：`node tests/core.test.js`、`build.ps1 -Test`
- 實際 exe 測試：`--data <暫存資料夾>` 啟動（複製寫進 `copied.txt`），用遠端除錯在欄位填值後觸發 `input`，讀其他欄位
  - 測試用的 `.ps1` 要 ASCII：中文字放進 JS 字串用 `萬`、PowerShell 用 `[char]0x842C`
  - PowerShell 函式別叫 `Type`（是 `Get-Content` 的內建別名）

## 慣例
- 介面語言：英文和繁體中文（預設跟隨 Windows 慣用語言清單第一個，可切換）。頁面的字放 `WORDS`（兩種語言鍵要一致），HTML 用 `data-t`／`data-tip`；main.cpp 自己說的字放 `Words`（`kEnglish`／`kChinese`）
