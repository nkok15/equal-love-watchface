#!/usr/bin/env python3
"""
One-click pixel-art asset generator for =LOVE RPG Watchface (v1.4.0)
- Pure black #000000 HUD masks + scene-harmonized borders (#7CC4FF, #B4B0D4, #8FA8C8)
- 10 members with official weapons (RISA = White Bear Plush)
- 16x16 weapon icons, 32x32 hit VFX, 12x12 mini skill icons, White Bear hit flash
- Fireworks castle background unlocked at DEX 20/20
"""

import os
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "480x480-amazfit-t-rex-3-pro", "images")

def hex_rgb(h):
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


# (id, main_hex, shadow_hex, highlight_hex, accent_rgb, weapon, hairstyle, stage_headpiece, petite)
MEMBERS = [
    ("shoko",  "#B5743B", "#824D22", "#DB9B60", (250, 204, 21),  "hammer_pipe",  "side_mid",   "side_deco",   False),
    ("maika",  "#1D1E24", "#0E0F14", "#3D404A", (226, 232, 240), "bear",         "updo",       "side_clip",   False),
    ("iori",   "#181920", "#0B0C10", "#353845", (192, 132, 252), "chainsaw",     "high_pony",  "pony_ribbon", False),
    ("emiri",  "#A86E42", "#784A28", "#CE9466", (249, 168, 212), "giant_hammer", "long_wave",  "wide_band",   False),
    ("hitomi", "#6B2D1F", "#451910", "#944A38", (248, 113, 113), "bow",          "long_wave",  "side_clip",   False),
    ("hana",   "#823B24", "#592313", "#AD5B3F", (251, 146, 60),  "rifle",        "long_wave",  "thin_band",   False),
    ("kiara",  "#EA8CA8", "#BD5E7C", "#FFC0D3", (244, 114, 182), "bouquet",      "twin_drill", "top_bow",     False),
    ("sana",   "#4A3126", "#2E1C14", "#704F40", (74, 222, 128),  "diva_hammer",  "long_wave",  "cat_bows",    False),
    ("anna",   "#3B261E", "#22140F", "#5E4135", (96, 165, 250),  "megaphone",    "long_wave",  "side_bow",    True),
    ("risa",   "#47271E", "#2B1510", "#6B3F33", (103, 232, 249), "bear",         "long_wave",  "twin_bows",   False),
]

DIGIT_GLYPHS = {
    "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
    "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
    "2": ["01110", "10001", "00001", "00110", "01000", "10000", "11111"],
    "3": ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
    "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
    "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
    "6": ["01110", "10000", "11110", "10001", "10001", "10001", "01110"],
    "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
    "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
    "9": ["01110", "10001", "10001", "01111", "00001", "00001", "01110"],
    "colon": ["000", "010", "010", "000", "010", "010", "000"],
}


def ensure_dir(path):
    os.makedirs(path, exist_ok=True)


def save_png(im, path):
    """Save as optimized 8-bit Indexed PNG (P mode with alpha) to minimize watch RAM/flash."""
    rgba = im.convert("RGBA")
    q = rgba.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    q.save(path, format="PNG", optimize=True)


def render_grid(grid, palette, scale):
    h, w = len(grid), len(grid[0])
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    px = im.load()
    for y, row in enumerate(grid):
        for x, ch in enumerate(row):
            if ch in palette and palette[ch] is not None:
                px[x, y] = palette[ch]
    if scale > 1:
        im = im.resize((w * scale, h * scale), Image.Resampling.NEAREST)
    return im


def draw_pixel_box(d, x0, y0, x1, y1, fill_rgba, border_rgba):
    d.rectangle([x0 + 1, y0, x1 - 1, y1], fill=border_rgba)
    d.rectangle([x0, y0 + 1, x1, y1 - 1], fill=border_rgba)
    d.rectangle([x0 + 1, y0 + 1, x1 - 1, y1 - 1], fill=fill_rgba)


