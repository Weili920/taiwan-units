# taiwan-units — plan

Taiwan Units converts the units used in Taiwan (坪, 甲, 台斤, 台兩, 台尺, 台升...) and the common
metric, US and imperial ones, prices per area and per weight, and ROC (民國) years and dates. Every
unit is a field: typing in one fills all the others.

## v0.1 (2026-12-17)

### Window
- Opens centered at 520×680 CSS px the first time (shrunk to fit the work area), then where it was
  last closed (maximized too). Minimum 380×460.
- One copy at a time: starting it again shows the running copy's window.
- **Keep on top** (the pin in the header, also in the settings): the window stays above others.
- Browser behavior is off: no F5, Ctrl+F/P/R/G/U or zoom, no DevTools, dropped files are ignored,
  links never navigate the window, only text fields get a context menu.

### Categories
The chips at the top; the one chosen is kept for next time.

| Category | Units (the first ones are Taiwan's) |
| --- | --- |
| Area 面積 | 坪 (400/121 m²), 平方公尺, 甲 (2,934 坪), 分 (土地, 293.4 坪), 公頃, 公畝, 平方公里, 平方台尺 (1/36 坪), 平方英尺, 英畝 |
| Weight 重量 | 台斤 (600 g), 台兩 (37.5 g), 台錢 (3.75 g), 公斤, 公克, 公噸, 磅, 盎司, 市斤 (中國, 500 g) |
| Length 長度 | 公分, 公尺, 公釐, 公里, 台尺 (10/33 m), 台寸 (1/33 m), 台丈 (100/33 m), 英寸, 英尺, 碼, 英里, 海里 |
| Volume 容量 | 公升, 毫升, 立方公尺, 台升 (1.8039 L), 台合, 台斗, 杯 (240 mL), 大匙 (15 mL), 小匙 (5 mL), 加侖 (美制, 英制), 液量盎司 (美制) |
| Temperature 溫度 | 攝氏, 華氏, 絕對溫度 |
| Speed 速度 | 公里／小時, 公尺／秒, 英里／小時, 節 |
| Price per area 坪價 | 每坪, 每平方公尺, 每甲, 每公頃, 每平方英尺 |
| Price per weight 斤價 | 每台斤, 每台兩, 每公斤, 每公克, 每磅, 每 100 公克 |
| ROC year 民國年 | 西元年, 民國年; a whole date in each |

- Under the units, a line or two of how they relate (in the interface's language).
- In English, each unit shows its English name with the Chinese one under it; in Chinese, the
  Chinese name with the symbol.

### Typing and showing numbers
- What's typed may have commas and spaces, full-width digits, `.` `－` `＋` in full width, an
  exponent (`1e3`), and 千, 萬 (萬) or 億 (亿) at the end (`1.5萬` = 15000). Anything else turns the
  field red and empties the others.
- The field typed in keeps what was typed (and is highlighted); the others show the result with the
  chosen **significant digits** (8 at first; 4–15) and no trailing zeros, with **thousands commas**
  (on at first). Below 0.000001 or from 10¹⁵ up, numbers are written like `1.234e-7`.
- The button by each field copies what it shows.

### ROC years and dates
- 民國 1 is 1912; earlier years are 民前 (1911 is 民前 1). The ROC field takes `113`, `民國113`,
  `民前5` or `-5`; the Western field a year from 1 to 9999.
- A box shows the ROC year, the Western year, its 干支 (1984 is 甲子) and its animal, with a note
  that both change at Lunar New Year, not on 1 January.
- **A whole date**: ROC as `113/12/17`, `113-12-17`, `113.12.17`, `113年12月17日`, `1131217` or
  `991231`; Western as `2024-12-17`, `2024/12/17`, `2024.12.17`, `2024年12月17日` or `20241217`.
  Typing either fills the other (ROC only from 1912), with the weekday and how many days ago or
  ahead it is. A date that doesn't exist (`113/2/30`) is refused.

### Settings (the gear)
- **Language**: same as Windows (the first of the preferred languages: Traditional Chinese for
  zh-Hant/TW/HK/MO, else English), English or 繁體中文.
- **Significant digits**: 4, 5, 6, 7, 8, 9, 10, 12 or 15. **Thousands with commas**. **Keep on top**.
- The version and the license.

### Files
- `%LOCALAPPDATA%\TaiwanUnits`: `settings.txt` (`lang`, `cat`, `digits`, `group`, `top`), `window.bin`
  (the window's place) and WebView2's cache. Nothing is written next to the exe.

### Test switches
- `--data <folder>`: everything is kept there; copies go to `copied.txt` instead of the clipboard;
  it runs alongside a normal copy.

### Page ↔ app messages
- Page to app (strings): `ready`, `lang:<auto|en|zh-TW>`, `set:<key>=<value>` (`cat`, `digits`,
  `group`, `top`), `copy:<text>`, `quit`.
- App to page (JSON, field `t`): `boot` (`ui`, `version`, `settings`: `lang`, `cat`, `digits`,
  `group`, `top`; `test`), `toast` (`key`: `copyFail`).
