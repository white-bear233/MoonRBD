"""Check the browser distribution as served from an arbitrary subdirectory."""
from hashlib import sha256
from html.parser import HTMLParser
import os
from pathlib import Path
import shutil
import sys


REPO = Path(__file__).resolve().parents[1]
MIRRORS = ("LICENSE", "NOTICE", "THIRD_PARTY_NOTICES.md")
TEXT = "THIRD_PARTY_NOTICES.txt"
THREE = "vendor/THREE-LICENSE.txt"


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.hrefs = set()

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self.hrefs.add(dict(attrs).get("href"))


def read(path):
    # Normalize CRLF for Windows checkouts without changing the license text.
    return path.read_text(encoding="utf-8")


def require(condition, message):
    if not condition:
        raise ValueError(message)


def verify(folder):
    root = os.getenv("MOON_TOOLCHAIN_ROOT") or Path(shutil.which("moonc")).resolve().parents[1]
    sdk = read(Path(root) / "lib/core/NOTICE").strip()
    require("Copyright 2009 The Go Authors." in sdk, "Unexpected MoonBit SDK notice")
    links = Links()
    links.feed(read(folder / "index.html"))
    module = read(folder / "moonrbd_core.mjs")
    header, end, body = module.partition("*/")
    require(header.startswith("/*!") and end and body.strip(), "Missing leading JS notice")
    require(module.startswith(read(REPO / "demo/moonrbd_core.header.txt")),
            "JS header differs from the shipped header")

    files = {}
    for name in (*MIRRORS, TEXT, THREE):
        path = folder / name
        files[name] = read(path)
        require("./" + name in links.hrefs, f"Missing same-directory link to {name}")
        require("./" + name in header, f"Missing JS reference to {name}")
        if name in MIRRORS:
            require(files[name] == read(REPO / name), f"Stale mirror: {path}")

    for name, text in [*files.items(), ("JS header", header), ("index.html", read(folder / "index.html"))]:
        require("../" not in text, f"{name} references a parent directory")
    for name in ("NOTICE", "THIRD_PARTY_NOTICES.md", TEXT):
        require(sdk in files[name], f"{name} is missing the complete installed core NOTICE")
        for source, year in [("atofeisel.go", 2020), ("pow10tab.go", 2025)]:
            require(f"src/internal/strconv/{source}" in files[name] and
                    f"Copyright {year} The Go Authors. All rights reserved." in files[name],
                    f"Missing {source} attribution in {name}")

    # Fingerprints of the unmodified license texts, ignoring outer whitespace.
    for name, expected in {
        "LICENSE": "283ea6cc2997a1a70da0049e09adf9317bb60ca1b51279b65196b83a69e1996b",
        THREE: "a5f1656300012723d7c13c8afdd31dff44d275705b6e66f7d38e8cd95cb66911",
    }.items():
        require(sha256(files[name].strip().encode()).hexdigest() == expected,
                f"Review changed license text: {name}")
    for name in ("NOTICE", THREE):
        require(files[name] in files[TEXT], f"Missing {name} from {TEXT}")
    for name in (TEXT, "LICENSE"):
        require(files[name] in header, f"Missing {name} from JS header")
    print(f"{folder}: verified license links, SDK NOTICE, Go attributions and full embedded licenses")


if __name__ == "__main__":
    verify(Path(sys.argv[1]))
