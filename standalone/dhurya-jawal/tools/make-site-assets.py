# Turns the client's photos and the 3D sprites into the website's WebP files. Usage: python3 tools/make-site-assets.py <sprites dir>
import sys
from pathlib import Path
from PIL import Image
root = Path(__file__).parent.parent; src = root / 'client/photos'; out = root / 'site/img'; sp = Path(sys.argv[1])
photos = {  # name: (file, x, y, w, h) crop in the original's pixels
  'bonnet': ('19-newborn-bonnet', 0, 110, 720, 900), 'paper': ('17-newspaper', 0, 330, 720, 900), 'chair': ('18-pink-tshirt-chair', 330, 0, 720, 720),
  'tongue': ('14-tongue-out', 440, 0, 720, 720), 'crawl': ('15-striped-crawling', 340, 0, 860, 720), 
  'sweater': ('09-yellow-sweater-sitting', 20, 420, 580, 740), 'clap': ('12-laughing-clapping', 470, 0, 720, 720), 'curls': ('08-palms-portrait', 0, 200, 720, 900),
  'beach': ('02-beach-smile', 740, 110, 560, 610), 'farm': ('11-farm-clapping', 320, 0, 1080, 720), 'laugh': ('04-kurta-laugh', 625, 130, 420, 420), 'smile': ('05-kurta-smile-front', 420, 60, 700, 660) }
for name, (f, x, y, w, h) in photos.items():
  im = Image.open(src / f'{f}.png').convert('RGB'); assert x + w <= im.width and y + h <= im.height, name
  im = im.crop((x, y, x + w, y + h))
  if name in ('laugh', 'smile'): r, g, b = im.split(); lift = lambda c, k: c.point(lambda v: round(255 * (1 - (1 - v / 255) ** 1.25) * k)); im = Image.merge('RGB', (lift(r, 1), lift(g, 1), lift(b, .92)))
  im.save(out / f'{name}.webp', quality=84, method=6)
sizes = dict(medallion=900, wreath=1000, name=900, plaque=1000, samai=420, kalash=520, modak=620, date=620, bell=240, marigold=220, marigold2=220, toran=520, rangoli=1000)
for name, w in sizes.items():
  im = Image.open(sp / f'{name}.png').convert('RGBA')
  if name == 'toran': im = im.crop((0, 100, im.width, 1378))
  elif name not in ('medallion', 'wreath', 'rangoli'): im = im.crop(im.getbbox())
  im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(out / f'{name}.webp', quality=86, method=6)
# WhatsApp preview card
og = Image.new('RGB', (1200, 630), '#fbeed3'); g = lambda n, w: (lambda i: i.resize((w, round(i.height * w / i.width)), Image.LANCZOS))(Image.open(out / f'{n}.webp').convert('RGBA'))
from PIL import ImageDraw
m = Image.new('L', (400, 400)); ImageDraw.Draw(m).ellipse((0, 0, 399, 399), fill=255)
t = g('toran', 240); [og.paste(t, (x, -20), t) for x in range(0, 1200, 240)]
w = g('wreath', 510); og.paste(w, (50, 112), w); p = g('laugh', 400).convert('RGB'); og.paste(p, (105, 167), m)
q = g('plaque', 480); og.paste(q, (640, 412), q); n = g('name', 320); og.paste(n, (720, 128), n); og.save(out / 'og.jpg', quality=88)
