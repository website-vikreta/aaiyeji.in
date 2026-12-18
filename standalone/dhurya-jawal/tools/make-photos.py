"""The album photos: cropped, enlarged 1.4x and sharpened, nothing else.  Usage: python tools/make-photos.py"""
from PIL import Image, ImageFilter
photos = {'bonnet': ('19-newborn-bonnet', 0, 110, 720, 900), 'paper': ('17-newspaper', 0, 330, 720, 900), 'chair': ('18-pink-tshirt-chair', 330, 0, 720, 720), 'tongue': ('14-tongue-out', 440, 0, 720, 720), 'crawl': ('15-striped-crawling', 340, 0, 860, 720),
          'clap': ('12-laughing-clapping', 470, 0, 720, 720), 'curls': ('08-palms-portrait', 0, 200, 720, 900), 'beach': ('02-beach-smile', 740, 110, 560, 610), 'farm': ('11-farm-clapping', 320, 0, 1080, 720)}
for n, (f, x, y, w, h) in photos.items():
    m = Image.open(f'client/photos/{f}.png').convert('RGB').crop((x, y, x + w, y + h)); k = 1 if n in ('paper', 'chair', 'tongue', 'beach') else 1.4
    m.resize((round(w * k), round(h * k)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 75, 2)).save(f'site/img/{n}.webp', quality=84, method=6)
