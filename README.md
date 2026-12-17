# taiwan-units

A small Windows app that converts the units used in Taiwan as you type: 坪 and 甲 for land and
homes, 台斤 and 台兩 at the market, 台尺 for carpentry, prices per 坪 or per 台斤, and ROC (民國)
years and dates. The interface is in English or Traditional Chinese (台灣單位換算), following
Windows.

- **One exe, nothing installed.** About 260 KB, using the WebView2 that ships with Windows 11.
- **Type anywhere.** Each unit is a field; type in any of them and all the others follow at once.
  Commas, full-width digits and 千 萬 億 are fine (`1.5萬`).
- **Taiwan's legal values.** 1 坪 = 400/121 m² (36 平方台尺), 1 甲 = 2,934 坪, 1 台斤 = 600 g, 1 台尺
  = 10/33 m, 1 台升 = 1.8039 L, next to metric, US and imperial units.
- **Prices.** Price per 坪 to per m², per 甲, per hectare; price per 台斤 to per kg, per 台兩, per
  100 g.
- **ROC years and dates.** 民國 ↔ Western years (民前 too), with the year's animal and 干支; whole
  dates like `113/12/17` or `1131217` to `2024-12-17`, with the weekday.
- **Small and handy.** Copy any value with one click, choose the significant digits, and keep the
  window on top.

## Use

1. Download `taiwan-units.exe` from [Releases](../../releases) and run it.
2. Pick a category at the top: area, weight, length, volume, temperature, speed, price per area,
   price per weight or ROC year.
3. Type a number in any unit's field.

The pin button keeps the window above the others. The gear has the language, the significant
digits (4 to 15) and the thousands commas.

Windows SmartScreen may warn about an unknown publisher the first time, because the exe isn't
signed. Click "More info", then "Run anyway".

The settings are in `%LOCALAPPDATA%\TaiwanUnits`. To uninstall, delete the exe and that folder.

**Requirements:** Windows 10 or 11 (x64) with the
[Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/).
Windows 11 already has it.

## Build

You need Visual Studio 2022 or later, or just the Build Tools, with the
**Desktop development with C++** workload. Then run:

```powershell
powershell -ExecutionPolicy Bypass -File build.ps1        # out\taiwan-units.exe
powershell -ExecutionPolicy Bypass -File build.ps1 -Test  # tests of src\core.h
node tests/core.test.js                                   # tests of the conversions
```

The script downloads the WebView2 SDK from nuget.org into `third_party\` the first time. The icon
is drawn by `tools\make-icon.ps1`.
