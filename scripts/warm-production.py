"""Warm the production edge serving this runner. No credentials or cache purges."""
import json
import os
import time
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

ORIGIN = "https://inspiral.dev"
PAGES = Path(__file__).resolve().parents[1] / "src/pages"


class CriticalAssets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.paths = set()
        self.videos = 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "link" and a.get("rel") in ("stylesheet", "icon", "preload", "modulepreload"):
            keys = ("href", "imagesrcset")
        elif tag == "script":
            keys = ("src",)
        elif tag in ("img", "source") and a.get("loading") != "lazy":
            keys = ("srcset", "src")
        elif tag == "video":
            # The desktop video grid loads the first three posters.
            self.videos += 1
            keys = ("poster", "data-small", "data-poster") if self.videos <= 3 else ()
        else:
            return
        for key in keys:
            value = a.get(key) or ""
            if not value.startswith("/"):
                continue
            for candidate in value.split(","):
                if not candidate.strip():
                    continue
                path = candidate.split()[0]
                if path.startswith("/") and not path.startswith("//") and urlsplit(path).path.endswith(
                    (".webp", ".png", ".jpg", ".svg", ".woff2", ".css", ".js", ".mjs")
                ):
                    self.paths.add(path)


def fetch(path):
    req = Request(ORIGIN + path, headers={"User-Agent": "Inspiral-Cache-Warmer/1.0"})
    for attempt in range(3):
        try:
            with urlopen(req, timeout=15) as res:
                if res.status != 200 or res.url != req.full_url:
                    raise ValueError(f"Unexpected response for {path}: {res.status} {res.url}")
                data = res.read()
                if not data or (res.headers.get_content_type() == "text/html") != path.endswith("/"):
                    raise ValueError(f"Unexpected content for {path}")
                edge = res.headers.get("x-vercel-id", "unknown").split(":")[0]
                cache = res.headers.get("x-vercel-cache", "unknown")
                print(edge, cache, path, len(data), flush=True)
                return data, (edge, cache)
        except (URLError, TimeoutError, ConnectionError):
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)


def main():
    routes = set()
    for page in PAGES.rglob("*.astro"):
        name = page.relative_to(PAGES).with_suffix("").as_posix()
        if "[" in name:
            raise ValueError(f"Expand dynamic route before warming {name}")
        routes.add("/" if name == "index" else "/" + name.removesuffix("/index") + "/")
    if not routes:
        raise RuntimeError("No pages discovered")
    assets = {"/fonts/dm-sans-latin.woff2", "/fonts/newsreader-latin-600.woff2"}
    # ContentStudio's viewer requests the next scene at desktop widths.
    if "/contentstudio/" in routes:
        assets.add("/contentstudio-media/v5/3-1600.webp")
    counts = Counter()
    with ThreadPoolExecutor(max_workers=4) as pool:
        for data, status in pool.map(fetch, sorted(routes)):
            counts[status] += 1
            parser = CriticalAssets()
            parser.feed(data.decode())
            assets.update(parser.paths)
        for _, status in pool.map(fetch, sorted(assets)):
            counts[status] += 1
    if os.getenv("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a") as out:
            print("paths=" + json.dumps(sorted(routes) + sorted(assets)), file=out)
    summary = f"Fetched {len(routes)} pages and {len(assets)} assets. " + ", ".join(
        f"{edge} {state} {count}" for (edge, state), count in counts.items()
    )
    print(summary)
    if os.getenv("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as out:
            print(summary, file=out)


if __name__ == "__main__":
    main()
