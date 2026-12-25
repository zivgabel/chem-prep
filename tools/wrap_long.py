"""Long formulas in docs/guide.html may wrap on phones: adds class "long" to <span class="f"> from 22 characters up,
and keeps "= x" and "number unit" together. Safe to run again; run after isolate_ltr.py."""
import io, os, re, html
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "docs", "guide.html")
s = io.open(P, encoding="utf-8", newline="").read(); n = 0
U = "m|J|nm|pm|Å|C|kJ|g|kg|mol|amu|Hz|MHz|s⁻¹|g/mol|C·m|kg·m/s|m/s|nm/m"
def w(m):
    global n
    t = html.unescape(re.sub(r"<[^>]*>", "", m.group(2)))
    if len(t) < 22 or "<span" in m.group(2): return m.group(0)
    n += 1; b = "".join(x if x.startswith("<") else re.sub(rf"(?<=[\d⁰¹²³⁴⁵⁶⁷⁸⁹]) (?=(?:{U})(?![\w·/⁻]))", "\u00a0", re.sub(r"= (?=\S)", "=\u00a0", x)) for x in re.split(r"(<[^>]*>)", m.group(2)))
    return f'<span class="f long"{m.group(1)}>{b}</span>'
s = re.sub(r'<span class="f(?: long)?"([^>]*)>(.*?)</span>', w, s, flags=re.S)
io.open(P, "w", encoding="utf-8", newline="").write(s); print("long formulas:", n)
