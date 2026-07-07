"""Generate local placeholder images for ShopNova homepage (offline use)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1] / "frontend" / "assets" / "images"

CATEGORIES = {
    "electronics": {"label": "Electronics", "colors": [(79, 70, 229), (6, 182, 212)], "icon": "⚡"},
    "fashion": {"label": "Fashion", "colors": [(249, 115, 22), (244, 63, 94)], "icon": "👗"},
    "home": {"label": "Home", "colors": [(16, 185, 129), (6, 182, 212)], "icon": "🏠"},
    "sports": {"label": "Sports", "colors": [(239, 68, 68), (249, 115, 22)], "icon": "⚽"},
    "kitchen": {"label": "Kitchen", "colors": [(120, 53, 15), (217, 119, 6)], "icon": "🍳"},
    "beauty": {"label": "Beauty", "colors": [(236, 72, 153), (244, 114, 182)], "icon": "💄"},
    "furniture": {"label": "Furniture", "colors": [(101, 67, 33), (180, 130, 70)], "icon": "🛋"},
    "gaming": {"label": "Gaming", "colors": [(59, 130, 246), (129, 140, 248)], "icon": "🎮"},
    "accessories": {"label": "Accessories", "colors": [(14, 116, 144), (34, 211, 238)], "icon": "👜"},
    "books": {"label": "Books", "colors": [(245, 158, 11), (234, 179, 8)], "icon": "📚"},
}

PRODUCTS = {
    "headphones": {"label": "Headphones", "colors": [(31, 41, 55), (79, 70, 229)]},
    "sneakers": {"label": "Sneakers", "colors": [(245, 158, 11), (239, 68, 68)]},
    "watch": {"label": "Smart Watch", "colors": [(15, 23, 42), (99, 102, 241)]},
    "tote-bag": {"label": "Tote Bag", "colors": [(146, 64, 14), (245, 158, 11)]},
    "coffee-maker": {"label": "Coffee Maker", "colors": [(63, 47, 37), (139, 94, 60)]},
    "yoga-mat": {"label": "Yoga Mat", "colors": [(15, 118, 110), (20, 184, 166)]},
    "camera": {"label": "Camera", "colors": [(17, 24, 39), (75, 85, 99)]},
    "candle-set": {"label": "Candle Set", "colors": [(180, 83, 9), (245, 158, 11)]},
}


def gradient(size, c1, c2):
    w, h = size
    img = Image.new("RGB", size)
    draw = ImageDraw.Draw(img)
    for y in range(h):
        t = y / max(h - 1, 1)
        r = int(c1[0] + (c2[0] - c1[0]) * t)
        g = int(c1[1] + (c2[1] - c1[1]) * t)
        b = int(c1[2] + (c2[2] - c1[2]) * t)
        draw.line([(0, y), (w, y)], fill=(r, g, b))
    return img


def add_glow(img, color, cx, cy, radius):
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    for i in range(radius, 0, -4):
        alpha = int(40 * (1 - i / radius))
        draw.ellipse([cx - i, cy - i, cx + i, cy + i], fill=(*color, alpha))
    base = img.convert("RGBA")
    return Image.alpha_composite(base, overlay).convert("RGB")


def draw_product_shape(draw, name, w, h):
    cx, cy = w // 2, h // 2
    white = (255, 255, 255)
    soft = (255, 255, 255, 180)
    if name == "headphones":
        draw.rounded_rectangle([cx - 120, cy - 30, cx + 120, cy + 30], radius=20, fill=white)
        draw.ellipse([cx - 140, cy - 70, cx - 60, cy + 10], outline=white, width=8)
        draw.ellipse([cx + 60, cy - 70, cx + 140, cy + 10], outline=white, width=8)
    elif name == "sneakers":
        draw.rounded_rectangle([cx - 110, cy - 20, cx + 110, cy + 50], radius=25, fill=white)
        draw.ellipse([cx - 90, cy + 30, cx - 40, cy + 70], fill=(240, 240, 240))
    elif name == "watch":
        draw.rounded_rectangle([cx - 55, cy - 70, cx + 55, cy + 70], radius=18, fill=white)
        draw.ellipse([cx - 35, cy - 50, cx + 35, cy + 50], outline=white, width=6)
    elif name == "tote-bag":
        draw.rounded_rectangle([cx - 80, cy - 40, cx + 80, cy + 80], radius=12, fill=white)
        draw.arc([cx - 40, cy - 80, cx + 40, cy - 20], 180, 0, fill=white, width=6)
    elif name == "coffee-maker":
        draw.rounded_rectangle([cx - 70, cy - 60, cx + 70, cy + 60], radius=10, fill=white)
        draw.rectangle([cx - 50, cy - 90, cx + 50, cy - 60], fill=(235, 235, 235))
    elif name == "yoga-mat":
        draw.rounded_rectangle([cx - 130, cy - 25, cx + 130, cy + 25], radius=12, fill=white)
    elif name == "camera":
        draw.rounded_rectangle([cx - 90, cy - 50, cx + 90, cy + 50], radius=12, fill=white)
        draw.ellipse([cx - 45, cy - 20, cx + 45, cy + 40], outline=white, width=6)
        draw.ellipse([cx - 70, cy - 65, cx - 40, cy - 35], fill=(230, 230, 230))
    elif name == "candle-set":
        for i, ox in enumerate([-50, 0, 50]):
            draw.rounded_rectangle([cx + ox - 12, cy - 40 + i * 5, cx + ox + 12, cy + 50], radius=6, fill=white)
            draw.ellipse([cx + ox - 8, cy - 55, cx + ox + 8, cy - 40], fill=(255, 220, 150))


def make_category(path, meta):
    w, h = 600, 450
    img = gradient((w, h), meta["colors"][0], meta["colors"][1])
    img = add_glow(img, (255, 255, 255), w // 2, h // 3, 180)
    draw = ImageDraw.Draw(img)
    try:
        font = ImageFont.truetype("arial.ttf", 42)
        small = ImageFont.truetype("arial.ttf", 22)
    except OSError:
        font = ImageFont.load_default()
        small = font
    draw.text((w//2, h//2 - 10), meta["label"], fill=(255, 255, 255), font=font, anchor="mm")
    draw.text((w//2, h - 50), meta["icon"], fill=(255, 255, 255), font=small, anchor="mm")
    img.save(path, "JPEG", quality=85, optimize=True)


def make_product(path, name, meta):
    w, h = 800, 800
    img = gradient((w, h), meta["colors"][0], meta["colors"][1])
    img = add_glow(img, (255, 255, 255), w // 2, h // 2, 220)
    draw = ImageDraw.Draw(img)
    draw_product_shape(draw, name, w, h)
    try:
        font = ImageFont.truetype("arial.ttf", 28)
    except OSError:
        font = ImageFont.load_default()
    draw.text((w//2, h - 60), meta["label"], fill=(255, 255, 255), font=font, anchor="mm")
    img.save(path, "JPEG", quality=85, optimize=True)


def main():
    cat_dir = ROOT / "categories"
    prod_dir = ROOT / "products"
    cat_dir.mkdir(parents=True, exist_ok=True)
    prod_dir.mkdir(parents=True, exist_ok=True)

    for slug, meta in CATEGORIES.items():
        make_category(cat_dir / f"{slug}.jpg", meta)
        print(f"Created category: {slug}.jpg")

    for slug, meta in PRODUCTS.items():
        make_product(prod_dir / f"{slug}.jpg", slug, meta)
        print(f"Created product: {slug}.jpg")


if __name__ == "__main__":
    main()
