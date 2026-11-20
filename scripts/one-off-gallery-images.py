"""One-off: how the client's photos became assets/images/gallery/. Needs Pillow. Kept for reference.
Duplicates left out on purpose: birthday1/2/3/5/6 (pink cake, other angles; birthday12 kept) and birthday14 (birthday14-close kept)."""
from PIL import Image
from pathlib import Path
SRC = Path('incoming-originals'); OUT = Path('assets/images/gallery'); WIDTHS = [480, 800, 980]
KEEP = {
 'birthday.jpg': 'birthdays-women-white-cake-burgundy-rose', 'birthday8.jpg': 'birthdays-women-vintage-cake-black-bows',
 'birthday12.jpg': 'birthdays-women-pink-pearl-holographic', 'birthday14-close.jpg': 'birthdays-women-lilac-butterfly-arch',
 'birthday15.jpg': 'birthdays-women-50th-pink-brushstrokes', 'birthday11.jpg': 'birthdays-women-leopard-big-mama',
 'celebration2.jpg': 'birthdays-women-leopard-my-love', 'celebration1.jpg': 'birthdays-men-dad-green-ombre',
 'celebration3.jpg': 'birthdays-men-dad-blue-chocolate-bars', 'birthday10.jpg': 'birthdays-girls-5th-cartoon-girl',
 'birthday13.jpg': 'birthdays-boys-5th-spiderman', 'wedding.jpg': 'weddings-bride-figurine', 'wedding1.jpg': 'weddings-three-tier-emerald',
 'wedding2.jpg': 'weddings-bride-to-be', 'anniversary1.jpg': 'milestones-anniversary-lilac-rosettes', 'graduation1.jpg': 'milestones-graduation-grade-1',
 'milestone.jpg': 'milestones-congrats-butterflies', 'custom.jpg': 'custom-cupcake-bouquet', 'events1.jpg': 'corporate-events-comedy-poster-cake',
 'events2.jpg': 'corporate-events-comedy-easel', 'treats2.jpg': 'corporate-treats-grey-rosettes', 'treats3.jpg': 'corporate-treats-pink-roses',
 'corporate.jpg': 'corporate-branded-red-roses',
}
for src, name in KEEP.items():
    im = Image.open(SRC / src).convert('RGB')
    for w in WIDTHS:
        r = im if w == im.width else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(OUT / f'{name}-{w}.webp', 'WEBP', quality=78, method=6)
