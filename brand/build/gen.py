# Gera os SVG finais do logótipo Mikombo a partir das medidas do browser e dos contornos da Space Grotesk
import json, sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
FONT, MEAS, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True)
f = TTFont(FONT); gs = f.getGlyphSet(); cmap = f.getBestCmap(); UPM = f['head'].unitsPerEm
M = json.load(open(MEAS))
TILE='#111214'
PAL = {'dark': dict(txt='#efeeea', a='#5aa9ff', b='#ff9f43'),   # para fundos escuros
       'light': dict(txt='#121316', a='#3d8fe8', b='#f08a2a'),  # para fundos claros
       'white': dict(txt='#ffffff', a='#ffffff', b='#ffffff'),
       'black': dict(txt='#000000', a='#000000', b='#000000')}
def r(v): return ('%.2f' % v).rstrip('0').rstrip('.')

def glyph_path(ch, x, y, s):
    g = gs[cmap[ord(ch)]]
    pen = SVGPathPen(gs, ntos=lambda v: ('%.2f' % v).rstrip('0').rstrip('.'))
    g.draw(TransformPen(pen, (s, 0, 0, -s, x, y)))
    bp = BoundsPen(gs); g.draw(bp); b = bp.bounds
    return pen.getCommands(), (x + b[0]*s, y - b[3]*s, x + b[2]*s, y - b[1]*s)

def word(meas, ox, oy, scale, pal, dots=True):
    """meas: medidas no browser; ox, oy: deslocamento; scale: px de saída por px medido"""
    fs = meas['fs']; base = meas['baseline']; s = fs/UPM*scale
    P = PAL[pal]; parts = []; bb = [1e9, 1e9, -1e9, -1e9]
    def grow(b):
        bb[0]=min(bb[0],b[0]); bb[1]=min(bb[1],b[1]); bb[2]=max(bb[2],b[2]); bb[3]=max(bb[3],b[3])
    d = []
    for c in meas['chars']:
        x = ox + c['x']*scale; y = oy + base*scale
        cmd, b = glyph_path(c['ch'], x, y, s); d.append(cmd); grow(b)
    parts.append(f'<path fill="{P["txt"]}" d="{" ".join(d)}"/>')
    for ring, col in zip(meas['rings'], (P['a'], P['b'])):
        u = ring['w']/612*scale
        cx = ox + ring['x']*scale + 306*u; cy = oy + ring['y']*scale + 552*u
        R, SW, DOT = 199*u, 126*u, 43*u
        parts.append(f'<circle cx="{r(cx)}" cy="{r(cy)}" r="{r(R)}" fill="none" stroke="{col}" stroke-width="{r(SW)}"/>')
        if dots: parts.append(f'<circle cx="{r(cx)}" cy="{r(cy)}" r="{r(DOT)}" fill="{col}"/>')
        grow((cx-R-SW/2, cy-R-SW/2, cx+R+SW/2, cy+R+SW/2))
    return parts, bb

def symbol(x, y, size, kind='full', tile=True, rx=42, pal=None, mono=None, uid='s'):
    """Ícone no quadrado de 192 unidades. kind: full (com ponto), plain (sem ponto), small (traço 26, sem ponto)"""
    k = size/192; t = f'translate({r(x)} {r(y)}) scale({r(k) if k!=1 else 1})'
    sw = 26 if kind == 'small' else 18
    a, b = (mono, mono) if mono else ('#5aa9ff', '#ff9f43')
    out = [f'<g transform="{t}">']
    if tile: out.append(f'<rect width="192" height="192" rx="{rx}" fill="{TILE}"/>' if rx else f'<rect width="192" height="192" fill="{TILE}"/>')
    if mono:   # sem cor: o disco da frente tapa o de trás, com folga
        out.append(f'<mask id="{uid}"><rect width="192" height="192" fill="#fff"/><circle cx="122" cy="96" r="{34+sw/2+5}" fill="#000"/></mask>')
        out.append(f'<circle cx="70" cy="96" r="34" fill="none" stroke="{a}" stroke-width="{sw}" mask="url(#{uid})"/>')
    else:
        out.append(f'<circle cx="70" cy="96" r="34" fill="none" stroke="{a}" stroke-width="{sw}"/>')
    out.append(f'<circle cx="122" cy="96" r="34" fill="none" stroke="{b}" stroke-width="{sw}"/>')
    if kind == 'full': out.append(f'<circle cx="70" cy="96" r="7" fill="{a}"/><circle cx="122" cy="96" r="7" fill="{b}"/>')
    out.append('</g>'); return out

