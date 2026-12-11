#!/usr/bin/env python3
"""Fail release if the HTML points to files missing from static deployment."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

dist = Path("dist")
class AssetParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.files = []
    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "script" and attributes.get("src"):
            self.files.append(attributes["src"])
        if tag == "link" and attributes.get("rel") in ("stylesheet", "icon") and attributes.get("href"):
            self.files.append(attributes["href"])

html = (dist / "index.html").read_text(encoding="utf-8")
assert "<div id=\"root\"></div>" in html, "Application mount point missing"
parser = AssetParser()
parser.feed(html)
assert any(p.startswith("/assets/") and p.endswith(".js") for p in parser.files), "No compiled JavaScript entrypoint found"
assert any(p.startswith("/assets/") and p.endswith(".css") for p in parser.files), "No compiled CSS found"
for asset in parser.files:
    parsed = urlsplit(asset)
    if parsed.scheme or parsed.netloc:
        continue
    path = dist / parsed.path.lstrip("/")
    assert path.is_file(), f"HTML references missing file: {asset}"
    print("verified", asset)
print("Static website assets and entrypoint verified for Cloudflare upload")
