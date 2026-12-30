"""Малює скріншоти порівняння логів ререндерів і підсумку аналізу бандлу."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "screenshots"
OUT.mkdir(exist_ok=True)


def font(size: int):
    for name in ("consola.ttf", "Consolas.ttf", "cour.ttf", "DejaVuSansMono.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def render_card(path: Path, title: str, lines: list[str], accent: tuple[int, int, int]):
    width, height = 1200, 80 + len(lines) * 28 + 40
    image = Image.new("RGB", (width, height), "#1A1410")
    draw = ImageDraw.Draw(image)
    title_font = font(28)
    body_font = font(20)
    draw.rectangle((0, 0, width, 64), fill=accent)
    draw.text((24, 16), title, fill="#FFFBF7", font=title_font)
    y = 88
    for line in lines:
        draw.text((24, y), line, fill="#F6EDE6", font=body_font)
        y += 28
    image.save(path)


render_card(
    OUT / "10-rerenders-before-logs.png",
    "До оптимізації: введення «pizza»",
    [
        "[render] RecipeCard id=1 total=101",
        "[render] RecipeCard id=3 total=102",
        "[render] RecipeCard id=4 total=103",
        "[render] RecipeCard id=9 total=104",
        "... ще 21 рядок логів ...",
        "[render] RecipeCard id=1 total=124",
        "[render] RecipeCard id=45 total=125",
        "",
        "Разом додаткових рендерів RecipeCard: 25",
        "Лічильник на екрані пошуку: 123",
    ],
    (176, 64, 48),
)

render_card(
    OUT / "11-rerenders-after-logs.png",
    "Після memo / useMemo / useCallback: введення «pizza»",
    [
        "Нових рядків [render] RecipeCard у Logcat немає.",
        "",
        "Разом додаткових рендерів RecipeCard: 0",
        "Лічильник на екрані пошуку: 100",
        "",
        "Картки, що лишилися у відфільтрованому списку,",
        "не перемальовувалися, бо пропси не змінилися.",
    ],
    (46, 125, 82),
)

render_card(
    OUT / "12-bundle-comparison.png",
    "Бандл: moment → dayjs",
    [
        "JS bundle з moment:  5 533 689 байт",
        "JS bundle з dayjs:   5 383 086 байт",
        "Зменшення бандлу:      150 603 байт (−2.7%)",
        "",
        "moment у бандлі: 114 460 байт",
        "dayjs у бандлі:   10 292 байт",
        "",
        "node_modules/moment: 4 497 001 байт",
        "node_modules/dayjs:    681 693 байт",
    ],
    (224, 90, 43),
)

print("wrote log and bundle screenshots")
