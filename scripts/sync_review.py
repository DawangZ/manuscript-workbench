"""Refresh the bundled tree and public preview from the 20 unit definitions."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
STRUCTURE = ROOT / "skills/manuscript-structure"
TEMPLATE = STRUCTURE / "assets/manuscript_roles_review_offline.html"
PREVIEW = ROOT / "docs/index.html"


def embedded(html, name):
    start = '<script type="application/json" id="' + name + '">'
    if html.count(start) != 1:
        raise ValueError(f"Expected one {name} block")
    return html.split(start, 1)[1].split("</script>", 1)[0]


def render():
    html = TEMPLATE.read_text(encoding="utf-8")
    if json.loads(embedded(html, "review-data")) != {}:
        raise ValueError("Use a blank template. Never publish project answers.")
    old = embedded(html, "advanced-data")
    chapters = json.loads(old)
    roles = json.loads((STRUCTURE / "references/roles.json").read_text(encoding="utf-8"))
    fields = ("id", "name", "role", "entry", "exit", "organization", "questions")
    ids = [unit[0] for chapter in chapters for unit in chapter["units"]]
    if ids != [r["id"] for r in roles] or len(set(ids)) != 20:
        raise ValueError("Review the chapter layout and unit IDs before rebuilding")
    if sum(len(r["questions"]) for r in roles) != 57:
        raise ValueError("The baseline requires 57 questions")
    for r in roles:
        questions = r["questions"]
        if not isinstance(questions, list) or not questions or len(set(questions)) != len(questions):
            raise ValueError(f"Check questions for {r['id']}")
        for text in [*(r[k] for k in fields[:-1]), *questions]:
            if not isinstance(text, str) or not text.strip():
                raise ValueError(f"Missing content for {r['id']}")
    rows = iter([[r[k] for k in fields] for r in roles])
    for chapter in chapters:
        chapter["units"] = [next(rows) for _ in chapter["units"]]
    new = json.dumps(chapters, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")
    return html.replace(old, new, 1)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Report drift without writing files")
    args = parser.parse_args()
    expected = render()
    for path in (TEMPLATE, PREVIEW):
        if path.is_file() and path.read_text(encoding="utf-8") == expected:
            continue
        if args.check:
            raise SystemExit(f"Out of sync: {path.relative_to(ROOT)}")
        path.write_bytes(expected.encode("utf-8"))
    print("OK: 20 units, 57 questions, blank template and matching preview")


if __name__ == "__main__":
    main()
