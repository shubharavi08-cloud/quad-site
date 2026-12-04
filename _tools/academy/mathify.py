"""Turn plain-text maths in lesson HTML (√16, 3/8, x², 1.5√3) into KaTeX \\( … \\) so fractions stack and roots get a full bar.
Only text between tags is touched; <script>, <style>, <textarea>, attributes and URLs are left alone."""
import re

SUP = {'⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', 'ⁿ': 'n', '⁻': '-', '⁺': '+'}
SUPRE = '[' + ''.join(SUP) + ']+'
SUB = {'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','ₙ':'n'}
SUBRE = '[' + ''.join(SUB) + ']+'
ATOM = r'(?:\d+(?:\.\d+)?|[a-zA-Zπθ])'                      # a number or ONE letter
RAD = r'√(?:\([^()]{1,30}\)|\d+(?:\.\d+)?|[a-zA-Z](?![a-zA-Z]))'   # √16, √(a+b), √x
TERM = r'(?:-?\d+(?:\.\d+)?)?(?:%s)|%s(?:%s)?' % (RAD, ATOM, SUPRE)  # 3√3, √2, x², 16
FRAC = r'(?<![\w/.])(%s)\s?/\s?(%s)(?![\w/])' % (TERM, TERM)
TRIG = r'(?<![a-zA-Z])(?:sin|cos|tan|cot|sec|cosec)%s?\s?(?:\d+°|θ|2?A|B|x)(?![a-zA-Z])' % SUPRE
ANY = re.compile(TRIG + r'|%s|(?:-?\d+(?:\.\d+)?)?%s(?:%s)?|(?<![a-zA-Z])(?:\d+(?:\.\d+)?)?%s(?:%s)?(?:%s)' % (FRAC, RAD, SUPRE, ATOM, SUBRE, SUPRE) +
                 r'|(?<![a-zA-Z])[a-zA-Z](?:%s)' % SUBRE + r'|(?<![a-zA-Z0-9])[a-zA-Z]_[a-zA-Z0-9](?![a-zA-Z0-9])')


def tex(s):
    s = re.sub(r'_{2,}', r'\\underline{\\hspace{1.2em}}', s)
    s = s.replace('%', r'\%')
    s = re.sub(r'(?<![a-zA-Z\\])(sin|cos|tan|cot|sec|cosec)', lambda m: '\\' + m.group(1) + ' ' if m.group(1) != 'cosec' else '\\operatorname{cosec} ', s)
    s = s.replace('°', r'^{\circ}')
    s = s.replace('π', r'\pi ').replace('θ', r'\theta ')
    s = re.sub(SUBRE, lambda m: '_{%s}' % ''.join(SUB[c] for c in m.group(0)), s)
    s = re.sub(r'_([a-zA-Z0-9])(?![{])', r'_{\1}', s)
    s = s.replace('±', r'\pm ').replace('×', r'\times ').replace('÷', r'\div ').replace('≈', r'\approx ').replace('≠', r'\ne ').replace('≤', r'\le ').replace('≥', r'\ge ')
    s = re.sub(SUPRE, lambda m: '^{%s}' % ''.join(SUP[c] for c in m.group(0)), s)
    s = re.sub(r'√\(([^()]*)\)', lambda m: '\\sqrt{%s}' % re.sub(r'(\d+)\s?/\s?(\d+)', r'\\frac{\1}{\2}', m.group(1)), s)
    s = re.sub(r'√(\d+(?:\.\d+)?|[a-zA-Z])', r'\\sqrt{\1}', s)
    return s


GRP = r'\(([^()]{1,30})\)'
BFRAC = re.compile(r'(?<!√)(?:%s|(%s))\s?/\s?(?:%s|(%s))' % (GRP, r'(?:-?\d+(?:\.\d+)?)?(?:√(?:\d+|[a-zA-Z]))|\d+(?:\.\d+)?|[a-zA-Z]', GRP, r'(?:-?\d+(?:\.\d+)?)?(?:√(?:\d+|[a-zA-Z]))|\d+(?:\.\d+)?|[a-zA-Z]'))

def inner(x):
    x = x.strip()
    x = re.sub(r'(\d+(?:\.\d+)?|√\d+)\s?/\s?(\d+(?:\.\d+)?|√\d+)', lambda m: r'\frac{%s}{%s}' % (tex(m.group(1)), tex(m.group(2))), x)
    return tex(x.replace('−', '-'))

