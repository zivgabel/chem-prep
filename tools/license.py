"""Puts the licence notice at the bottom of every docs/*.html. Safe to run again: it replaces the old notice.
Run it last, after any other build script (they rewrite the pages without the notice)."""
import glob, io, os, re
DOCS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "docs")
OWNERS = "הזכויות בחומרי הקורס ובמבחן לדוגמה שייכות לבעליהן."
LIC = ('<!--lic--><style>.lic{max-width:900px;margin:28px auto 0;padding:14px 16px 40px;border-top:1px solid rgba(128,128,128,.4);'
       'font-size:.85rem;line-height:1.6;text-align:center;opacity:.8}@media print{.lic{display:none}}</style>'
       '<aside class="lic" dir="rtl" aria-label="רישיון"><b>© 2026 כל הזכויות שמורות.</b> התוכן באתר מיועד ללימוד בתוך האתר בלבד. '
       'אסור להעתיק, לצלם, להוריד, להפיץ, לפרסם, לתרגם או לשנות אותו, כולו או חלקו, ואסור להשתמש בו מחוץ לאתר בכל דרך שהיא, '
       'בלי אישור מראש ובכתב מבעלי האתר. מותר להדפיס ללימוד אישי. ' + OWNERS + '</aside><!--/lic-->\n')
for p in sorted(glob.glob(os.path.join(DOCS, "*.html"))):
    s = io.open(p, encoding="utf-8", newline="").read()
    s = re.sub(r"<!--lic-->.*?<!--/lic-->\r?\n", "", s, flags=re.S)
    assert s.count("</body>") == 1, p
    io.open(p, "w", encoding="utf-8", newline="").write(s.replace("</body>", LIC + "</body>"))
    print("licence:", os.path.basename(p))
