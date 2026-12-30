#!/bin/bash
# 把教材和程式合併成一個 HTML。用法：bash build.sh
cd "$(dirname "$0")" || exit 1
out="../英檢中級學習系統.html"
{
 cat shell1.html style.css
 printf '</style>\n</head>\n<body>\n<div id="app"><nav id="nav" aria-label="主選單"></nav><main id="main"></main></div>\n<div id="veil" data-a="more"></div><div id="pop" role="dialog" hidden></div><div id="toast" role="status" hidden></div>\n'
 for f in vocab grammar listening reading writing speaking notes zh dict; do printf '<script type="text/plain" id="d-%s">\n' "$f"; cat "$f.txt"; printf '</script>\n'; done
 printf '<script>\n'; cat pics.js app1.js app2.js app3.js app5.js app4.js; printf '</script>\n</body>\n</html>\n'
} > "$out"
ls -la "$out"
