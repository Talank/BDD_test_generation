#!/usr/bin/env python3
"""Print what a rater needs to label one Gherkin scenario for test smells.

Usage:
    python3 show_scenario.py [--data DIR] SID [SID ...]

DIR is an unzipped dataset folder (req2testbench_gherkin_dataset or
req2testbench_gherkin_sample_343). It holds the CSV, features/ and defs/.

For each scenario it prints:
  1. the scenario ID, title, project and feature file,
  2. the Gherkin text (Feature, description, Background, this scenario),
  3. every step with the code of the step definition that runs it.
Add --details to also see file headers (imports, class), match status and patterns.
Tool output (Sensei, Lucas et al., Alchemist) is hidden by default, so the
rater labels blind. Add --show-tools after labeling to see it.

Only the Python standard library is used.
"""

import argparse
import csv
import json
import os
import re
import sys

LINE = "=" * 78
SUBLINE = "." * 78
HEADER_MAX_LINES = 150

TOOL_COLUMNS = [
    "sensei_n_flags", "sensei_n_flagged_steps", "sensei_n_smell_types", "sensei_smells",
    "lucas_n_flags", "lucas_n_flagged_steps", "lucas_n_smell_types", "lucas_smells",
    "alchemist_n_rewrites", "alchemist_n_rewrites_plus_notes", "flagged_by_sensei_or_lucas",
]

SCENARIO_HEAD = re.compile(r"^\s*(Scenario Outline|Scenario Template|Scenario|Example)\s*:")

# The first line of the first function in a step definition file, per language.
# The file header is everything above it.
FIRST_FUNCTION = {
    "php": re.compile(r"^\s*((public|protected|private|static|final|abstract)\s+)*function\s+(?!__construct\b)\w+"),
    "java": re.compile(r"^\s*(@(Given|When|Then|And|But|Before|After)\b"
                       r"|((public|protected|private|static|final|synchronized|abstract)\s+)+[\w<>\[\],.? ]+\s+\w+\s*\()"),
    "python": re.compile(r"^(@|def |async def )"),
    "ruby": re.compile(r"^\s*(Given|When|Then|And|But|Step)\b|^\s*def\s"),
    "go": re.compile(r"^func\s"),
}

# Lines that belong to the function below them (annotations, comments).
ATTACHED_PREFIXES = ("@", "#", "//", "/*", "*")


# Finding the input files

def default_data_dir():
    """First folder with the CSV and features/: the script's folder, its parent,
    the current folder, or a dataset folder inside one of them."""
    here = os.path.dirname(os.path.abspath(__file__))
    for base in (here, os.path.dirname(here), os.getcwd()):
        for sub in ("", "req2testbench_gherkin_dataset", "req2testbench_gherkin_sample_343"):
            folder = os.path.join(base, sub)
            if find_csv(folder) and os.path.isdir(os.path.join(folder, "features")):
                return folder
    return os.getcwd()


def find_csv(folder):
    """The scenario CSV inside folder, or None."""
    for name in ("all_scenarios_5086.csv", "sample_343.csv"):
        path = os.path.join(folder, name)
        if os.path.isfile(path):
            return path
    return None


def nearby_folder(data_dir, *parts):
    """A folder next to the data folder, else in the current folder, else None."""
    for base in (os.path.dirname(os.path.abspath(data_dir)), os.getcwd()):
        path = os.path.join(base, *parts)
        if os.path.isdir(path):
            return path
    return None