NEST = re.compile(r'\(((?:[^()]|\([^()]*\))+)\)\s?/\s?(\([^()]+\)|\d*[a-zA-Z]\d*|\d+(?:\.\d+)?|√\d+)')
LMF = re.compile(r'(?<!√\()(?<![\w/.)])([−-]?)(\d*[a-zA-Z]|\d+(?:\.\d+)?)\s?/\s?(\d*[a-zA-Z]|\d+(?:\.\d+)?)(?![\w/(])')

def full(x):
    x = x.strip().replace('−', '-')
    x = re.sub(r'\(([^()]*)\)', lambda m: '(' + m.group(1) + ')', x)
    return tex(x)

def conv_text(t):
    keep = []
    def nest(m):
        num, den = m.group(1), m.group(2)
        if den.startswith('('): den = den[1:-1]
        if not re.search(r'[+\-−±√]', num) : return m.group(0)
        keep.append(r'\(\dfrac{%s}{%s}\)' % (full(num), full(den))); return '\x00%d\x00' % (len(keep) - 1)
    t = NEST.sub(nest, t)
    def lmf(m):
        a, b = m.group(2), m.group(3)
        if re.fullmatch(r'[a-zA-Z]', a) and re.fullmatch(r'[a-zA-Z]', b) and not m.group(1) and not re.search(r'[=−±+]\s*$', t[max(0,m.start()-3):m.start()]): return m.group(0)
        keep.append(r'\(\dfrac{%s%s}{%s}\)' % ('-' if m.group(1) else '', tex(a), tex(b))); return '\x00%d\x00' % (len(keep) - 1)
    t = LMF.sub(lmf, t)
    def bf(m):
        if not (m.group(1) or m.group(3)): return m.group(0)      # needs at least one bracket group
        num = m.group(1) if m.group(1) is not None else m.group(2)
        den = m.group(3) if m.group(3) is not None else m.group(4)
        keep.append(r'\(\dfrac{%s}{%s}\)' % (inner(num), inner(den))); return '\x00%d\x00' % (len(keep) - 1)
    t = BFRAC.sub(bf, t)
    t = conv_text0(t)
    return re.sub(r'\x00(\d+)\x00', lambda m: keep[int(m.group(1))], t)

def conv_text0(t):
    def rep(m):
        g = m.group(0)
        f = re.fullmatch(FRAC.replace('(?<![\\w/.])', '').replace('(?![\\w/])', ''), g)
        if f:
            a, b = f.group(1), f.group(2)
            if re.fullmatch(r'[a-zA-Z]', a) and re.fullmatch(r'[a-zA-Z]', b) and (a + b).lower() not in ('pq', 'ab', 'xy', 'mn'):
                return g                       # "A/B" words like "and/or" style — keep text
            return r'\(\dfrac{%s}{%s}\)' % (tex(a), tex(b))
        return r'\(%s\)' % tex(g)
    return ANY.sub(rep, t)


def mathify(html):
    out, skip = [], 0
    for part in re.split(r'(<[^>]+>)', html):
        if part.startswith('<'):
            low = part.lower()
            if re.match(r'<(script|style|textarea)\b', low): skip += 1
            elif re.match(r'</(script|style|textarea)>', low): skip = max(0, skip - 1)
            out.append(part)
        elif skip or not part.strip() or '\\(' in part:
            out.append(part)
        else:
            out.append(conv_text(part))
    return ''.join(out)


KATEX = ('<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">'
         '<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>'
         '<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" '
         'onload="renderMathInElement(document.body,{delimiters:[{left:\'\\\\(\',right:\'\\\\)\',display:false}],throwOnError:false,ignoredTags:[\'script\',\'style\',\'textarea\',\'noscript\']})"></script>'
         '<style>.katex{font-size:1.12em}</style>')

if __name__ == '__main__':
    for s in ['Convert 0.7777... to p/q form', 'x=7/9 and √2 ≈ 1.414', 'R = 3√3 cm, r = 1.5√3 cm', 'AG = 16/3 cm', '√(a+b) and x² + y³',
              '(√3/2)a', 'Natural/Rational', '2³ ≠ 6', 'http://a.b/c', 'π/4 and sin²θ', '5/11 = 0.4545', 'sin²θ + cos²θ = 1', 'tan A = 4/3', 'sin²60° + cos²45°', '(√3 − 1)/(2√2)', '(2/√3)/(1 + 1/3)', 'x = (−b ± √(b²−4ac))/2a']:
        print(s, '  →  ', conv_text(s))
