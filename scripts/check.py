"""Read-only checks for paired README Up Markdown documents. Python 3.10+."""
import argparse
import re
from collections import Counter
from pathlib import Path
from urllib.parse import unquote, urlsplit

FENCE = re.compile(r"^ {0,3}(\x60{3,}|~{3,})([^\n]*)\n(.*?)^ {0,3}\1[ \t]*$", re.M | re.S)
LINK = re.compile(r"""(!?\[[^\]\n]*\]\(\s*|(?:href|src|srcset)\s*=\s*["'])([^"'\s)<>]+)""", re.I)
ANCHOR = re.compile(r"""<a\s+(?:name|id)=["']([^"']+)["']""", re.I)
EXEC = {"bash", "sh", "shell", "ps1", "powershell", "pwsh", "cmd", "bat", "python", "js", "javascript"}


def parse(path):
    raw = path.read_text(encoding="utf-8-sig")
    scripts = [(info.strip().lower(), body.strip()) for _, info, body in FENCE.findall(raw)
               if info.strip().lower() in EXEC]
    body = re.sub(r"\x60[^\x60\n]+\x60", "", FENCE.sub("", raw))
    return body, scripts, ANCHOR.findall(body)


def check(root, pairs):
    errors = []
    def fail(doc, message):
        errors.append(f"{doc}: {message}")

    def resolve(origin, name):
        candidate = origin.parent / name
        if not candidate.resolve().is_relative_to(root):
            return None
        # GitHub checks exact case even when the local filesystem does not.
        parent = origin.parent
        for part in Path(name).parts:
            if part != ".." and (not parent.is_dir() or
                                  part not in {p.name for p in parent.iterdir()}):
                return None
            parent = parent / part
        return candidate.resolve() if candidate.exists() else None

    for pair in pairs:
        docs = []
        for name, other in (pair, pair[::-1]):
            file = resolve(root / "_", name)
            if not file or not file.is_file():
                fail(name, "document missing or wrong case")
                continue
            body, scripts, ids = parse(file)
            if re.search(r"^ {0,3}(?:\x60{3,}|~{3,})", body, re.M):
                fail(name, "unclosed fence")
            if len(ids) != len(set(ids)):
                fail(name, "duplicate explicit anchor")
            if len(re.findall(r"^#\s+|<h1\b", body, re.M | re.I)) != 1:
                fail(name, "expected one H1")
            links, images = set(), set()
            for tag, ref in LINK.findall(body):
                url = urlsplit(ref)
                if url.hostname in {"127.0.0.1", "localhost", "::1"}:
                    fail(name, f"local development link {ref}")
                if url.scheme in {"https", "http", "mailto"}:
                    continue
                if url.scheme or ref.startswith(("/", "\\")):
                    fail(name, f"non-portable path {ref}")
                    continue
                target = resolve(file, unquote(url.path)) if url.path else file
                if not target:
                    fail(name, f"missing or wrong case: {ref}")
                    continue
                if url.fragment and target.suffix.lower() == ".md":
                    target_body, _, anchors = parse(target)
                    for heading in re.findall(r"^#{1,6}\s+(.+)$", target_body, re.M):
                        anchors.append(re.sub(r"[^\w -]", "", heading.lower()).replace(" ", "-"))
                    if unquote(url.fragment) not in anchors:
                        fail(name, f"missing anchor: {ref}")
                if tag.lower().startswith(("!", "src")):
                    images.add(target)
                    if not target.is_file() or not target.stat().st_size:
                        fail(name, f"invalid asset: {ref}")
                links.add(target)
            if (root / other).resolve() not in links:
                fail(name, f"missing language switch to {other}")
            docs.append((scripts, ids, images, Counter(urlsplit(ref).fragment for _, ref in LINK.findall(body)
                                                         if "#" in ref)))
        if len(docs) == 2:
            for label, a, b in zip(("commands", "explicit anchors", "assets", "navigation fragments"), *docs):
                if a != b:
                    fail(" + ".join(pair), f"{label} differ")
    return errors


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("repo", type=Path)
    parser.add_argument("--pair", nargs=2, action="append", metavar=("PRIMARY", "TRANSLATION"))
    args = parser.parse_args()
    root = args.repo.resolve()
    pairs = args.pair or [["README.md", "README.en.md"]]
    guides = ["docs/guide.md", "docs/guide.en.md"]
    if not args.pair and any((root / x).exists() for x in guides):
        pairs.append(guides)
    problems = check(root, pairs)
    for problem in problems:
        print(problem)
    print(f"{len(pairs)} pair(s), {len(problems)} problem(s)")
    raise SystemExit(bool(problems))