def read_csv_rows(path):
    with open(path, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def read_text(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def project_name(row):
    """The short project name, as in features/<project>/S1.feature."""
    return row["feature_path"].split("/")[1]


# Section 1: header

def header_lines(row):
    out = [
        LINE,
        "SCENARIO %s: %s" % (row["scenario_id"], row["scenario_title"]),
        LINE,
        "slug:            %s (%s, %s)" % (row["slug"], row["language"], row["framework"]),
        "feature file:    %s:%s" % (row["feature_file"], row["scenario_line"]),
    ]
    return out


# Section 2: Gherkin text

def block_start(lines, head):
    """Move up from a scenario header over its tag and comment lines."""
    i = head
    while i > 0 and lines[i - 1].strip().startswith(("@", "#")):
        i -= 1
    return i


def pick_scenario(lines, heads, row):
    """The header line of our scenario. The .feature files usually hold only one."""
    if len(heads) == 1:
        return heads[0]
    line_no = int(row["scenario_line"]) - 1
    if line_no in heads:
        return line_no
    for h in heads:
        if row["scenario_title"].strip() and row["scenario_title"].strip() in lines[h]:
            return h
    return None


def gherkin_lines(feature_text, row):
    lines = feature_text.splitlines()
    heads = [i for i, line in enumerate(lines) if SCENARIO_HEAD.match(line)]
    head = pick_scenario(lines, heads, row)
    if head is None:
        return ["(scenario not found in the .feature file; full file below)"] + lines
    # Feature line, description and Background: everything above the first scenario.
    before = lines[:block_start(lines, heads[0])]
    # This scenario: from its tags to the next scenario (or the end of the file).
    later = [h for h in heads if h > head]
    end = block_start(lines, later[0]) if later else len(lines)
    scenario = lines[block_start(lines, head):end]
    return strip_blank_end(before) + [""] + strip_blank_end(scenario)


def strip_blank_end(lines):
    while lines and not lines[-1].strip():
        lines = lines[:-1]
    return lines


# Sections 3 and 4: step definitions

def is_separator(line, char):
    return len(line) >= 20 and set(line) == {char}


def parse_defs(defs_text):
    """Split a .defs file into its top part and one block of lines per step."""
    top, steps = [], []
    current = top
    for line in defs_text.splitlines():
        if is_separator(line, "="):
            current = []
            steps.append(current)
        else:
            current.append(line)
    return top, [strip_blank_end(s) for s in steps]


FUNCTION_LINE = re.compile(r"^Function: (\S+) line (\d+)")


def files_used(step_blocks):
    """{path: listed} for the step definition files, in order of first use.

    listed is False when the .defs file says the match comes from the repository.
    """
    files = {}
    for block in step_blocks:
        for i, line in enumerate(block):
            m = FUNCTION_LINE.match(line)
            if m:
                from_repo = i + 1 < len(block) and block[i + 1].startswith("Source: repository")
                files.setdefault(m.group(1), not from_repo)
    return files


GT_CACHE = {}


def load_gt(gt_dir, project):
    """{path: content} from gt_tests/<project>.jsonl. Files repeat across lines."""
    if project in GT_CACHE:
        return GT_CACHE[project]
    contents = {}
    path = os.path.join(gt_dir, project + ".jsonl") if gt_dir else ""
    if path and os.path.isfile(path):
        with open(path, encoding="utf-8") as f:
            for line in f:
                for item in json.loads(line).get("files", []):
                    if item.get("content") is not None:
                        contents.setdefault(item["path"], item["content"])
    GT_CACHE[project] = contents
    return contents


def header_end(lines, language):
    """Index of the first function, moved up over its annotations and comments."""
    pattern = FIRST_FUNCTION.get(language)
    end = len(lines)
    for i, line in enumerate(lines):
        if pattern and pattern.match(line):
            end = i
            break
    while end > 0 and (not lines[end - 1].strip()
                       or lines[end - 1].strip().startswith(ATTACHED_PREFIXES)):
        end -= 1
    return end


def go_struct_lines(lines, start):
    """Go: indexes of the struct types declared below start (the state fields)."""
    picked = []
    inside = False
    for i in range(start, len(lines)):
        if re.match(r"^type\s+\w+\s+struct\s*\{", lines[i]):
            inside = True
        if inside:
            picked.append(i)
            # A struct ends at a "}" in column 0, or on its own line ("struct{}").
            if lines[i].startswith("}") or lines[i].rstrip().endswith("}"):
                inside = False
    return picked


def license_lines(lines, end):
    """Indexes of a /* ... */ license notice at the top of the file (not shown)."""
    i = 0
    while i < end and (lines[i].strip() in ("", "<?php") or lines[i].startswith("declare(")):
        i += 1
    if i >= end or not lines[i].lstrip().startswith("/*"):
        return set()
    j = i
    while j < end and "*/" not in lines[j]:
        j += 1
    block = " ".join(lines[i:j + 1]).lower()
    if "license" not in block and "copyright" not in block and "(c)" not in block:
        return set()
    return set(range(i, j + 1))


def header_indexes(lines, language):
    """Line indexes of the file header: imports, class and fields (no license notice)."""
    end = header_end(lines, language)
    skip = license_lines(lines, end)
    picked = [i for i in range(end) if i not in skip]
    if language == "go":
        picked += go_struct_lines(lines, end)
    return picked


def numbered(lines, indexes):
    """Lines with their line numbers. A gap in the numbers is shown as '...'."""
    out = []
    for n, i in enumerate(indexes):
        if n > 0 and i != indexes[n - 1] + 1:
            out.append("    ... |")
        out.append("%7d | %s" % (i + 1, lines[i]))
    return out


def file_header_lines(path, listed, gt_files, gt_dir, project, language, full_files):
    out = [SUBLINE, "File: " + path]
    if path not in gt_files:
        if not listed:
            out.append("Header not available: this file comes from the project's repository and "
                       "is not in the dataset or in gt_tests.")
        elif not gt_dir:
            out.append("Header not available: pass --gt DIR (demo_mutation_coverage/gt_tests).")
        elif not gt_files:
            out.append("Header not available: no %s.jsonl in %s." % (project, gt_dir))
        else:
            out.append("Header not available: file not found in %s." % gt_dir)
        return out
    lines = gt_files[path].splitlines()
    if full_files:
        out.append("Whole file (%d lines):" % len(lines))
        return out + numbered(lines, list(range(len(lines))))
    indexes = header_indexes(lines, language)
    if not indexes:
        out.append("(no lines before the first function)")
        return out
    out.append("Header (imports, class, fields):")
    out += numbered(lines, indexes[:HEADER_MAX_LINES])
    if len(indexes) > HEADER_MAX_LINES:
        out.append("    ... | header cut after %d lines; use --full-files to see the whole file."
                   % HEADER_MAX_LINES)
    return out


# Plainer wording for lines of the .defs file (the .defs files themselves are not changed).
REWRITE = {
    "Status: UNIQUE MATCH": "Status: one step definition matches this step.",
    "Status: MULTIPLE MATCHES": "Status: several step definitions match this step (see the note on which one runs).",
    "Note: no pattern in the package's step definition files matches. The match below is in the "
    "upstream repository at the base commit (source: repository).":
        "Note: shared setup step. The dataset does not include its code, so it is taken from the "
        "project's repository at the same commit.",
    "Source: repository (not in the dataset's file list). The path is relative to the repository root.":
        "Source: project repository (shared setup code, not in the dataset).",
}


def step_block_lines(block, step_no, shown):
    """One step's lines from the .defs file. Code already shown is not repeated.

    shown maps (path, line) of a function to the step number that printed it.
    """
    out = [LINE]
    skipping = False
    found = False
    first_step = step_no
    for line in block:
        if is_separator(line, "-"):
            out.append(SUBLINE)
            skipping = False
            continue
        m = FUNCTION_LINE.match(line)
        if m:
            found = True
            key = (m.group(1), m.group(2))
            first_step = shown.setdefault(key, step_no)
        if line == "Code:" and first_step != step_no:
            out.append("Code: same function as Step %d above." % first_step)
            skipping = True
            continue
        if not skipping:
            out.append(REWRITE.get(line, line))
    if not found:
        out.append("No definition found for this step.")
    return out


def simple_step_lines(block, step_no, shown):
    """One step and the code of the step definition that runs it. Nothing else."""
    out = [SUBLINE, block[0]]
    path = line_no = None
    from_repo = False
    code = []
    in_code = False
    for line in block[1:]:
        if path is None:
            m = FUNCTION_LINE.match(line)
            if m:
                path, line_no = m.group(1), m.group(2)
            continue
        if is_separator(line, "-"):
            break  # only the first function: the one that runs
        if line.startswith("Source: repository"):
            from_repo = True
        if line == "Code:":
            in_code = True
            continue
        if in_code:
            code.append(line)
    if path is None:
        return out + ["No step definition found for this step."]
    first = shown.setdefault((path, line_no), step_no)
    where = "%s, line %s" % (path, line_no) + ("  (shared setup code)" if from_repo else "")
    if first != step_no:
        return out + ["Same step definition as Step %d: %s" % (first, where)]
    return out + [where] + code


def step_number(block):
    m = re.match(r"Step (\d+)", block[0]) if block else None
    return int(m.group(1)) if m else 0


def definitions_lines(row, data_dir, gt_dir, full_files, details=False):
    defs_path = os.path.join(data_dir, row["defs_path"])
    if not os.path.isfile(defs_path):
        return ["No .defs file found at " + defs_path]
    top, blocks = parse_defs(read_text(defs_path))
    if not details:
        out = [LINE, "STEPS AND THEIR STEP DEFINITIONS (Background steps first)", LINE]
        shown = {}
        for block in blocks:
            out += simple_step_lines(block, step_number(block), shown)
        return out
    out = [LINE, "STEP DEFINITION FILES (each header once)", LINE]
    out += [line for line in top if line.startswith(("step_definition_files_listed", "  "))]
    files = files_used(blocks)
    if not files:
        out.append("(no step definition matched any step)")
    project = project_name(row)
    gt_files = load_gt(gt_dir, project)
    for path, listed in files.items():
        if not listed:
            continue  # shared setup file from the repository: no header to show
        out += file_header_lines(path, listed, gt_files, gt_dir, project,
                                 row["language"], full_files)
    out += ["", LINE, "STEP DEFINITIONS PER STEP (Background steps first)"]
    expected = int(row["n_steps"] or 0) + int(row["n_background_steps"] or 0)
    if len(blocks) != expected:
        out.append("Warning: %d steps in the .defs file, %d in the CSV." % (len(blocks), expected))
    shown = {}
    for block in blocks:
        out += step_block_lines(block, step_number(block), shown)
    return out


# Tool output (hidden unless --show-tools)

def load_tool_rows(tools_dir, name):
    """{scenario_id: [rows]} from one per-step tool CSV, or {} if missing."""
    path = os.path.join(tools_dir, name) if tools_dir else ""
    rows = {}
    if path and os.path.isfile(path):
        for r in read_csv_rows(path):
            rows.setdefault(r["scenario_id"], []).append(r)
    for sid in rows:
        rows[sid].sort(key=step_index)
    return rows


def step_index(r):
    """0-based step index, Background first. -1 for a tool's placeholder step."""
    return int(r["gherkin_step_index"]) if r["gherkin_step_index"] else -1


def step_label(r):
    text = r.get("step_text") or r.get("original_text")
    if step_index(r) < 0:
        return "Placeholder step added by the tool input: " + text
    return "Step %d [%s] %s %s" % (step_index(r) + 1, r["part"], r["keyword"], text)


def sensei_lines(row, rows):
    if not row["sensei_n_flags"]:
        return ["  not run"]
    if not rows:
        return ["  no flags"]
    out = []
    for r in rows:
        out.append("  " + step_label(r))
        details = ["smell: " + r["smell"]]
        if r["sensei_hint"]:
            details.append("hint: " + r["sensei_hint"])
        if r["sensei_term"]:
            details.append("term: " + r["sensei_term"])
        out.append("      " + "; ".join(details))
    return out


def lucas_lines(row, rows):
    if not row["lucas_n_flags"]:
        return ["  not run"]
    if not rows:
        return ["  answered, no flags"]
    out = []
    for r in rows:
        out.append("  " + step_label(r))
        out.append("      smell: " + r["smell"])
        out.append("      reason: " + r["reason"])
    return out


def alchemist_lines(row, rows):
    if not row["alchemist_n_rewrites_plus_notes"]:
        return ["  no result (Alchemist gave no result for this scenario)"]
    if not rows:
        return ["  no changes or flags"]
    many_variants = len({r["variant"] for r in rows}) > 1
    out = []
    for r in rows:
        variant = " (variant %s)" % r["variant"] if many_variants else ""
        out.append("  " + step_label(r) + variant)
        out.append("      %s / %s" % (r["smell"], r["transformation"]))
        if r["fixed_text"]:
            out.append("      before: " + r["original_text"])
            out.append("      after:  " + r["fixed_text"])
        if r["flag"]:
            out.append("      flag: " + r["flag"])
    return out


def tool_lines(row, tools):
    out = [LINE, "TOOL OUTPUT (read after labeling)", LINE]
    out += tool_column_lines(row)
    if tools is None:
        out.append("Per-step tool files not found: pass --tools DIR (req2testbench_tool_flags).")
        return out
    sid = row["scenario_id"]
    out += ["", "Sensei (per flagged step):"] + sensei_lines(row, tools["sensei"].get(sid, []))
    out += ["", "Lucas et al. (per flagged step):"] + lucas_lines(row, tools["lucas"].get(sid, []))
    out += ["", "Alchemist (per change or flag):"] + alchemist_lines(row, tools["alchemist"].get(sid, []))
    return out


def tool_column_lines(row):
    """The tool columns of the CSV. Blank Lucas columns mean Lucas has no answer."""
    lucas_ran = row["lucas_n_flags"] != ""
    out = []
    for c in TOOL_COLUMNS:
        if c == "lucas_n_flags" and not lucas_ran:
            out.append("Lucas: not run")
        elif c.startswith("lucas_") and not lucas_ran:
            continue
        else:
            out.append("%-33s %s" % (c + ":", row.get(c, "")))
    return out


def load_tools(tools_dir):
    if not tools_dir or not os.path.isdir(tools_dir):
        return None
    return {
        "sensei": load_tool_rows(tools_dir, "sensei_flags.csv"),
        "lucas": load_tool_rows(tools_dir, "lucas_flags.csv"),
        "alchemist": load_tool_rows(tools_dir, "alchemist_fixes.csv"),
    }


# One scenario

def scenario_lines(row, args, tools):
    out = header_lines(row)
    out += ["", LINE, "GHERKIN (Feature, description, Background, this scenario)", LINE]
    feature_path = os.path.join(args.data, row["feature_path"])
    if os.path.isfile(feature_path):
        out += gherkin_lines(read_text(feature_path), row)
    else:
        out.append("No .feature file found at " + feature_path)
    out += [""] + definitions_lines(row, args.data, args.gt, args.full_files, args.details)
    out.append("")
    if args.show_tools:
        out += tool_lines(row, tools)
    else:
        out.append("Tool output hidden. Rerun with --show-tools after labeling.")
    return out + ["", ""]


def choose_rows(rows, args):
    """The rows to print, in the order asked. Unknown IDs give None."""
    by_id = {r["scenario_id"]: r for r in rows}
    return [(sid, by_id.get(sid)) for sid in args.sids]


def parse_args():
    p = argparse.ArgumentParser(description="Show a Gherkin scenario and its step definitions for labeling.")
    p.add_argument("sids", nargs="*", help="scenario IDs, such as S4610")
    p.add_argument("--data", help="unzipped dataset folder (holds the CSV, features/, defs/)")
    p.add_argument("--out", help="write to this file instead of the screen")
    p.add_argument("--gt", help="gt_tests folder with <project>.jsonl, for file headers "
                                "(default: demo_mutation_coverage/gt_tests next to the data folder or here)")
    p.add_argument("--details", action="store_true",
                   help="also show file headers (imports, class), match status and patterns")
    p.add_argument("--full-files", action="store_true", help="with --details: whole step definition files")
    p.add_argument("--show-tools", action="store_true", help="add the tool output at the end (after labeling)")
    p.add_argument("--tools", help="req2testbench_tool_flags folder "
                                   "(default: req2testbench_tool_flags next to the data folder or here)")
    args = p.parse_args()
    if not args.sids:
        p.error("give at least one scenario ID")
    args.data = args.data or default_data_dir()
    args.gt = args.gt or nearby_folder(args.data, "demo_mutation_coverage", "gt_tests")
    args.tools = args.tools or nearby_folder(args.data, "req2testbench_tool_flags")
    return args


def main():
    args = parse_args()
    csv_path = find_csv(args.data)
    if not csv_path:
        sys.exit("No all_scenarios_5086.csv or sample_343.csv in %s. Use --data DIR." % args.data)
    rows = read_csv_rows(csv_path)
    tools = load_tools(args.tools) if args.show_tools else None
    out = []
    for sid, row in choose_rows(rows, args):
        if row is None:
            out += [LINE, "Not found: %s is not in %s" % (sid, os.path.basename(csv_path)), LINE, ""]
            continue
        out += scenario_lines(row, args, tools)
    text = "\n".join(out) + "\n"
    if args.out:
        with open(args.out, "w", encoding="utf-8") as f:
            f.write(text)
        print("Wrote %s" % args.out)
    else:
        sys.stdout.write(text)


if __name__ == "__main__":
    main()
