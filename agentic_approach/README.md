# Agentic approach

The same task as `../llm_pipeline_approach`, given to one Claude Code agent (Claude Opus 5.5) in a single prompt
(`agent_prompt.txt`): find the scenario's smells, fix them, and produce step definitions from the smelly and the fixed text.

`run.sh` is the supervisor. For each scenario it builds a sandbox folder holding only the scenario, the developer's
step definitions and the smell catalog. The agent can read and write only there and can run only two tools:

| Tool | What it does |
|---|---|
| `./check` | checks `fixed.feature` + `changes.diff` against the fix rule (`tool/fix.py --check`) |
| `./generate original K` / `./generate fixed K` | the pipeline's generator (`tool/generate.py`, `prompts/generate_step_defs.md`); it never sees the developer's step definitions |

Afterwards the supervisor re-checks the fix and scores the generations (`tool/score.py`), as in the pipeline.
Fix rule, match rule and judge: as in `../llm_pipeline_approach/README.md`.

## Run

```
python3.10 -m venv .venv && .venv/bin/pip install -r requirements.txt
./run.sh            # all rows of data.csv; or ./run.sh S4 S5     (new runs go to outputs/)
```
Needs the `claude` CLI logged in, git, node, and Docker for the projects in `docker/`.

## Results (11 scenarios)

In `results/round1/result.csv` the smelly generation is the one shared by all approaches (same prompt text,
`../llm_pipeline_approach/results/round1/S<id>/smelly/`). The agent's own smelly generations are in `results/round1/S<id>/smelly/`.

| ID | Hand label | Smells the agent found | Steps changed | Round 1 smelly / fixed (all generations) | Round 1 | Round 2 |
|---|---|---|---|---|---|---|
| S1 | Hidden Action | Hidden Action; Misplaced Action | 2 | 0/12 / 0/3 | neither | neither |
| S2 | Ambiguous Test | none | 0 | 0/12 / – | not fixed | not fixed |
| S3 | Ambiguous Test | none | 0 | 0/12 / – | not fixed | not fixed |
| S4 | Hidden Assertion; Misplaced Verification | Hidden Assertion; Misplaced Action | 1 ("successfully", not "204") | 0/12 / 0/3 | neither | neither |
| S5 | Unstated Assertion | Unstated Assertion | 2 | 0/12 / 9/9 | **supports** | neither |
| S6 | Misplaced Action | Misplaced Action | 1 | 0/9 / 0/6 | neither | neither |
| S7 | Unverified Action; Misplaced Action | Misplaced Action; Unverified Action | 3 | 0/9 / 0/6 | neither | neither |
| S8 | Unverified Action; Misplaced Action; Misplaced Verification | Misplaced Action; Misplaced Verification | 3 | 0/9 / 0/6 | neither | neither |
| S9 | Misplaced Action | Misplaced Action | 1 | 9/9 / 6/6 | both match | neither |
| S10 | Misplaced Action | Misplaced Action | 1 | 9/9 / 6/6 | both match | neither |
| S11 | Ambiguous Test; Misplaced Action | none | 0 | 9/9 / – | not fixed | not fixed |
| **Total** | | labelled smell found: 8/11 | | | **supports 1, contradicts 0** | **supports 0, contradicts 0** |

Round 1: the generator also saw the page objects and helpers written for the scenario. Round 2: the same fixes,
generation re-run with those removed. The Round 1 and Round 2 columns use the first generation.

## Files

```
run.sh, data.csv, agent_prompt.txt, check, generate, requirements.txt
prompts/            generate_step_defs.md (the generator tool's prompt), smell_catalog.csv
tool/, docker/, subjects/   as in ../llm_pipeline_approach
results/round1/
  result.csv, result_similarity_scores.csv, match_rates_all_generations.csv
  judge_prompt.txt, judge_blinded/, judge_key.json, judge_verdicts.csv
  S<id>/  agent_prompt.txt (as sent), agent_transcript.jsonl (every tool call), smells.json, fixed.feature,
          changes.diff, fix_check.json, smelly/ and fixed/ genK.* (code, prompt, call, numbers), summary.json
results/round2_strict_view/
  result.csv, verdicts_and_tests.csv, judge_prompt.txt
  S<id>/smelly/, S<id>/fixed_agent/   gen1.* and how_made.json
```
Raw Docker logs and mutant lists are not included. Local paths and the user name are shortened in the copies.
