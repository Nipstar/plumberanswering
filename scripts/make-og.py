"""Builds the Open Graph images (1200x630) and logo into public/.
Run: python3 scripts/make-og.py   (needs Pillow and fonttools)"""
import os, io
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FS = os.path.join(ROOT, 'node_modules', '@fontsource')
NAVY, RED, SUN, WHITE, SOFT = (10, 42, 94), (211, 40, 26), (255, 184, 28), (255, 255, 255), (190, 206, 232)

def font(pkg, weight, size):
    t = TTFont(os.path.join(FS, pkg, 'files', f'{pkg}-latin-{weight}-normal.woff'))
    t.flavor = None
    buf = io.BytesIO(); t.save(buf); buf.seek(0)
    return ImageFont.truetype(buf, size)

def wrap(draw, text, f, width):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if draw.textlength(t, font=f) <= width: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur)
    return lines

def phone(draw, x, y, s, col):
    # simple handset mark
    draw.rounded_rectangle([x, y, x + s, y + s], radius=s // 5, fill=RED)
    w = s // 9
    draw.arc([x + s * .22, y + s * .22, x + s * .78, y + s * .78], 200, 340, fill=col, width=w)
    draw.ellipse([x + s * .18, y + s * .5, x + s * .38, y + s * .7], fill=col)
    draw.ellipse([x + s * .62, y + s * .5, x + s * .82, y + s * .7], fill=col)

PAGES = {
    'home': ('The answering service for plumbers who can\'t get to the phone', 'Answered 24/7 in your name. Emergencies to your on-call tech.'),
    'pricing': ('One flat price. $397 a month, 1,000 minutes.', 'Built, trained and run for you. No per-call billing.'),
    'how-it-works': ('You answer a few questions. We do the rest.', 'Live in 14 days or your setup fee back.'),
    'after-hours': ('After hours answering service for plumbers', 'Nights, weekends and holidays. Real emergencies to your on-call tech.'),
    'ai-receptionist': ('An AI receptionist you don\'t have to build yourself', 'Same technology, the setup and changes done for you.'),
    'speed-to-lead': ('Be the first plumber to call the lead', 'Web, Angi and Thumbtack leads called back in about a minute.'),
    'follow-up-calls': ('The quotes you never chased are still sitting there', 'Estimates followed up and yearly jobs rebooked, in your name.'),
    'book': ('Book a call with Andy', '30+ years in field service. Done-for-you answering for plumbers.'),
}

def og(slug, title, sub):
    W, H = 1200, 630
    im = Image.new('RGB', (W, H), NAVY)
    d = ImageDraw.Draw(im)
    d.rectangle([0, H - 18, W, H], fill=RED)
    d.rectangle([0, H - 18, 260, H], fill=SUN)
    phone(d, 72, 64, 64, WHITE)
    d.text((152, 78), 'answeringserviceforplumbers.com', font=font('sofia-sans', 700, 30), fill=SOFT)
    big = font('sofia-sans-condensed', 800, 84)
    lines = wrap(d, title, big, W - 144)
    if len(lines) > 3:
        big = font('sofia-sans-condensed', 800, 68); lines = wrap(d, title, big, W - 144)
    y = 190
    for ln in lines:
        d.text((72, y), ln, font=big, fill=WHITE); y += int(big.size * 1.02)
    d.text((72, y + 22), sub, font=font('sofia-sans', 400, 34), fill=SUN)
    im.save(os.path.join(ROOT, 'public', 'og', f'{slug}.png'))

for k, (t, s) in PAGES.items():
    og(k, t, s)

logo = Image.new('RGB', (512, 512), NAVY)
phone(ImageDraw.Draw(logo), 96, 96, 320, WHITE)
logo.save(os.path.join(ROOT, 'public', 'logo.png'))
logo.resize((180, 180), Image.LANCZOS).save(os.path.join(ROOT, 'public', 'apple-touch-icon.png'))
print('ok', sorted(os.listdir(os.path.join(ROOT, 'public', 'og'))))
