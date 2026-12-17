// Tests of src/core.h. Run from the repo root: powershell -ExecutionPolicy Bypass -File build.ps1 -Test
#include <cstdio>

#include "core.h"

static int g_fail = 0, g_pass = 0;

#define CHECK(...)                                                      \
  do {                                                                  \
    if (__VA_ARGS__) {                                                  \
      g_pass++;                                                         \
    } else {                                                            \
      g_fail++;                                                         \
      std::printf("FAIL %s:%d  %s\n", __FILE__, __LINE__, #__VA_ARGS__); \
    }                                                                   \
  } while (0)

using namespace core;

static std::string J(std::string_view s) {
  std::string o;
  Json(o, s);
  return o;
}

int main() {
  CHECK(J("a\"b\\c\n\x01") == "\"a\\\"b\\\\c\\n\\u0001\"");
  CHECK(J("中文") == "\"中文\"");
  CHECK(Trim("  x \r\n") == "x");
  CHECK(Lines("a\nb").size() == 2 && Lines("").empty());

  CHECK(LoadSettings("").lang == "auto");
  CHECK(LoadSettings("lang=zh-TW\r\n").lang == "zh-TW");
  CHECK(LoadSettings("lang=fr").lang == "auto");
  {
    Settings e;
    e.lang = "en";
    CHECK(LoadSettings(SaveSettings(e)).lang == "en");
  }
  CHECK(LoadSettings("junk\nother=1\nlang = en").lang == "en");

  const Settings d = LoadSettings("");
  CHECK(d.cat == "area" && d.digits == 8 && d.group && !d.top);
  const Settings s = LoadSettings("cat=price-area\ndigits=2\ngroup=0\ntop=1\n");
  CHECK(s.cat == "price-area" && s.digits == 4 && !s.group && s.top);
  CHECK(LoadSettings("digits=99").digits == 15 && LoadSettings("digits=x").digits == 8 && LoadSettings("digits=-3").digits == 8);
  CHECK(LoadSettings("cat=AREA").cat == "area" && LoadSettings("cat=a b").cat == "area" && LoadSettings("cat=").cat == "area");
  CHECK(LoadSettings("group=yes").group && LoadSettings("top=2").top == false);
  Settings t;
  CHECK(SetValue(t, "digits", "12") && t.digits == 12);
  CHECK(!SetValue(t, "nothing", "1") && !SetValue(t, "top", "on"));
  t.cat = "year";
  t.top = true;
  t.group = false;
  const Settings u = LoadSettings(SaveSettings(t));
  CHECK(u.cat == "year" && u.digits == 12 && u.top && !u.group);
  CHECK(SettingsJson(t) == "{\"lang\":\"auto\",\"cat\":\"year\",\"digits\":12,\"group\":false,\"top\":true}");

  std::printf("%d passed, %d failed\n", g_pass, g_fail);
  return g_fail ? 1 : 0;
}
