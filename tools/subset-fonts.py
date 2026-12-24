#!/usr/bin/env python3
"""Regenerate the self-hosted font subsets used by the homepage.

The site only ships the glyphs it actually uses. Run this after editing copy:

    python3 tools/subset-fonts.py

Requires fontTools + brotli, and the Noto CJK fonts installed at the paths
below (Debian/Ubuntu: fonts-noto-cjk). The original full fonts are NOT
committed; only the OFL license texts are.
"""
from __future__ import annotations

import html
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "fonts"

NOTO_SANS_400 = "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"
NOTO_SANS_700 = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
NOTO_SERIF_700 = "/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc"
SC_FACE_INDEX = "2"  # Noto + CJK + SC within the TTC

SOURCES = [
    "index.html",
    "404.html",
    "assets/js/main.js",
    "assets/js/i18n.js",
    "assets/js/i18n-data.js",
    "assets/css/style.css",
    "tools/og.html",
]

DISPLAY_TAGS = {"h1", "h2", "h3", "h4"}
VOID_TAGS = {
    "area", "base", "br", "col", "embed", "hr", "img", "input", "link",
    "meta", "param", "source", "track", "wbr",
}

SAFETY = (
    "0123456789"
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    "abcdefghijklmnopqrstuvwxyz"
    " .,:;!?()[]{}<>+-—–…·•/\\|&%#@*=~^_'\"`$"
    "→←↑↓↗↘「」『』（）【】《》、，。：；？！“”‘’„‚／×÷≤≥±°"
    "äöüßÄÖÜẞ"
    "ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞ"
    "àáâãäåæçèéêëìíîïðñòóôõöøùúûüýþÿ"
)


class TextCollector(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.body: list[str] = []
        self.display: list[str] = []
        self.stack: list[tuple[str, bool]] = []
        self.skip = 0

    def handle_starttag(self, tag: str, attrs) -> None:
        if tag in ("script", "style"):
            self.skip += 1
        classes = dict(attrs).get("class", "") or ""
        is_display = tag in DISPLAY_TAGS or "brand" in classes.split()
        inherited = self.stack[-1][1] if self.stack else False
        if tag not in VOID_TAGS and tag not in ("script", "style"):
            self.stack.append((tag, inherited or is_display))

    def handle_startendtag(self, tag: str, attrs) -> None:
        # Self-closing SVG/HTML elements carry no text; nothing to record.
        pass

    def handle_endtag(self, tag: str) -> None:
        if tag in ("script", "style"):
            self.skip = max(0, self.skip - 1)
        for index in range(len(self.stack) - 1, -1, -1):
            if self.stack[index][0] == tag:
                del self.stack[index:]
                break

    def handle_data(self, data: str) -> None:
        if self.skip:
            return
        self.body.append(data)
        if self.stack and self.stack[-1][1]:
            self.display.append(data)


def collect() -> tuple[set[str], set[str]]:
    body_chars: set[str] = set()
    display_chars: set[str] = set()

    for relative in SOURCES:
        path = ROOT / relative
        if not path.exists():
            continue
        text = path.read_text(encoding="utf-8")
        body_chars.update(text)

        if path.suffix == ".html":
            parser = TextCollector()
            parser.feed(text)
            body_chars.update("".join(parser.body))
            display_chars.update("".join(parser.display))

    body_chars.update(SAFETY)
    display_chars.update(SAFETY)
    return body_chars, display_chars


def write_charset(chars: set[str], target: Path) -> None:
    target.write_text("".join(sorted(chars)), encoding="utf-8")


def subset(font: str, chars: Path, output: str) -> None:
    output_path = OUT / output
    command = [
        sys.executable, "-m", "fontTools.subset", font,
        "--font-number=" + SC_FACE_INDEX,
        "--text-file=" + str(chars),
        "--flavor=woff2",
        "--layout-features=kern,liga",
        "--no-hinting",
        "--output-file=" + str(output_path),
    ]
    subprocess.run(command, check=True)
    print(f"{output}: {output_path.stat().st_size / 1024:.0f} KB")


def main() -> None:
    body_chars, display_chars = collect()
    OUT.mkdir(parents=True, exist_ok=True)

    body_file = OUT / ".chars-body.txt"
    display_file = OUT / ".chars-display.txt"
    write_charset(body_chars, body_file)
    write_charset(display_chars, display_file)

    print(f"body glyphs: {len(body_chars)} | display glyphs: {len(display_chars)}")
    subset(NOTO_SANS_400, body_file, "noto-sans-sc-400.woff2")
    subset(NOTO_SANS_700, body_file, "noto-sans-sc-700.woff2")
    subset(NOTO_SERIF_700, display_file, "noto-serif-sc-700.woff2")

    body_file.unlink()
    display_file.unlink()


if __name__ == "__main__":
    main()
