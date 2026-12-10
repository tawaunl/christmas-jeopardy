#!/usr/bin/env python3
"""Check questions.js for mistakes after you edit it.

Usage:  python3 tools/validate_bank.py
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
src = (ROOT / "questions.js").read_text(encoding="utf-8")

# Turn the JS object into JSON: drop comments, the assignment, quote keys, drop trailing commas.
body = re.sub(r"^\s*//.*$", "", src, flags=re.M)
body = body[body.index("{"): body.rindex("}") + 1]
body = re.sub(r"([{,]\s*)([A-Za-z_]\w*)\s*:", r'\1"\2":', body)
body = re.sub(r",(\s*[}\]])", r"\1", body)

try:
    bank = json.loads(body)
except json.JSONDecodeError as e:
    sys.exit(f"questions.js could not be read: {e}")

problems = []
values = bank.get("values", [])
seen = set()
total = 0
for cat in bank["categories"]:
    name = cat.get("name", "?")
    counts = {v: 0 for v in values}
    for i, c in enumerate(cat["clues"]):
        total += 1
        where = f"{name} #{i + 1}"
        for key in ("value", "clue", "answer"):
            if not c.get(key):
                problems.append(f"{where}: missing {key}")
        if c.get("value") not in counts:
            problems.append(f"{where}: value {c.get('value')} is not one of {values}")
        else:
            counts[c["value"]] += 1
        if c.get("clue") in seen:
            problems.append(f"{where}: duplicate clue")
        seen.add(c.get("clue"))
    for v, n in counts.items():
        if n == 0:
            problems.append(f"{name}: no clue at ${v}")
    print(f"  {name:28s} " + "  ".join(f"${v}:{counts[v]}" for v in values))

for i, f in enumerate(bank.get("finals", [])):
    for key in ("category", "clue", "answer"):
        if not f.get(key):
            problems.append(f"Final #{i + 1}: missing {key}")

print(f"\n{len(bank['categories'])} categories, {total} clues, {len(bank.get('finals', []))} Final Jeopardy clues")
if problems:
    print("\nProblems:")
    for p in problems:
        print("  -", p)
    sys.exit(1)
print("Bank looks good.")