def svg(w, h, body, title, bg=None):
    bgr = f'<rect width="{r(w)}" height="{r(h)}" fill="{bg}"/>' if bg else ''
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{r(w)}" height="{r(h)}" viewBox="0 0 {r(w)} {r(h)}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{bgr}{"".join(body)}</svg>\n')
def save(name, s): open(os.path.join(OUT, name), 'w').write(s)

# --- símbolo
save('mikombo-symbol.svg', svg(192,192, symbol(0,0,192), 'Mikombo'))
save('mikombo-symbol-plain.svg', svg(192,192, symbol(0,0,192,'plain'), 'Mikombo'))
save('mikombo-symbol-small.svg', svg(192,192, symbol(0,0,192,'small'), 'Mikombo'))
save('mikombo-symbol-maskable.svg', svg(192,192, symbol(0,0,192,rx=0), 'Mikombo'))
for m in ('white','black'):
    save(f'mikombo-symbol-mono-{m}.svg', svg(192,192, symbol(0,0,192,tile=False,mono=PAL[m]['txt'],uid='m'), 'Mikombo'))

# --- palavra (letra de 100 px; margem de 4 px)
W = M['w']; sc = 100/W['fs']
for pal in PAL:
    parts, bb = word(W, 0, 0, sc, pal)
    pad = 4; ox, oy = -bb[0]+pad, -bb[1]+pad
    parts, bb2 = word(W, ox, oy, sc, pal)
    save(f'mikombo-wordmark-{pal}.svg', svg(bb[2]-bb[0]+2*pad, bb[3]-bb[1]+2*pad, parts, 'mikombo'))

# --- conjuntos, à escala do quadro aprovado (horizontal: ícone 88 + palavra 64; empilhado: ícone 112 + palavra 52)
def lockup(L, pal, k=1.0, bg=None, W_=None, H_=None):
    ic = L['icon']; wp, wbb = word(L['word'], 0, 0, 1, pal)
    x0 = min(ic['x'], wbb[0]); y0 = min(ic['y'], wbb[1]); x1 = max(ic['x']+ic['w'], wbb[2]); y1 = max(ic['y']+ic['h'], wbb[3])
    w, h = (x1-x0)*k, (y1-y0)*k
    if W_: ox, oy = (W_-w)/2 - x0*k, (H_-h)/2 - y0*k
    else: ox, oy = -x0*k, -y0*k
    body = symbol(ox+ic['x']*k, oy+ic['y']*k, ic['w']*k) + word(L['word'], ox, oy, k, pal)[0]
    return (W_ or w), (H_ or h), body
for pal in ('dark','light'):
    w,h,b = lockup(M['h'], pal); save(f'mikombo-lockup-horizontal-{pal}.svg', svg(w,h,b,'Mikombo'))
    w,h,b = lockup(M['s'], pal); save(f'mikombo-lockup-stacked-{pal}.svg', svg(w,h,b,'Mikombo'))
# --- imagem de partilha 1200×630
w,h,b = lockup(M['s'], 'dark', k=1.9, W_=1200, H_=630)
save('og-image.svg', svg(1200,630,b,'Mikombo',bg=TILE))
print(sorted(os.listdir(OUT)))