def generate_backgrounds():
    bg_dir = os.path.join(OUT, "bg")
    ensure_dir(bg_dir)
    for mode in ("day", "night", "ending"):
        w, h = 120, 120
        im = Image.new("RGBA", (w, h), (90, 148, 174, 255))
        d = ImageDraw.Draw(im)

        if mode == "day":
            sky_bands = [
                (0, 26, (58, 108, 134, 255)),
                (26, 48, (88, 144, 170, 255)),
                (48, 72, (124, 172, 192, 255)),
                (72, 92, (168, 188, 192, 255)),
                (92, 120, (226, 222, 210, 255)),
            ]
            castle_main = (212, 196, 176, 255)
            castle_shade = (176, 158, 140, 255)
            roof_col = (128, 136, 148, 255)
            win_col = (84, 78, 76, 255)
            balloon_col = (242, 240, 236, 255)
            balloon_shade = (206, 208, 212, 255)
            branch_col = (126, 106, 88, 255)
            flower_a = (248, 246, 238, 255)
            flower_b = (232, 226, 212, 255)
            flower_c = (204, 198, 180, 255)
        elif mode == "ending":
            # Golden morning 20/20 MV Ending: 3D white heart clouds + Victory White Flag + Bear pile
            sky_bands = [
                (0, 26, (186, 132, 96, 255)),
                (26, 48, (232, 176, 120, 255)),
                (48, 72, (250, 214, 156, 255)),
                (72, 92, (254, 234, 194, 255)),
                (92, 120, (246, 236, 218, 255)),
            ]
            castle_main = (242, 226, 202, 255)
            castle_shade = (210, 186, 158, 255)
            roof_col = (178, 152, 146, 255)
            win_col = (254, 240, 138, 255)
            balloon_col = (255, 252, 246, 255)
            balloon_shade = (234, 216, 208, 255)
            branch_col = (162, 130, 104, 255)
            flower_a = (255, 252, 244, 255)
            flower_b = (248, 236, 218, 255)
            flower_c = (232, 214, 192, 255)
        else:
            sky_bands = [
                (0, 30, (14, 24, 44, 255)),
                (30, 56, (24, 42, 72, 255)),
                (56, 78, (36, 58, 92, 255)),
                (78, 92, (48, 66, 94, 255)),
                (92, 120, (26, 34, 52, 255)),
            ]
            castle_main = (118, 124, 146, 255)
            castle_shade = (82, 88, 110, 255)
            roof_col = (62, 72, 98, 255)
            win_col = (250, 224, 148, 255)
            balloon_col = (196, 206, 224, 255)
            balloon_shade = (138, 150, 172, 255)
            branch_col = (66, 72, 88, 255)
            flower_a = (168, 176, 196, 255)
            flower_b = (126, 136, 160, 255)
            flower_c = (90, 100, 124, 255)

        for y0, y1, col in sky_bands:
            d.rectangle([0, y0, w - 1, y1 - 1], fill=col)

        # Night sky crescent moon & stars (well separated from balloons & inside r <= 220px safe zone!)
        if mode == "night":
            moon_col = (254, 243, 199, 255)
            # Crescent moon cleanly placed at left upper-mid sky (x=18..22, y=22..28)
            for mx, my in [(20, 22), (21, 22), (19, 23), (18, 24), (18, 25), (18, 26), (19, 27), (20, 28), (21, 28), (19, 24), (19, 25), (19, 26)]:
                d.point((mx, my), fill=moon_col)
            for sx, sy, col in [
                (14, 34, (254, 240, 138, 255)), (25, 36, (224, 242, 254, 255)),
                (92, 18, (254, 240, 138, 255)), (102, 34, (224, 242, 254, 255)),
                (103, 44, (254, 240, 138, 255)), (16, 46, (224, 242, 254, 255)),
            ]:
                d.point((sx, sy), fill=col)

        # MV Ending extras: Victory White Flag + glowing mini white bears
        if mode == "ending":
            # Victory white flag planted next to character
            d.line([(46, 56), (46, 82)], fill=(210, 190, 150, 255))
            d.rectangle([47, 56, 56, 63], fill=(255, 255, 255, 255))
            d.point((51, 59), fill=(244, 114, 182, 255))
            # Glowing mini white bear plush pile in foreground
            for bx in (24, 34, 92, 102):
                d.rectangle([bx, 78, bx + 4, 82], fill=(255, 255, 255, 255))
                d.point((bx, 77), fill=(249, 168, 212, 255))
                d.point((bx + 4, 77), fill=(249, 168, 212, 255))

        def draw_balloon(bx, by, big=False):
            if big:
                d.rectangle([bx - 3, by, bx - 1, by + 2], fill=balloon_col)
                d.rectangle([bx + 1, by, bx + 3, by + 2], fill=balloon_col)
                d.rectangle([bx - 3, by + 1, bx + 3, by + 3], fill=balloon_col)
                d.rectangle([bx - 2, by + 4, bx + 2, by + 4], fill=balloon_shade)
                d.rectangle([bx - 1, by + 5, bx + 1, by + 5], fill=balloon_shade)
                d.point((bx, by + 6), fill=balloon_shade)
            else:
                d.point((bx - 1, by), fill=balloon_col)
                d.point((bx + 1, by), fill=balloon_col)
                d.line([(bx - 1, by + 1), (bx + 1, by + 1)], fill=balloon_col)
                d.point((bx, by + 2), fill=balloon_shade)

        # Balloons separated from clock box (x=96..102) & moon, safely inside r <= 220px
        draw_balloon(99, 23, big=True)
        draw_balloon(19, 40, big=False)
        draw_balloon(101, 38, big=False)

        for x0, y0, x1, y1 in [(8, 76, 18, 32), (14, 52, 24, 42), (112, 76, 102, 34), (106, 54, 96, 44)]:
            d.line([(x0, y0), (x1, y1)], fill=branch_col)

        d.rectangle([10, 64, 109, 82], fill=castle_shade)
        d.rectangle([12, 66, 107, 82], fill=castle_main)
        for cx in range(12, 108, 4):
            d.rectangle([cx, 62, cx + 1, 63], fill=castle_main)

        for tx0, ty0, tx1, ty1 in [(32, 40, 42, 78), (46, 30, 60, 78), (62, 26, 72, 78), (76, 42, 86, 78)]:
            d.rectangle([tx0, ty0, tx1, ty1], fill=castle_main)
            d.rectangle([tx1 - 2, ty0, tx1, ty1], fill=castle_shade)
            mid = (tx0 + tx1) // 2
            for ry in range(0, 8):
                half = max(0, (tx1 - tx0) // 2 - ry // 2)
                d.line([(mid - half, ty0 - ry), (mid + half, ty0 - ry)], fill=roof_col)
            # Tower windows (warm yellow lit windows at night!)
            d.rectangle([mid - 1, ty0 + 6, mid, ty0 + 9], fill=win_col)
            if mode == "night":
                d.rectangle([mid - 1, ty0 + 16, mid, ty0 + 19], fill=win_col)
                d.rectangle([mid - 1, ty0 + 26, mid, ty0 + 29], fill=win_col)

        d.rectangle([55, 70, 64, 81], fill=win_col)
        if mode == "night":
            # Extra glowing wall windows at night
            for wx in (20, 26, 92, 98):
                d.rectangle([wx, 70, wx + 1, 73], fill=win_col)

        d.rectangle([0, 82, 119, 90], fill=flower_c)
        for fx in range(2, 118, 4):
            d.rectangle([fx, 81 + (fx % 3), fx + 2, 85], fill=flower_a)
            d.rectangle([fx + 1, 85, fx + 3, 88], fill=flower_b)
        d.rectangle([0, 89, 119, 119], fill=flower_b)

        # --- PURE BLACK #000000 HUD MASKS + SCENE-HARMONIZED BORDERS ---
        overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        od = ImageDraw.Draw(overlay)

        black_fill = (0, 0, 0, 240)
        sky_blue = (124, 196, 255, 255)      # #7CC4FF top clock mask
        lavender_gray = (180, 176, 212, 255) # #B4B0D4 boss HP box
        stone_blue = (143, 168, 200, 255)    # #8FA8C8 bottom HUD & side pills

        # 1. Top Date + HH:MM:SS Mask shifted down +6px (y=7..30 on 120-grid -> px 28..120) to clear 12-o'clock system green dot!
        draw_pixel_box(od, 38, 7, 81, 13, black_fill, sky_blue)
        draw_pixel_box(od, 26, 13, 93, 29, black_fill, sky_blue)
        od.rectangle([39, 13, 80, 14], fill=black_fill)

        # 2. Left Score Pill (#8FA8C8 border)
        draw_pixel_box(od, 16, 31, 48, 42, black_fill, stone_blue)

        # 3. Right MEMBER Card (#8FA8C8 border)
        draw_pixel_box(od, 71, 31, 103, 42, black_fill, stone_blue)

        # (Note: Central Skill Banner & Pop-up Left 5-Stat Panel are rendered dynamically in JS
        #  so their border colors / visibility can change live!)

        # 6. Boss Right Tap-Attack & HP Panel (#B4B0D4 border)
        draw_pixel_box(od, 72, 53, 109, 65, black_fill, lavender_gray)

        # 7. Bottom 3-Column HUD Card (#8FA8C8 border)
        draw_pixel_box(od, 26, 88, 93, 108, black_fill, stone_blue)

        im = Image.alpha_composite(im, overlay)
        im.resize((480, 480), Image.Resampling.NEAREST).save(os.path.join(bg_dir, f"stage_{mode}.png"))


def draw_weapon_on_grid(grid, wtype, frame):
    g = [list(r) for r in grid]
    dy = 0 if frame == 0 else -1

    def put(x, y, ch):
        yy = y + dy
        if 0 <= yy < 16 and 0 <= x < 16:
            g[yy][x] = ch

    if wtype == "hammer_pipe":
        put(12, 6, "G"); put(13, 6, "G"); put(14, 6, "G")
        put(12, 7, "G"); put(13, 7, "W"); put(14, 7, "G")
        put(13, 8, "M"); put(13, 9, "M"); put(13, 10, "M"); put(13, 11, "M")
        put(1, 5, "M"); put(2, 5, "M"); put(2, 6, "M"); put(2, 7, "M"); put(2, 8, "M"); put(2, 9, "M")
    elif wtype in ("giant_hammer", "diva_hammer"):
        for x in (11, 12, 13, 14):
            put(x, 5, "G"); put(x, 6, "W"); put(x, 7, "G")
        for y in (8, 9, 10, 11):
            put(12, y, "M")
    elif wtype == "chainsaw":
        for x in (11, 12, 13, 14, 15):
            put(x, 8, "G"); put(x, 9, "A" if x % 2 == 0 else "W")
        put(11, 10, "M"); put(12, 10, "M")
    elif wtype == "rifle":
        for x in (11, 12, 13, 14, 15):
            put(x, 9, "G")
        put(12, 8, "A"); put(11, 10, "M")
    elif wtype == "bow":
        put(13, 6, "A"); put(14, 7, "A"); put(14, 8, "A"); put(14, 9, "A"); put(13, 10, "A")
        put(12, 8, "W"); put(13, 8, "W"); put(15, 8, "A")
    elif wtype == "bouquet":
        put(12, 7, "W"); put(13, 7, "A"); put(14, 7, "W")
        put(12, 8, "A"); put(13, 8, "W"); put(14, 8, "A")
        put(13, 9, "M"); put(13, 10, "M")
    elif wtype == "bear":
        put(12, 7, "W"); put(14, 7, "W")
        put(12, 8, "W"); put(13, 8, "W"); put(14, 8, "W")
        put(12, 9, "W"); put(13, 9, "K"); put(14, 9, "W")
        put(12, 10, "W"); put(13, 10, "W"); put(14, 10, "W")
    elif wtype == "megaphone":
        put(12, 8, "W"); put(13, 7, "W"); put(14, 7, "A")
        put(12, 9, "W"); put(13, 8, "W"); put(14, 8, "A"); put(14, 9, "A")
        put(12, 10, "M")
    return ["".join(r) for r in g]


def apply_hair_and_headpiece(grid, hairstyle, outfit, headpiece, frame, petite):
    g = [list(r) for r in grid]
    dy = (1 if frame == 1 else 0) + (1 if petite else 0)

    def put(x, y, ch):
        yy = y + dy
        if 0 <= yy < 16 and 0 <= x < 16:
            g[yy][x] = ch

    # If petite (ANNA), shift body down by 1px for cute compact silhouette
    if petite:
        g = [list("................")] + g[:-1]

    # Add 3-tone hair highlights (L) on crown & shadow (h) on lower/outer locks
    for x in (4, 5, 8, 9):
        put(x, 2, "L")
    for x in (3, 10):
        put(x, 3, "h")

    # Hairstyle silhouette customization
    if hairstyle == "updo":
        # MAIKA: clean updo bun on top, no long trailing side hair
        for x in (5, 6, 7, 8):
            put(x, 1, "H")
        put(6, 1, "L")
        put(2, 6, "."); put(11, 6, ".")
    elif hairstyle == "high_pony":
        # IORI: distinct high ponytail flowing out the back-left!
        put(2, 1, "h"); put(1, 2, "H"); put(2, 2, "L")
        put(0, 3, "h"); put(1, 3, "H"); put(0, 4, "h"); put(1, 4, "H")
        put(0, 5, "h"); put(1, 5, "h"); put(1, 6, "h")
    elif hairstyle == "twin_drill":
        # KIARA: iconic twin spiral twintails on both sides!
        for x in (1, 12):
            put(x, 3, "L"); put(x, 4, "H"); put(x, 5, "h"); put(x, 6, "L")
            put(x, 7, "H"); put(x, 8, "h"); put(x, 9, "H"); put(x, 10, "h")
        put(0, 5, "H"); put(0, 8, "h")
        put(13, 5, "H"); put(13, 8, "h")
    elif hairstyle == "side_mid":
        # SHOKO: medium hair swept to one side
        put(2, 7, "H"); put(2, 8, "h"); put(2, 9, "H"); put(3, 8, "L")
        put(11, 7, "h")
    elif hairstyle == "long_wave":
        # EMIRI, HITOMI, HANA, SANA, ANNA, RISA: long wavy hair flowing down both sides
        for x in (2, 11):
            put(x, 7, "H"); put(x, 8, "h"); put(x, 9, "H"); put(x, 10, "h")
        put(1, 8, "L"); put(12, 8, "L")
        put(1, 10, "h"); put(12, 10, "h")

    # Stage dress black-and-white polka-dot headpieces!
    if outfit == "stage":
        if headpiece == "side_deco":
            put(2, 2, "K"); put(3, 2, "W"); put(2, 3, "W")
        elif headpiece == "side_clip":
            put(9, 2, "K"); put(10, 2, "W")
        elif headpiece == "pony_ribbon":
            put(2, 2, "K"); put(3, 2, "W"); put(2, 1, "W")
        elif headpiece == "wide_band":
            for x in range(3, 11):
                put(x, 1, "K" if x % 2 == 0 else "W")
        elif headpiece == "thin_band":
            for x in range(4, 10):
                put(x, 1, "K" if x % 2 == 0 else "W")
        elif headpiece == "top_bow":
            put(5, 0, "K"); put(6, 0, "W"); put(7, 0, "K"); put(8, 0, "W")
            put(6, 1, "K"); put(7, 1, "W")
        elif headpiece == "cat_bows":
            # SANA: twin cat-ear style black-and-white bows on top!
            put(3, 0, "K"); put(4, 0, "W"); put(3, 1, "W"); put(4, 1, "K")
            put(9, 0, "W"); put(10, 0, "K"); put(9, 1, "K"); put(10, 1, "W")
        elif headpiece == "side_bow":
            put(9, 1, "K"); put(10, 1, "W"); put(10, 2, "K")
        elif headpiece == "twin_bows":
            # RISA: symmetric twin black-and-white bows
            put(2, 1, "K"); put(3, 1, "W"); put(2, 2, "W")
            put(10, 1, "W"); put(11, 1, "K"); put(11, 2, "W")

    return ["".join(r) for r in g]


def generate_members():
    m_dir = os.path.join(OUT, "members")
    ensure_dir(m_dir)

    outfits = {
        "white": (
            [
                "................",
                "....WWWWWW......",
                "...WHHHHHHW.....",
                "..HHHHHHHHHH....",
                "..HHSSSSSSHH....",
                "..HHSKSSKSHH....",
                "..HHSPSSPSSH....",
                "...HSSSSSSH.....",
                "....WAAAAW......",
                "...WWWWWWWW.....",
                "..WWWWWWWWWW....",
                "..WWWWWWWWWW....",
                "...WWWWWWWW.....",
                "....SS..SS......",
                "....WW..WW......",
                "................",
            ],
            [
                "................",
                "................",
                "....WWWWWW......",
                "...WHHHHHHW.....",
                "..HHHHHHHHHH....",
                "..HHSSSSSSHH....",
                "..HHSKSSKSHH....",
                "..HHSPSSPSSH....",
                "...HSSSSSSH.....",
                "....WAAAAW......",
                "...WWWWWWWW.....",
                "..WWWWWWWWWW....",
                "..WWWWWWWWWW....",
                "....SS..SS......",
                "....WW..WW......",
                "................",
            ],
        ),
        "sailor": (
            [
                "................",
                "....NNNNNN......",
                "...WHHHHHHW.....",
                "..HHHHHHHHHH....",
                "..HHSSSSSSHH....",
                "..HHSKSSKSHH....",
                "..HHSPSSPSSH....",
                "...HSSSSSSH.....",
                "...WWNNNNWW.....",
                "...WWWNNWWW.....",
                "..NNNNNNNNNN....",
                "..NNNWNNWNNN....",
                "...NNNNNNNN.....",
                "....SS..SS......",
                "....WW..WW......",
                "................",
            ],
            [
                "................",
                "................",
                "....NNNNNN......",
                "...WHHHHHHW.....",
                "..HHHHHHHHHH....",
                "..HHSSSSSSHH....",
                "..HHSKSSKSHH....",
                "..HHSPSSPSSH....",
                "...HSSSSSSH.....",
                "...WWNNNNWW.....",
                "...WWWNNWWW.....",
                "..NNNNNNNNNN....",
                "..NNNWNNWNNN....",
                "....SS..SS......",
                "....WW..WW......",
                "................",
            ],
        ),
        "stage": (
            [
                "................",
                "...KKKKKKKK.....",
                "...KHHHHHHK.....",
                "..HHHHHHHHHH....",
                "..HHSSSSSSHH....",
                "..HHSKSSKSHH....",
                "..HHSPSSPSSH....",
                "...HSSSSSSH.....",
                "...KWWAAWWK.....",
                "..KWWWWWWWWK....",
                "..KWWWWWWWWK....",
                "..KKKKKKKKKK....",
                "...WWWWWWWW.....",
                "....SS..SS......",
                "....KK..KK......",
                "................",
            ],
            [
                "................",
                "................",
                "...KKKKKKKK.....",
                "...KHHHHHHK.....",
                "..HHHHHHHHHH....",
                "..HHSSSSSSHH....",
                "..HHSKSSKSHH....",
                "..HHSPSSPSSH....",
                "...HSSSSSSH.....",
                "...KWWAAWWK.....",
                "..KWWWWWWWWK....",
                "..KWWWWWWWWK....",
                "..KKKKKKKKKK....",
                "....SS..SS......",
                "....KK..KK......",
                "................",
            ],
        ),
    }

    for mid, h_main, h_shad, h_high, accent, wtype, hairstyle, headpiece, petite in MEMBERS:
        pal = {
            ".": None, "K": (28, 22, 34, 255),
            "H": (*hex_rgb(h_main), 255),
            "h": (*hex_rgb(h_shad), 255),
            "L": (*hex_rgb(h_high), 255),
            "A": (*accent, 255),
            "W": (250, 248, 252, 255), "S": (255, 226, 208, 255), "N": (30, 58, 118, 255),
            "P": (244, 114, 182, 255), "G": (210, 218, 228, 255), "M": (148, 163, 184, 255),
        }
        for o_name, (b0, b1) in outfits.items():
            for fi, base in enumerate((b0, b1)):
                g = apply_hair_and_headpiece(base, hairstyle, o_name, headpiece, fi, petite)
                g = draw_weapon_on_grid(g, wtype, fi)
                render_grid(g, pal, scale=6).save(os.path.join(m_dir, f"{mid}_{o_name}_{fi}.png"))


def generate_boss():
    # 64x72 standing fluffy White Bear (16x18 grid * 4) with round ears, pink inner ears,
    # round cheeks, oval snout, black dot eyes, black nose, pink collar, waving paws!
    b_dir = os.path.join(OUT, "boss")
    ensure_dir(b_dir)
    pal = {
        ".": None,
        "B": (148, 163, 184, 255),  # soft gray-blue outline
        "W": (255, 255, 255, 255),  # pure white fur
        "S": (226, 232, 240, 255),  # soft snout shading
        "P": (249, 168, 212, 255),  # pastel pink inner ear & collar
        "K": (24, 24, 34, 255),     # black dot eyes & nose
    }
    pal_hit = {
        ".": None,
        "B": (255, 255, 255, 255),
        "W": (255, 255, 255, 255),
        "S": (255, 244, 250, 255),
        "P": (255, 224, 240, 255),
        "K": (236, 72, 153, 255),   # bright dizzy (>_<) eyes on white flash
    }
    bear_0 = [
        "..BBB......BBB..",
        ".BPPWB....BWPPB.",
        ".BPPPBBBBBBPPPB.",
        ".BWWWWWWWWWWWWB.",
        "..BWWWWWWWWWWB..",
        ".BWWWKWWWWKWWWB.",
        ".BWWWWSSSSWWWWB.",
        ".BWWWSWKKWSWWWB.",
        "..BWWSSSSSSWWB..",
        "...BPPPWWPPPB...",
        ".BBWPWWWWWWPWBB.",
        "BWPBWWWWWWWWBPWB",
        ".BBWPWWWWWWPWBB.",
        "..BWWWWWWWWWWB..",
        ".BWWPWWWWWWPWWB.",
        ".BWPPPBBBBPPPW B".replace(" ", ""),
        "..BBBB....BBBB..",
        "................",
    ]
    bear_1 = [
        "................",
        "..BBB......BBB..",
        ".BPPWB....BWPPB.",
        ".BPPPBBBBBBPPPB.",
        ".BWWWWWWWWWWWWB.",
        "..BWWWWWWWWWWB..",
        ".BWWWKWWWWKWWWB.",
        ".BWWWWSSSSWWWWB.",
        ".BWWWSWKKWSWWWB.",
        "..BWWSSSSSSWWB..",
        "BB.BPPPWWPPPB.BB",
        "BWPBWWWWWWWWBPWB",
        ".BBWPWWWWWWPWBB.",
        "..BWWWWWWWWWWB..",
        ".BWWPWWWWWWPWWB.",
        ".BWPPPBBBBPPPWB.",
        "..BBBB....BBBB..",
        "................",
    ]
    bear_hit = [
        "..BBB......BBB..",
        ".BPPWB....BWPPB.",
        ".BPPPBBBBBBPPPB.",
        ".BWWWWWWWWWWWWB.",
        "..BWWWWWWWWWWB..",
        ".BWWKWWWWWWKWWB.",
        ".BWWWKSSSSKWWWB.",
        ".BWWKWWKKWWKWWB.",
        "..BWWSSSSSSWWB..",
        "...BPPPWWPPPB...",
        ".BBWPWWWWWWPWBB.",
        "BWPBWWWWWWWWBPWB",
        ".BBWPWWWWWWPWBB.",
        "..BWWWWWWWWWWB..",
        ".BWWPWWWWWWPWWB.",
        ".BWPPPBBBBPPPWB.",
        "..BBBB....BBBB..",
        "................",
    ]
    render_grid(bear_0, pal, scale=4).save(os.path.join(b_dir, "bear_0.png"))      # 64x72
    render_grid(bear_1, pal, scale=4).save(os.path.join(b_dir, "bear_1.png"))      # 64x72
    render_grid(bear_hit, pal_hit, scale=4).save(os.path.join(b_dir, "bear_hit.png"))

    # 4 Branch White Bear Variants (64x72, 2 frames each, reusing exact bear base + distinct features!)
    pal_ext = dict(pal)
    pal_ext.update({
        "R": (255, 72, 88, 255),    # rage red / royal crimson
        "D": (185, 28, 48, 255),    # dark crimson cape shade
        "Y": (255, 213, 79, 255),   # bright gold crown
        "H": (255, 77, 148, 255),   # charm hot-pink heart / bow
        "L": (213, 128, 255, 255),  # charm lavender-pink highlight
        "M": (148, 163, 184, 255),  # flag pole silver
    })

    def make_variant(base_grid, mode, frame):
        g = [list(r) for r in base_grid]
        dy = 1 if frame == 1 else 0
        def put(x, y, ch):
            yy = y + dy
            if 0 <= yy < 18 and 0 <= x < 16:
                g[yy][x] = ch

        if mode == "rage":
            # Angry slanted brows + red anger vein (💢) on top-right forehead
            put(4, 4, "R"); put(5, 5, "R"); put(11, 4, "R"); put(10, 5, "R")
            put(11, 2, "R"); put(13, 2, "R"); put(12, 3, "R"); put(11, 4, "R"); put(13, 4, "R")
            put(6, 9, "R"); put(9, 9, "R")
        elif mode == "charm":
            # Pink heart eyes + cute pink-lavender bow between ears
            put(4, 5, "H"); put(5, 5, "H"); put(4, 6, "H")
            put(10, 5, "H"); put(11, 5, "H"); put(11, 6, "H")
            for bx, by, ch in [(5, 1, "H"), (6, 1, "L"), (7, 2, "H"), (8, 2, "H"), (9, 1, "L"), (10, 1, "H"), (6, 2, "H"), (9, 2, "H")]:
                put(bx, by, ch)
        elif mode == "king":
            # Bright golden 3-point crown + royal crimson/gold cape
            for cx, cy, ch in [
                (5, 0, "Y"), (8, 0, "Y"), (10, 0, "Y"),
                (5, 1, "Y"), (6, 1, "Y"), (7, 1, "R"), (8, 1, "Y"), (9, 1, "R"), (10, 1, "Y"),
                (5, 2, "Y"), (6, 2, "Y"), (7, 2, "Y"), (8, 2, "Y"), (9, 2, "Y"), (10, 2, "Y"),
            ]:
                put(cx, cy, ch)
            for ry in range(10, 15):
                put(0, ry, "R"); put(1, ry, "D"); put(14, ry, "D"); put(15, ry, "R")
            put(1, 10, "Y"); put(14, 10, "Y")
        elif mode == "peace":
            # Happy smiling crescent eyes + rosy cheeks + raised white peace flag
            put(4, 5, "W"); put(11, 5, "W")
            put(4, 5, "K"); put(5, 4, "K"); put(6, 5, "K")
            put(9, 5, "K"); put(10, 4, "K"); put(11, 5, "K")
            put(3, 6, "P"); put(12, 6, "P")
            # White peace flag held on right side
            for fy in range(1, 11):
                put(14, fy, "M")
            for fy in range(1, 6):
                put(11, fy, "W"); put(12, fy, "W"); put(13, fy, "W")
            put(12, 3, "H")
        return ["".join(r) for r in g]

    for vmode in ("rage", "charm", "king", "peace"):
        render_grid(make_variant(bear_0, vmode, 0), pal_ext, scale=4).save(os.path.join(b_dir, f"bear_{vmode}_0.png"))
        render_grid(make_variant(bear_1, vmode, 1), pal_ext, scale=4).save(os.path.join(b_dir, f"bear_{vmode}_1.png"))


def generate_weapons_vfx_and_icons():
    w_dir = os.path.join(OUT, "weapons")
    v_dir = os.path.join(OUT, "vfx")
    ic_dir = os.path.join(OUT, "icons")
    i_dir = os.path.join(OUT, "items")
    for d in (w_dir, v_dir, ic_dir, i_dir):
        ensure_dir(d)

    w8 = [
        "........",
        "..AAAA..",
        ".AAWWAA.",
        "..AAAA..",
        "...MM...",
        "...MM...",
        "...MM...",
        "..MMMM..",
    ]
    bg12 = [
        "............",
        "..AAA..AAA..",
        ".AAAAWWAAAA.",
        ".AAAKAAKAAA.",
        ".AAAAAAAAAA.",
        "..AAAAAAAA..",
        "...AAAAAA...",
        "....AAAA....",
        ".....AA.....",
        "............",
        "............",
        "............",
    ]
    wp12 = [
        "............",
        "....AAAA....",
        "...AAWWAA...",
        "....AAAA....",
        ".....MM.....",
        ".....MM.....",
        ".....MM.....",
        ".....MM.....",
        "....MMMM....",
        "............",
        "............",
        "............",
    ]

    # 10 distinct 16x16 -> 32x32 (scale=2) signature weapon hit VFX!
    vfx_specs = {
        "shoko": (((250, 204, 21, 255), (249, 115, 22, 255)), [
            "......A..A......",
            "....A.A..A.A....",
            "..B..AAWWAA..B..",
            "...BBWWWWWWBB...",
            "..BWWAAWWAAWWB..",
            "....BWWWWWWB....",
            ".....BWWWWB.....",
            "...AA.WWWW.AA...",
            "..BWW.WWWW.WWB..",
            ".....BWWWWB.....",
            "....BWWWWWWB....",
            "..BWWAAWWAAWWB..",
            "...BBWWWWWWBB...",
            "..B..AAWWAA..B..",
            "....A.A..A.A....",
            "......A..A......",
        ]),
        "maika": (((167, 243, 208, 255), (255, 255, 255, 255)), [
            ".....AAAAAA.....",
            "...AA......AA...",
            "..A..BBBBBB..A..",
            ".A..B......B..A.",
            ".A.B..AAAA..B.A.",
            "A..B.A....A.B..A",
            "A.B.A..BB..A.B.A",
            "A.B.A.BBBB.A.B.A",
            "A.B.A.BBBB.A.B.A",
            "A.B.A..BB..A.B.A",
            "A..B.A....A.B..A",
            ".A.B..AAAA..B.A.",
            ".A..B......B..A.",
            "..A..BBBBBB..A..",
            "...AA......AA...",
            ".....AAAAAA.....",
        ]),
        "iori": (((192, 132, 252, 255), (245, 208, 254, 255)), [
            "AA............AA",
            "ABA..........ABA",
            ".ABA........ABA.",
            "..ABA......ABA..",
            "...ABA....ABA...",
            "....ABA..ABA....",
            ".....ABBBBA.....",
            "......BBBB......",
            "......BBBB......",
            ".....ABBBBA.....",
            "....ABA..ABA....",
            "...ABA....ABA...",
            "..ABA......ABA..",
            ".ABA........ABA.",
            "ABA..........ABA",
            "AA............AA",
        ]),
        "emiri": (((244, 114, 182, 255), (192, 132, 252, 255)), [
            "................",
            ".....BBBBBB.....",
            "...BBAAAAAAbb...",
            "..BAAAAAAAAAAb..",
            ".BAAWWWWWWWWAAb.",
            ".BAWW......WWAb.",
            "B.AW..AAAA..WA.B",
            "B.AW.AAWWAA.WA.B",
            "B.AW.AAWWAA.WA.B",
            "B.AW..AAAA..WA.B",
            ".BAWW......WWAb.",
            ".BAAWWWWWWWWAAb.",
            "..BAAAAAAAAAAb..",
            "...BBAAAAAABB...",
            ".....BBBBBB.....",
            "................",
        ]),
        "hitomi": (((250, 204, 21, 255), (254, 249, 195, 255)), [
            "...........AA...",
            "..........ABBA..",
            ".........ABBBA..",
            "........ABBBBA..",
            ".......ABBBA....",
            "......ABBBA.....",
            ".....ABBBA......",
            "....ABBBA.......",
            "...ABBBA........",
            "..ABBBA.........",
            ".ABBBA..........",
            "ABBBA...........",
            "ABBA............",
            ".AA.............",
            "................",
            "................",
        ]),
        "hana": (((244, 114, 182, 255), (253, 164, 175, 255)), [
            ".......AA.......",
            ".......AA.......",
            "....AAAAAAAA....",
            "...AA......AA...",
            "..AA..BB.BB..A..",
            "..A..BBBBBBB.A..",
            ".AA..BBBBBBB.AA.",
            "AAAA..BBBBB.AAAA",
            "AAAA...BBB..AAAA",
            ".AA.....B....AA.",
            "..A..........A..",
            "..AA........AA..",
            "...AA......AA...",
            "....AAAAAAAA....",
            ".......AA.......",
            ".......AA.......",
        ]),
        "kiara": (((255, 255, 255, 255), (249, 168, 212, 255)), [
            "......AA........",
            ".....AAAA.......",
            "..BB..AA...BB...",
            ".BBBB.....BBBB..",
            "..BB..AA...BB...",
            ".....AAAA.......",
            "AA..AAWWAA..AA..",
            "AAAAAWWWWAAAAA..",
            "AA..AAWWAA..AA..",
            ".....AAAA.......",
            "..BB..AA...BB...",
            ".BBBB.....BBBB..",
            "..BB..AA...BB...",
            ".....AAAA.......",
            "......AA........",
            "................",
        ]),
        "sana": (((103, 232, 249, 255), (56, 189, 248, 255)), [
            "....AAAAAAAA....",
            "..AA........AA..",
            ".A...BBBBBB...A.",
            ".A..B......B..A.",
            "A..B..AAAA..B..A",
            "A.B..A....A..B.A",
            "A.B.A..WW..A.B.A",
            "A.B.A.WWWW.A.B.A",
            "A.B.A.WWWW.A.B.A",
            "A.B.A..WW..A.B.A",
            "A.B..A....A..B.A",
            "A..B..AAAA..B..A",
            ".A..B......B..A.",
            ".A...BBBBBB...A.",
            "..AA........AA..",
            "....AAAAAAAA....",
        ]),
        "anna": (((59, 130, 246, 255), (125, 211, 252, 255)), [
            "..........BB....",
            "...........BB...",
            "......BB....BB..",
            ".......BB....BB.",
            "..BB....BB....B.",
            "...BB....BB...B.",
            "AA..BB....B...B.",
            "AAWW.BB...B...B.",
            "AAWW.BB...B...B.",
            "AA..BB....B...B.",
            "...BB....BB...B.",
            "..BB....BB....B.",
            ".......BB....BB.",
            "......BB....BB..",
            "...........BB...",
            "..........BB....",
        ]),
        "risa": (((103, 232, 249, 255), (186, 230, 253, 255)), [
            "AAAA........AAAA",
            "A..............A",
            "A.....BBBB.....A",
            "A....B....B....A",
            "....B..AA..B....",
            "...B..A..A..B...",
            "..B..A.WW.A..B..",
            "..B..A.WW.A..B..",
            "..B..A.WW.A..B..",
            "..B..A.WW.A..B..",
            "...B..A..A..B...",
            "....B..AA..B....",
            "A....B....B....A",
            "A.....BBBB.....A",
            "A..............A",
            "AAAA........AAAA",
        ]),
    }

    # 10 genuinely distinct 12x12 weapon pixel-art matrices (rendered at scale=2 -> 24x24 8-bit Indexed PNG!)
    weapon_24_grids = {
        # 01 SHOKO: Steel Pipe & Hammer (銀灰鐵管+錘頭)
        "shoko": [
            "......KKKK..",
            ".....KMMWWK.",
            "..KKKKMMMMK.",
            ".KMMWKKKKKK.",
            ".KMK....KMK.",
            ".KMK....KMK.",
            ".KMK....KMK.",
            ".KMK....KMK.",
            ".KMK....KMK.",
            ".KMK....KAK.",
            "..KK....KK..",
            "............",
        ],
        # 02 MAIKA: White Bear Plush (純白小熊+粉紅愛心)
        "maika": [
            ".KKK....KKK.",
            "KWWWK..KWWWK",
            "KWPKKKKKKPWK",
            ".KWWWWWWWWK.",
            ".KWWKWWKWWK.",
            ".KWWWWWWWWK.",
            "..KWWPPWWK..",
            ".KWWPPPPWWK.",
            ".KWWWWWWWWK.",
            "..KWWKKWWK..",
            "..KKK..KKK..",
            "............",
        ],
        # 03 IORI: Chainsaw (紫色機身+銀白鋸齒刀刃)
        "iori": [
            "............",
            "....K.K.K.K.",
            "...KMWMWMWWK",
            ".KKKMWWWWWWK",
            "KAAKMWMWMWWK",
            "KAAAKKKKKKK.",
            "KAAAK.......",
            "KAAAK.......",
            ".KKK........",
            "............",
            "............",
            "............",
        ],
        # 04 EMIRI: Pink Giant Hammer (粉紅巨錘)
        "emiri": [
            "..KKKKKKKK..",
            ".KPPPPPPPPK.",
            ".KPWWPPWWPK.",
            ".KPPPPPPPPK.",
            ".KPPPPPPPPK.",
            "..KKKKKKKK..",
            ".....KMK....",
            ".....KMK....",
            ".....KMK....",
            ".....KMK....",
            ".....KKK....",
            "............",
        ],
        # 05 HITOMI: Bow & Arrow (鮮紅弓箭)
        "hitomi": [
            "....KKK.....",
            "...KAAK..KK.",
            "..KAK..KWWK.",
            ".KAK..KWWK..",
            ".KAK.KWWK...",
            "KAK.KWWK....",
            "KAKKWWK.....",
            ".KAKWK......",
            ".KAK........",
            "..KAK.......",
            "...KAAK.....",
            "....KKK.....",
        ],
        # 06 HANA: Sniper Rifle (橘色槍托+長黑槍管+瞄準鏡)
        "hana": [
            "............",
            "....KKKK....",
            "....KMMK....",
            "..KKKKKKKKKK",
            ".KAAKMMMMMMK",
            "KAAAKKKKKKKK",
            "KAAAK.KMK...",
            "KAAK..KK....",
            ".KK.........",
            "............",
            "............",
            "............",
        ],
        # 07 KIARA: White Bouquet (純白花束+粉紅緞帶)
        "kiara": [
            "...KK..KK...",
            "..KWWKKWWK..",
            ".KWWWWWWWWK.",
            ".KWKWWWWKWK.",
            "..KWWWWWWK..",
            "...KPPPPK...",
            "..KPPWWPPK..",
            "...KPPPPK...",
            "....KGGK....",
            "....KGGK....",
            ".....KK.....",
            "............",
        ],
        # 08 SANA: Green Giant Hammer (翠綠巨錘)
        "sana": [
            "..KKKKKKKK..",
            ".KGGGGGGGGK.",
            ".KGWWGGWWGK.",
            ".KGGGGGGGGK.",
            ".KGGGGGGGGK.",
            "..KKKKKKKK..",
            ".....KMK....",
            ".....KMK....",
            ".....KMK....",
            ".....KMK....",
            ".....KKK....",
            "............",
        ],
        # 09 ANNA: Megaphone (藍白大聲公+音波)
        "anna": [
            ".......KK...",
            "......KBBK..",
            "....KKBWWK..",
            "..KKBWWWWK.W",
            ".KBBWWWWWK..",
            ".KBBWWWWWK.W",
            "..KKBWWWWK..",
            "....KKBWWK..",
            "....KMKBBK..",
            "....KMK.KK..",
            "....KK......",
            "............",
        ],
        # 10 RISA: Blue-Ribbon White Bear (純白小熊+天藍蝴蝶結)
        "risa": [
            ".KKK....KKK.",
            "KWWWK..KWWWK",
            "KWWKKKKKKWWK",
            ".KWWWWWWWWK.",
            ".KWWKWWKWWK.",
            ".KWWWWWWWWK.",
            "..KBBWWBBK..",
            ".KBBBBBBBBK.",
            ".KWWBBBBWWK.",
            "..KWWKKWWK..",
            "..KKK..KKK..",
            "............",
        ],
    }

    for mid, h_main, _h_shad, _h_high, accent, *_rest in MEMBERS:
        hair = hex_rgb(h_main)
        pal_w24 = {
            ".": None,
            "K": (24, 24, 34, 255),
            "W": (255, 255, 255, 255),
            "M": (180, 192, 210, 255),
            "A": (*accent, 255),
            "P": (249, 136, 188, 255),
            "G": (74, 222, 128, 255),
            "B": (96, 190, 255, 255),
        }
        pal_w = {".": None, "A": (*accent, 255), "W": (255, 255, 255, 255), "M": (180, 190, 205, 255)}
        pal_b = {".": None, "A": (*accent, 255), "W": (255, 255, 255, 255), "K": (*hair, 255)}
        render_grid(weapon_24_grids[mid], pal_w24, scale=2).save(os.path.join(w_dir, f"w16_{mid}.png"))  # 24x24!
        render_grid(wp12, pal_w, scale=3).save(os.path.join(i_dir, f"wp_{mid}.png"))
        render_grid(bg12, pal_b, scale=3).save(os.path.join(i_dir, f"bg_{mid}.png"))
        (ca, cb), vgrid = vfx_specs[mid]
        vpal = {".": None, "A": ca, "B": cb, "b": cb, "W": (255, 255, 255, 255)}
        render_grid(vgrid, vpal, scale=2).save(os.path.join(v_dir, f"hit_{mid}.png"))  # 32x32

    mini_icons = {
        "step":   ((52, 211, 153, 255), ["..AA..", ".AAAA.", ".AA...", "...AA.", "..AAAA", "...AA."]),
        "hr":     ((248, 113, 113, 255), [".AA.AA", "AAAAAA", "AAAAAA", ".AAAA.", "..AA..", "......"]),
        "cal":    ((251, 146, 60, 255),  ["..AA..", ".AAAA.", "AAAAAA", "AAWWAA", ".AAAA.", "..AA.."]),
        "sleep":  ((147, 197, 253, 255), ["..AAA.", ".AA...", "AA....", "AA....", ".AA...", "..AAA."]),
        "bat":    ((250, 204, 21, 255),  ["..AA..", ".AAAA.", ".AWWA.", ".AAAA.", ".AAAA.", "......"]),
        "stress": ((244, 114, 182, 255), ["..AA..", ".A..A.", "A.AA.A", "A.AA.A", ".A..A.", "..AA.."]),
    }
    for name, (col, grid) in mini_icons.items():
        render_grid(grid, {".": None, "A": col, "W": (255, 255, 255, 255)}, scale=2).save(os.path.join(ic_dir, f"ic_{name}.png"))

    # EX White Bear Cannon Beam VFX (64x32)
    cannon_grid = [
        "............AAAA",
        "........AAAABBBB",
        "....AAAABBBBWWWW",
        "AAAABBBBWWWWWWWW",
        "AAAABBBBWWWWWWWW",
        "....AAAABBBBWWWW",
        "........AAAABBBB",
        "............AAAA",
    ]
    render_grid(cannon_grid, {".": None, "A": (244, 114, 182, 255), "B": (250, 204, 21, 255), "W": (255, 255, 255, 255)}, scale=4).save(os.path.join(v_dir, "hit_cannon.png"))

    # Bear Boss Counter-Attack VFX: 32x32 pink 3-claw slash + 32x32 pink heart charm wave
    claw_grid = [
        "..AA....AA......",
        ".AWAA..AWAA..AA.",
        "..AWAA..AWAAAWAA",
        "...AWAA..AWAAWAA",
        "....AWAA..AWAAA.",
        ".....AWAA..AWA..",
        "......AWAA..AA..",
        ".......AA.......",
    ]
    render_grid(claw_grid, {".": None, "A": (244, 114, 182, 255), "W": (255, 255, 255, 255)}, scale=4).save(os.path.join(v_dir, "bear_claw.png"))
    charm_grid = [
        ".AA..AA.",
        "AAWWAAWW",
        "AWWWWWWA",
        ".AWWWWA.",
        "..AWWA..",
        "...AA...",
        "........",
        "........",
    ]
    render_grid(charm_grid, {".": None, "A": (236, 72, 153, 255), "W": (251, 207, 232, 255)}, scale=4).save(os.path.join(v_dir, "bear_charm.png"))

    # 2-frame alternating golden corner sparkles (32x32, 16x16 grid * 2) for NEW DEX celebration modal
    sparkle_1_grid = [
        "..Y..........Y..",
        ".YWY........YWY.",
        "..Y..........Y..",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "..Y..........Y..",
        ".YWY........YWY.",
        "..Y..........Y..",
    ]
    sparkle_2_grid = [
        "....Y......Y....",
        "................",
        ".Y............Y.",
        "YWY..........YWY",
        ".Y............Y.",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        ".Y............Y.",
        "YWY..........YWY",
        ".Y............Y.",
        "................",
        "....Y......Y....",
    ]
    sp_pal = {".": None, "Y": (255, 213, 79, 255), "W": (255, 255, 255, 255)}
    render_grid(sparkle_1_grid, sp_pal, scale=2).save(os.path.join(v_dir, "sparkle_1.png"))
    render_grid(sparkle_2_grid, sp_pal, scale=2).save(os.path.join(v_dir, "sparkle_2.png"))

    # Native Bluetooth Disconnect Icon (16x16, 8x8 grid * 2) for IMG_STATUS DISCONNECT
    bt_off_grid = [
        "...BB...",
        ".B.B.B..",
        "..BBB.R.",
        "...B.R..",
        "..R.BBB.",
        ".R.B.B..",
        "R..BB...",
        "........",
    ]
    render_grid(bt_off_grid, {".": None, "B": (148, 163, 184, 255), "R": (244, 63, 94, 255)}, scale=2).save(os.path.join(ic_dir, "bt_disconnect.png"))

    # MV Mini White Bear Carriage (24x16, 12x8 grid * 2, facing right!)
    # Pure white canopy carriage + pink heart accent + dark gray wheels + mini white bear pulling in front
    carriage_grid = [
        "..WWWWWW....",
        ".WWPWWPWW...",
        ".WWWWWWWW.W.",
        ".WPPPPPPWWWW",
        ".WWWWWWWWWWK",
        "..DDDDDD.WW.",
        "..DK..KD.W.W",
        "..DD..DD....",
    ]
    render_grid(carriage_grid, {
        ".": None,
        "W": (255, 255, 255, 255),
        "P": (244, 114, 182, 255),
        "D": (71, 85, 105, 255),
        "K": (24, 24, 34, 255),
    }, scale=2).save(os.path.join(ic_dir, "bear_carriage.png"))  # 24x16

    # 10,000-step 100% golden star / heart sparkle above carriage (12x12)
    star_grid = [
        "..YY..",
        ".YWWY.",
        "YWWWWY",
        ".YWWY.",
        "..YY..",
        "......",
    ]
    render_grid(star_grid, {".": None, "Y": (250, 204, 21, 255), "W": (255, 255, 255, 255)}, scale=2).save(os.path.join(ic_dir, "carriage_star.png"))

    # Bottom HUD Row 1 tri-color 10x10 icons (5x5 grid * 2): shoe, bear, book
    shoe_grid = [
        ".WW..",
        ".WW..",
        "WWWW.",
        "BBBBB",
        ".....",
    ]
    render_grid(shoe_grid, {".": None, "W": (255, 255, 255, 255), "B": (124, 196, 255, 255)}, scale=2).save(os.path.join(ic_dir, "hud_shoe.png"))
    bear_ic_grid = [
        "P...P",
        "WWWWW",
        "WKWWK",
        "WWPWW",
        ".WWW.",
    ]
    render_grid(bear_ic_grid, {".": None, "W": (255, 255, 255, 255), "P": (255, 126, 179, 255), "K": (24, 24, 34, 255)}, scale=2).save(os.path.join(ic_dir, "hud_bear.png"))
    book_grid = [
        "YYYY.",
        "YWWY.",
        "YWWY.",
        "YWWY.",
        "YYYY.",
    ]
    render_grid(book_grid, {".": None, "Y": (255, 213, 79, 255), "W": (255, 248, 220, 255)}, scale=2).save(os.path.join(ic_dir, "hud_book.png"))

    # DEX 24x24 icons: Row 3 (#11..#15) are 5 genuinely distinct 12x12*2 White Bear branch portraits!
    dex_dir = os.path.join(OUT, "dex")
    ensure_dir(dex_dir)
    dex_bear_pal = {
        ".": None,
        "K": (24, 24, 34, 255),
        "W": (255, 255, 255, 255),
        "S": (226, 232, 240, 255),
        "P": (249, 168, 212, 255),
        "H": (255, 77, 148, 255),
        "R": (255, 72, 88, 255),
        "Y": (255, 213, 79, 255),
        "L": (213, 128, 255, 255),
        "M": (148, 163, 184, 255),
    }
    dex_bear_12 = {
        # #11 WHITE BEAR (Classic MV white bear)
        "dex_11": [
            ".KKK....KKK.",
            "KWPKKKKKKPWK",
            "KWWWWWWWWWWK",
            "KWWKWWWWKWWK",
            "KWWWWSSWWWWK",
            "KWWWSKKSWWWK",
            ".KWWWWWWWWK.",
            "..KWWPPWWK..",
            ".KWWPPPPWWK.",
            ".KWWWWWWWWK.",
            "..KKK..KKK..",
            "............",
        ],
        # #12 RAGE BEAR (Angry slanted eyebrows + red 💢 anger vein)
        "dex_12": [
            ".KKK...R.R..",
            "KWPKKKK.R.K.",
            "KWWWWWWWRRWK",
            "KWRKWWWWKRWK",
            "KWWKRWWKRWWK",
            "KWWWSKKSWWWK",
            ".KWWWWWWWWK.",
            "..KWWRRWWK..",
            ".KWWRRRRWWK.",
            ".KWWWWWWWWK.",
            "..KKK..KKK..",
            "............",
        ],
        # #13 CHARM BEAR (Pink heart eyes + cute pink ribbon bow)
        "dex_13": [
            ".KK.HH.HH.KK",
            "KWP.HLHHLPWK",
            "KWWWWWWWWWWK",
            "KWHHWWWWHHWK",
            "KWWHSWWSWHWK",
            "KWWWSKKSWWWK",
            ".KWWWWWWWWK.",
            "..KWWLLWWK..",
            ".KWWLHHLLWK.",
            ".KWWWWWWWWK.",
            "..KKK..KKK..",
            "............",
        ],
        # #14 KING BEAR (Bright golden crown + royal crimson cape)
        "dex_14": [
            "...Y.YY.Y...",
            ".KKYYYYYYKK.",
            "KWPKYRYRYPWK",
            "KWWKWWWWKWWK",
            "KWWWWSSWWWWK",
            "KWWWSKKSWWWK",
            "R.KWWWWWWK.R",
            "RRKWYPPYWKRR",
            "RRKWWWWWWKRR",
            "R.KWWWWWWK.R",
            "..KKK..KKK..",
            "............",
        ],
        # #15 PEACE BEAR (Crescent smiling eyes + raised white peace flag)
        "dex_15": [
            ".KK....WWWM.",
            "KWPKKK.WHWM.",
            "KWWWWW.WWWM.",
            "KWKKWWKKWKM.",
            "KPWWSSWWPKM.",
            "KWWWSKKSWKM.",
            ".KWWWWWWKKM.",
            "..KWWPPWWKM.",
            ".KWWPPPPWKM.",
            ".KWWWWWWKKM.",
            "..KKK..KKK..",
            "............",
        ],
    }
    for dname, dgrid in dex_bear_12.items():
        render_grid(dgrid, dex_bear_pal, scale=2).save(os.path.join(dex_dir, f"{dname}.png"))  # 24x24!

    dex_specs = {
        "dex_16": ((255, 255, 255, 255), [".A......", ".AAAAAA.", ".AAWWAA.", ".AAAAAA.", ".A......", ".A......", ".A......", "........"]),
        "dex_17": ((96, 165, 250, 255),  ["........", "AA....AA", "AAAWWAAA", ".AAWWAA.", "AA....AA", "A......A", "........", "........"]),
        "dex_18": ((254, 240, 138, 255), ["..W..W..", "........", ".AAAAAA.", ".AAAAWAA", ".AAAAAA.", "..AAAA..", ".WWWWWW.", "........"]),
        "dex_19": ((192, 132, 252, 255), ["..AAAA..", ".AWWWWA.", ".AAAAAA.", "AAWWWWAA", "AAAAAAAA", ".AA..AA.", "........", "........"]),
        "dex_20": ((244, 114, 182, 255), ["....WWWW", "...WWAA.", "..WWAA..", ".AAWW...", "AA......", "A.......", "........", "........"]),
        "locked": ((71, 85, 105, 255),   ["..AAAA..", ".A....A.", ".....AA.", "...AAA..", "...AA...", "........", "...AA...", "........"]),
    }
    for dname, (col, dgrid) in dex_specs.items():
        render_grid(dgrid, {".": None, "A": col, "W": (255, 255, 255, 255), "K": (24, 24, 34, 255)}, scale=3).save(os.path.join(dex_dir, f"{dname}.png"))  # 24x24!


def generate_digits():
    d_dir = os.path.join(OUT, "digits")
    ensure_dir(d_dir)
    configs = [
        ("big", (255, 255, 255, 255), 7),
        ("sec", (124, 196, 255, 255), 3),
        ("aod", (153, 153, 153, 255), 8),  # #999999 dim gray for OLED anti-burn-in
    ]
    for prefix, fg, sc in configs:
        pal = {"0": None, "1": fg}
        for name, grid in DIGIT_GLYPHS.items():
            render_grid(grid, pal, scale=sc).save(os.path.join(d_dir, f"{prefix}_{name}.png"))
    # Pure integer 2x (10x14) crisp white HUD digits for HRV TEXT_IMG (zero scaling artifacts!)
    hud_pal = {"0": None, "1": (255, 255, 255, 255)}
    for name, grid in DIGIT_GLYPHS.items():
        if name == "colon":
            continue
        render_grid(grid, hud_pal, scale=2).save(os.path.join(d_dir, f"hud_{name}.png"))
    dash_grid = ["00000", "00000", "00000", "11111", "00000", "00000", "00000"]
    render_grid(dash_grid, {"0": None, "1": (148, 163, 184, 255)}, scale=2).save(os.path.join(d_dir, "hud_dash.png"))


def generate_logo():
    l_dir = os.path.join(OUT, "logo")
    ensure_dir(l_dir)
    src_path = r"C:\Users\thoma\.gemini\antigravity\brain\cb6c01f3-ec2a-455f-af98-cb5b83faabe8\.user_uploaded\media_1796630442709_a91fd770.jpg"
    im = Image.open(src_path).convert("RGBA")
    w, h = im.size
    crop = im.crop((int(w * 0.34), int(h * 0.23), int(w * 0.66), int(h * 0.76)))
    px = crop.load()
    for y in range(crop.size[1]):
        for x in range(crop.size[0]):
            r, g, b, _ = px[x, y]
            if r > 242 and g > 238 and b > 240:
                px[x, y] = (0, 0, 0, 0)
    bbox = crop.getbbox()
    if bbox:
        crop = crop.crop(bbox)
    small = crop.resize((26, 22), Image.Resampling.BILINEAR)
    spx = small.load()
    for y in range(22):
        for x in range(26):
            r, g, b, a = spx[x, y]
            if a < 110:
                spx[x, y] = (0, 0, 0, 0)
            else:
                spx[x, y] = (255, 224, 236, 255) if g > 190 else (238, 102, 146, 255)
    small.resize((64, 52), Image.Resampling.NEAREST).save(os.path.join(l_dir, "equal_love_pixel.png"))

    # AOD-only hollow wireframe '=LOVE' pixel heart Logo in dim rose #8C3B58 (84x72, minimal OLED lit pixels)
    aod_wire_grid = [
        "....LLLLLL........LLLLLL....",
        "..LL......LL....LL......LL..",
        ".L..........L..L..........L.",
        "L............LL............L",
        "L..........................L",
        "L..........................L",
        "L.......L....LL..L.L.LLL...L",
        "L...LLL.L...L..L.L.L.L.....L",
        "L.......L...L..L.L.L.LL....L",
        "L...LLL.L...L..L.L.L.L.....L",
        "L.......LLL..LL...L..LLL...L",
        ".L........................L.",
        "..L......................L..",
        "...L....................L...",
        "....L..................L....",
        ".....L................L.....",
        "......L..............L......",
        ".......L............L.......",
        "........L..........L........",
        ".........L........L.........",
        "..........L......L..........",
        "...........L....L...........",
        "............L..L............",
        ".............LL.............",
    ]
    render_grid(aod_wire_grid, {".": None, "L": (140, 59, 88, 255)}, scale=3).save(os.path.join(l_dir, "equal_love_aod.png"))


def generate_preview():
    bg = Image.open(os.path.join(OUT, "bg", "stage_day.png")).convert("RGBA")
    logo = Image.open(os.path.join(OUT, "logo", "equal_love_pixel.png")).convert("RGBA")
    shoko = Image.open(os.path.join(OUT, "members", "shoko_white_0.png")).convert("RGBA")
    boss = Image.open(os.path.join(OUT, "boss", "bear_0.png")).convert("RGBA")
    badge = Image.open(os.path.join(OUT, "items", "bg_shoko.png")).convert("RGBA")

    bg.alpha_composite(logo, (208, 122))
    bg.alpha_composite(shoko, (176, 240))
    bg.alpha_composite(boss, (334, 270))
    bg.alpha_composite(badge, (374, 130))

    d_dir = os.path.join(OUT, "digits")
    x = 124
    for s in ["big_0", "big_7", "big_colon", "big_0", "big_9"]:
        dg = Image.open(os.path.join(d_dir, f"{s}.png")).convert("RGBA")
        bg.alpha_composite(dg, (x, 54))
        x += dg.width + 5
    sx = x + 3
    for s in ["sec_colon", "sec_2", "sec_8"]:
        dg = Image.open(os.path.join(d_dir, f"{s}.png")).convert("RGBA")
        bg.alpha_composite(dg, (sx, 80))
        sx += dg.width + 3

    bg.resize((324, 324), Image.Resampling.NEAREST).save(os.path.join(OUT, "preview.png"))


def main():
    ensure_dir(OUT)
    generate_backgrounds()
    generate_members()
    generate_boss()
    generate_weapons_vfx_and_icons()
    generate_digits()
    generate_logo()
    generate_preview()
    total = 0
    total_bytes = 0
    for root, _, files in os.walk(OUT):
        for f in files:
            if f.endswith(".png"):
                p = os.path.join(root, f)
                # Convert every generated PNG to optimized 8-bit Indexed PNG
                im = Image.open(p)
                save_png(im, p)
                total += 1
                total_bytes += os.path.getsize(p)
    print(f"Generated {total} 8-bit Indexed PNG assets ({total_bytes / 1024:.1f} KB total) in {OUT}")


if __name__ == "__main__":
    main()
