"""Build the step-definition generation prompt for one scenario, without its step definitions.

  python tool/build_prompt.py --repo repos/fastify-boilerplate --feature subjects/S4/original.feature \
      --hide subjects/S4/original.feature --target tests/user/generated.steps.ts --feature-dir tests/user/delete-user

Sections (prompts/generate_step_defs.md):
  PROJECT CODE     signatures (bodies removed) of the test code that is not step definitions: World,
                   hooks, page objects, helpers, constants; plus the HTTP endpoints of the app, if any
  STEP FILES       the project's other step files with every body removed, for imports and call style
  GHERKIN          the scenario
The step definitions that the steps of the --hide features run are removed completely.
"""
from __future__ import annotations

import argparse
import re
from itertools import takewhile
from pathlib import Path

import bdd

TEMPLATE = bdd.ROOT / "prompts" / "generate_step_defs.md"
MAX_FILE = 4000      # characters kept per file
BUDGET = 40000       # characters of PROJECT CODE; past it, keep the files whose names share most words with the scenario


def strip_ruby_bodies(code: str) -> str:
    """Ruby: keep class/module lines and method signatures; drop comments and method bodies."""
    out, skip_to = [], None
    for line in code.splitlines():
        indent = line[:len(line) - len(line.lstrip())]
        if skip_to is not None:
            if line.strip() == "end" and indent == skip_to:
                out.append(indent + "end")
                skip_to = None
            continue
        if line.strip().startswith("#") or not line.strip():
            continue
        out.append(line.rstrip())
        if re.match(r"\s*def\s", line) and not re.search(r"\bend\s*$", line):
            out.append(indent + "  ...")
            skip_to = indent
    return "\n".join(out)


def strip_bodies(code: str, ext: str = ".ts") -> str:
    """Declarations only: every function or method body becomes { ... }; comments go."""
    if ext == ".rb":
        return strip_ruby_bodies(code)
    clean = bdd.blank_comments(code)
    out, i = [], 0
    while (j := clean.find("{", i)) >= 0:
        before = clean[:j].rstrip()
        is_body = (re.search(r"(\)|=>|->)\s*$", before) or re.search(r"\)\s*:\s*[^;{}()=]+$", before)
                   or re.search(r"\)\s*throws\s+[\w.,\s]+$", before))
        end = bdd._close(clean, j, "{", "}")
        if is_body:
            out.append(clean[i:j] + "{ ... }")
            i = end + 1
        else:
            out.append(clean[i:j + 1])
            i = j + 1
    out.append(clean[i:])
    text = "".join(out)
    return re.sub(r"\n\s*\n+", "\n", "\n".join(l.rstrip() for l in text.splitlines())).strip()


def without(code: str, defs: list[dict]) -> str:
    for d in sorted(defs, key=lambda d: -d["start"]):
        code = code[:d["start"]] + code[d["end"]:]
    return code


def endpoints(repo: Path, test_root: Path) -> list[str]:
    out = []
    for p in bdd.code_files(repo):
        if test_root in p.parents:
            continue
        text = p.read_text(errors="ignore")
        for m in re.finditer(r"method:\s*['\"](\w+)['\"]\s*,\s*url:\s*['\"]([^'\"]+)['\"]", text):
            out.append(f"{m.group(1)} {m.group(2)}    ({p.relative_to(repo)})")
        for m in re.finditer(r"prefix:\s*['\"](/[^'\"]*)['\"]", text):
            out.append(f"route prefix {m.group(1)}    ({p.relative_to(repo)})")
    return out


def unused_imports_removed(code: str) -> str:
    """Drop import lines whose names the rest of the code never uses (TypeScript/ES and Java imports)."""
    def keep(line: str) -> bool:
        java = re.match(r"import\s+(?:static\s+)?[\w.]+\.(\w+)\s*;", line)          # import a.b.C;
        if not line.startswith("import ") or not (java or " from " in line):
            return True
        names = [java.group(1)] if java else re.findall(r"[\w$]+", re.sub(r"from\s+['\"].*", "", line.replace("import", "").replace("type", "")))
        rest = code.replace(line, "")
        return any(re.search(rf"(?<![\w$]){re.escape(n)}(?![\w$])", rest) for n in names if n not in ("as", "default"))
    return "\n".join(l for l in code.splitlines() if keep(l))


