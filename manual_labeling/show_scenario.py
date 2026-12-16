#!/usr/bin/env python3
"""Show a Gherkin scenario and the step definition code of each of its steps.

Usage:
    python3 show_scenario.py DATA_FOLDER SID [SID ...] [--show-tools]
Example:
    python3 show_scenario.py req2testbench_gherkin_sample_343 S4610 | less

DATA_FOLDER is the unzipped dataset folder. It holds the scenario CSV,
features/ (one .feature file per scenario) and defs/ (one .defs file per
scenario: each step with the step definitions that match it).
--show-tools adds the tool flags at the end. Use it only after labeling.
"""

import csv
import os
import sys

LINE = "=" * 78


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def load_rows(folder):
    """The scenario rows of the dataset, by scenario ID."""
    for name in ("all_scenarios_5086.csv", "sample_343.csv"):
        path = os.path.join(folder, name)
        if os.path.isfile(path):
            with open(path, newline="", encoding="utf-8") as f:
                return {row["scenario_id"]: row for row in csv.DictReader(f)}
    sys.exit("No scenario CSV found in " + folder)


def step_blocks(defs_text):
    """One list of lines per step. In a .defs file, a line of '=' starts each step."""
    blocks = []
    for line in defs_text.splitlines():
        if line.startswith("=" * 20):
            blocks.append([])
        elif blocks:
            blocks[-1].append(line)
    return blocks


def first_definition(block):
    """Where the step definition is, whether it is shared setup code, and its code.
    If several step definitions match, the first one listed is the one that runs."""
    where, shared, code, in_code = None, False, [], False
    for line in block[1:]:
        if where and line.startswith("-" * 20):
            break  # the next match starts here
        if line.startswith("Function: "):
            where = line[len("Function: "):]
        elif line.startswith("Source: repository"):
            shared = True
        elif line == "Code:":
            in_code = True
        elif in_code:
            code.append(line)
    while code and not code[-1].strip():
        code.pop()
    return where, shared, code


def show(folder, row, show_tools):
    print(LINE)
    print("SCENARIO %s: %s" % (row["scenario_id"], row["scenario_title"]))
    print("Project: %s (%s, %s)" % (row["slug"], row["language"], row["framework"]))
    print("Feature file: %s:%s" % (row["feature_file"], row["scenario_line"]))
    print(LINE)
    print(read(os.path.join(folder, row["feature_path"])).rstrip())

    print("\n" + LINE)
    print("STEPS AND THEIR STEP DEFINITIONS (Background steps first)")
    print(LINE)
    first_seen = {}
    for block in step_blocks(read(os.path.join(folder, row["defs_path"]))):
        step = block[0]
        where, shared, code = first_definition(block)
        print("\n" + step)
        if where is None:
            print("No step definition found.")
            continue
        print("Step definition: " + where + ("  (shared setup code)" if shared else ""))
        if where in first_seen:
            print("(same code as %s)" % first_seen[where])
            continue
        first_seen[where] = step.split(" [")[0]
        print("\n".join(code))

    if show_tools:
        print("\n" + LINE)
        print("TOOL FLAGS (look only after labeling)")
        print(LINE)
        print("Sensei:       " + (row["sensei_smells"] or "no flag"))
        lucas_ran = row["lucas_n_flags"] != ""
        print("Lucas et al.: " + (row["lucas_smells"] or ("no flag" if lucas_ran else "not run")))
        print("Alchemist rewrites: " + (row["alchemist_n_rewrites"] or "no result"))
    print("\n")


def main():
    args = [a for a in sys.argv[1:] if a not in ("--show-tools", "--data")]
    if len(args) < 2:
        sys.exit(__doc__)
    folder, sids = args[0], args[1:]
    rows = load_rows(folder)
    for sid in sids:
        if sid in rows:
            show(folder, rows[sid], "--show-tools" in sys.argv)
        else:
            print("Not found: " + sid + "\n")


if __name__ == "__main__":
    main()
