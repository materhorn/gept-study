#!/bin/bash
# 把教材和程式合併成一個 HTML。用法：bash build.sh
cd "$(dirname "$0")" || exit 1
out="../英檢中級學習系統.html"
# 版本碼：內容有改就會變。網頁拿它和網站上的 ver.txt 比，不一樣就顯示「有新版」
ver=$(cat *.txt *.js shell1.html style.css | sha256sum | cut -c1-12)
printf '%s\n' "$ver" > ../ver.txt
{
 cat shell1.html style.css
 printf '</style>\n</head>\n<body>\n<header id="top"></header>\n<div id="upd" hidden><span>網站有新版</span><button class="btn sm main" data-a="upd">更新</button><button class="btn sm" data-a="updx">等一下</button></div>\n<div id="find" hidden></div>\n<div id="la" aria-hidden="true"></div>\n<main id="main"></main>\n<div id="pop" role="dialog" hidden></div><div id="toast" role="status" hidden></div>\n'
 for f in vocab grammar listening reading writing speaking notes zh dict; do printf '<script type="text/plain" id="d-%s">\n' "$f"; cat "$f.txt"; printf '</script>\n'; done
 printf '<script>\nconst VER="%s";\n' "$ver"; cat pics.js scene.js app1.js app2.js app3.js app5.js app4.js; printf '</script>\n</body>\n</html>\n'
} > "$out"
ls -la "$out"