def _words(text: str) -> list[str]:
    return [w.lower() for w in re.findall(r"[A-Z]?[a-z]+|[A-Z]+(?![a-z])", text) if len(w) > 2]


def build(repo: Path, feature: str, hide: list[str], target: str, feature_dir: str) -> str:
    ext = Path(target).suffix
    lang, comment = bdd.lang(target), "#" if ext == ".rb" else "//"
    held = {(d["file"], d["start"]) for f in hide for d in bdd.bindings_for(repo, f) if d}
    step_files = {}
    for p in bdd.code_files(repo):
        defs = bdd.step_defs(p.read_text(errors="ignore"), p.suffix) if p.suffix == ext else []
        if defs:
            rel = p.relative_to(repo).as_posix()
            step_files[rel] = (p.read_text(errors="ignore"), [d for d in defs if (rel, d["start"]) in held])
    dirs = [Path(f).parent for f in step_files] + [Path(target).parent, Path(feature_dir)]
    test_root = repo / Path(*[parts[0] for parts in takewhile(lambda parts: len(set(parts)) == 1, zip(*[d.parts for d in dirs]))])
    visible_steps = {rel: strip_bodies(unused_imports_removed(without(text, gone)), ext) for rel, (text, gone) in step_files.items()}

    files = [p for p in bdd.code_files(test_root) if p.relative_to(repo).as_posix() not in step_files
             and not re.search(r"(^|/)cucumber\.(js|cjs|mjs)$", p.name)]
    stripped = {p: strip_bodies(p.read_text(errors="ignore"), p.suffix) for p in files}
    cap = MAX_FILE
    if sum(min(len(x), cap) for x in stripped.values()) > BUDGET:
        # too much code: keep the files whose declarations share most words with the scenario, with more room each
        words, cap = set(_words(feature)), 3 * MAX_FILE
        files.sort(key=lambda p: -len(words & set(_words(p.stem + " " + stripped[p]))))
    code_parts = [f"{comment} ---- {p.relative_to(repo).as_posix()} ----\n{stripped[p][:cap]}" for p in files]
    while sum(map(len, code_parts)) > BUDGET:
        code_parts.pop()
    api = endpoints(repo, test_root)
    if api:
        code_parts.append(f"{comment} ---- HTTP endpoints of the application ----\n" + "\n".join(f"{comment} {e}" for e in api))

    step_parts = []
    for rel in sorted(step_files, key=lambda rel: Path(rel).parent != Path(target).parent):
        rest = visible_steps[rel]
        if bdd.step_defs(rest, ext) or "@binding" in rest:
            step_parts.append(f"{comment} ---- {rel} ----\n{rest[:MAX_FILE]}")

    prompt = TEMPLATE.read_text().replace("{{TARGET_FILE}}", target)
    for key, value in [("FRAMEWORK", lang["framework"]), ("STDLIB", lang["stdlib"]), ("STATE_RULE", lang["state"]),
                       ("FENCE", lang["fence"]), ("CODE_FENCE", lang["code_fence"])]:
        prompt = prompt.replace("{{" + key + "}}", value)
    return (prompt.replace("{{PROJECT_CODE}}", "\n\n".join(code_parts) or f"{comment} none")
            .replace("{{STEP_FILES}}", "\n\n".join(step_parts) or f"{comment} none")
            .replace("{{GHERKIN}}", feature.strip()))


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--repo", required=True)
    ap.add_argument("--feature", required=True)
    ap.add_argument("--hide", nargs="*", default=[])
    ap.add_argument("--target", required=True)
    ap.add_argument("--feature-dir", required=True, help="folder of the project's feature file, e.g. tests/user/delete-user")
    a = ap.parse_args()
    feature = Path(a.feature).read_text()
    print(build(Path(a.repo).resolve(), feature, [Path(h).read_text() for h in a.hide] or [feature], a.target,
                a.feature_dir))


if __name__ == "__main__":
    main()
