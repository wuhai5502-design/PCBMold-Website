"""Run from the repository root. Preview changes since a commit, or add --submit."""
import argparse
import json
from pathlib import Path
import re
import subprocess
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET


HOST = "www.pcbmold.com"
BASE = "https://" + HOST + "/"
KEY_FILE = Path("4c560e29ae5c4ad7aa8e99a424afe736.txt")
ENDPOINT = "https://api.indexnow.org/indexnow"


def sitemap(xml):
    result = {}
    for loc in ET.fromstring(xml).findall("{*}url/{*}loc"):
        url = loc.text.strip()
        if not url.startswith(BASE):
            raise ValueError("Unexpected sitemap host")
        path = url[len(BASE):] or "index.html"
        if not re.fullmatch(r"(?:[\w-]+/)*[\w-]+\.html", path):
            raise ValueError("Expected a public HTML page in sitemap")
        result[path] = url
    if not result:
        raise ValueError("Empty sitemap")
    return result


def changes(before):
    if not re.fullmatch("[0-9a-f]{7,40}", before):
        raise ValueError("Expected a commit SHA")
    old = sitemap(subprocess.check_output(["git", "show", before + ":sitemap.xml"]))
    new = sitemap(Path("sitemap.xml").read_bytes())
    files = subprocess.check_output(
        ["git", "diff", "--name-only", "--no-renames", before, "HEAD", "--", "*.html"],
        text=True,
    ).splitlines()
    # Include former canonical URLs on removal or rename. Exclude utility pages.
    urls = set(old.values()) ^ set(new.values())
    urls.update(new[f] for f in files if f in new)
    return sorted(urls), new


def wait_for_pages(url, expected):
    # Pages builds independently of this workflow. Check for the published version.
    for attempt in range(25):
        try:
            request = Request(url + "?indexnow_check=" + str(time.time_ns()))
            with urlopen(request, timeout=10) as response:
                if response.status == 200 and response.read() == expected:
                    return
        except HTTPError as exc:
            if exc.code != 404 and exc.code < 500:
                raise
        except (URLError, TimeoutError):
            pass
        if attempt < 24:
            time.sleep(12)
    raise RuntimeError("Published version not confirmed. No notification sent.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("before")
    parser.add_argument("--submit", action="store_true")
    args = parser.parse_args()
    key = KEY_FILE.read_text(encoding="utf-8")
    if key != KEY_FILE.stem or not re.fullmatch("[a-zA-Z0-9-]{8,128}", key):
        raise ValueError("Invalid IndexNow file")
    urls, current = changes(args.before)
    print(f"{len(urls)} changed public URLs", flush=True)
    if not urls or not args.submit:
        print(*urls, sep="\n")
        return

    wait_for_pages(BASE + KEY_FILE.name, KEY_FILE.read_bytes())
    # Check one changed page from this deployment, or the sitemap for removals.
    sample = next((p for p, u in current.items() if u in urls), "sitemap.xml")
    wait_for_pages(BASE if sample == "index.html" else BASE + sample, Path(sample).read_bytes())
    payload = {"host": HOST, "key": key, "keyLocation": BASE + KEY_FILE.name, "urlList": urls}
    request = Request(ENDPOINT, data=json.dumps(payload).encode("utf-8"),
                      headers={"Content-Type": "application/json; charset=utf-8"})
    with urlopen(request, timeout=30) as response:
        print(f"IndexNow HTTP {response.status}")
        if response.status == 202:
            print("Received. Key validation pending.")
        elif response.status != 200:
            raise RuntimeError("Unexpected IndexNow response")


if __name__ == "__main__":
    main()
