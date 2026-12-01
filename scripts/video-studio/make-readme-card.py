#!/usr/bin/env python3
"""Generate a clickable 1080p README video preview card with a studio Play overlay."""

from __future__ import annotations

import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
VIDEO_DIR = ROOT / "docs" / "public" / "video"
TIMELINE_PATH = ROOT / "cache" / "video-build" / "timeline.json"
POSTER = VIDEO_DIR / "azure-ai-playbooks-csa-forum-intro-poster.png"
OUT_CARD = VIDEO_DIR / "readme-video-card.png"


def format_mm_ss(seconds: float) -> str:
    total = max(1, int(round(seconds)))
    return f"{total // 60}:{total % 60:02d}"


def load_font(size: int, bold: bool = True) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    ]
    for c in candidates:
        if Path(c).exists():
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()


def main() -> None:
    dur_label = "2:42"
    chapter_count = 8
    if TIMELINE_PATH.exists():
        tl = json.loads(TIMELINE_PATH.read_text(encoding="utf-8"))
        dur_label = format_mm_ss(float(tl.get("totalDuration", 162.0)))
        chapter_count = len(tl.get("scenes", [])) or 8

    base = Image.open(POSTER).convert("RGBA")
    w, h = base.size

    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    # Place pill cleanly in the open lower canvas band (below KPI strip, zero text overlap)
    pill_w, pill_h = 800, 102
    px0 = (w - pill_w) // 2
    py0 = 882
    px1 = px0 + pill_w
    py1 = py0 + pill_h

    # Outer cyan glow halo
    for pad, alpha in [(14, 28), (8, 48), (3, 85)]:
        draw.rounded_rectangle(
            [px0 - pad, py0 - pad, px1 + pad, py1 + pad],
            radius=58 + pad,
            fill=(0, 140, 228, alpha),
        )

    # Deep glass pill
    draw.rounded_rectangle(
        [px0, py0, px1, py1],
        radius=54,
        fill=(6, 17, 34, 236),
        outline=(56, 189, 248, 235),
        width=3,
    )

    # Play circle
    cx = px0 + 58
    cy = py0 + pill_h // 2
    r = 34
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(0, 120, 212, 255))
    tri = [(cx - 10, cy - 16), (cx - 10, cy + 16), (cx + 17, cy)]
    draw.polygon(tri, fill=(255, 255, 255, 255))

    # Text inside pill
    f_main = load_font(30, bold=True)
    f_sub = load_font(19, bold=False)
    draw.text((cx + 54, py0 + 20), f"Watch Executive & Field Intro Film ({dur_label})", font=f_main, fill=(255, 255, 255, 255))
    draw.text(
        (cx + 54, py0 + 60),
        f"1080p HD  ·  Studio Voiceover + Soundtrack  ·  {chapter_count} Chapters & Captions",
        font=f_sub,
        fill=(125, 211, 252, 255),
    )

    out = Image.alpha_composite(base, overlay).convert("RGB")
    out.save(OUT_CARD, format="PNG", optimize=True)
    print(f"✅ README video card saved: {OUT_CARD} ({dur_label}, {chapter_count} chapters)")


if __name__ == "__main__":
    main()
