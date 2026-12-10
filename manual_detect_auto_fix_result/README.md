# Manual detection, automatic fix (S1–S5)

The smells of S1–S5 were identified by hand. Each scenario was then fixed by Claude Opus 5.5 with the prompt in
`../results/scenario_fix_report.md` (one prompt per scenario, given the scenario and its step definitions); the fixes
are the ones in that report. Step definitions were generated from the smelly and from the fixed text with the
pipeline's generator (`../llm_pipeline_approach/prompts/generate_step_defs.md`, which never sees the developer's
step definitions), 3 times per text, and compared with the developer's (blinded LLM judge + test run).

Reproduce from `../llm_pipeline_approach`, with the fixes copied to `subjects/<id>/reference_fix/`:
`.venv/bin/python tool/experiment.py --data data.csv --builder final --fix reference --n 3 --out <dir> --ids S1 S2 S3 S4 S5`

## The fixes (`fixes/<id>/`)

| ID | Hand label | What the fix adds to the step | Fix rule |
|---|---|---|---|
| S1 | Hidden Action | "…with a random 5-digit number substituted into the email, agrees to the privacy policy and clicks continue"; "title message" | ok |
| S2 | Ambiguous Test | "user ID **as a string**"; "in the **first page of the paginated** list" | ok |
| S3 | Ambiguous Test | "status code 400 and **status message** 'Bad Request'" | fails: also swaps the step function's parameters |
| S4 | Hidden Assertion | "When … and receive a **204 No Content** response" (was Given) | ok |
| S5 | Unstated Assertion | "was executed **exactly once**" | ok |

## Results

| ID | Smelly: judge same (3 gens) | Fixed: judge same (3 gens) | Mutants killed, smelly | Mutants killed, fixed | Round 1 (gen 1) | Round 2 |
|---|---|---|---|---|---|---|
| S1 | 0/3 | 3/3 | not run (outside site) | not run | **supports** | neither |
| S2 | 0/3 (extra checks) | 3/3 | 26/26 ×3 | 26/26 ×3 | **supports** | **supports** |
| S3 | 0/3 | 3/3 | 45/45 +1 ×3 | 45/45 ×3 | **supports** | **supports** |
| S4 | 0/3 | 2/3 | 19, 19, 24 of 30 | 30 (+1), 30, 30 of 30 | neither (gen 1 added a 200 check) | **supports** |
| S5 | 0/3 | 3/3 | 38/38 ×3 | 38/38 ×3 | **supports** | neither |
| **Total** | **0 of 15** | **14 of 15** | | | **supports 4 of 5** | **supports 3 of 5** |

Round 1: the generator also saw the page objects and helpers written for the scenario (never its step definitions).
Round 2: the same fixes; generation re-run once with those removed. Without them, S1's generated code skips the
privacy-link check and the menu navigation, and S5's fixed generation kills 3 more mutants than the developer's
(so it is no longer the same test). "+N" = mutants killed that the developer's test does not kill.
Nothing was removed for S2–S4, so their round-2 generations are round 1's.

## Files

```
fixes/<id>/        original.feature, fixed.feature, changes.diff (step patterns changed), dev_steps.* (developer's)
results/round1/
  result.csv                       one row per scenario: fix, generation match, outcome
  tests_and_similarity.csv         per generation: tests passed, coverage, mutants, cosine
  match_rates_all_generations.csv  matches over every generation of the same text (all experiments)
  judge_prompt.txt, judge_blinded/, judge_key.json, judge_verdicts.csv
  S<id>/smelly/, S<id>/fixed/      genK.* (code), genK.prompt.md (prompt as sent), genK.json (call), genK.eval.json (numbers)
results/round2_strict_view/
  result.csv, verdicts_and_tests.csv, judge_prompt.txt
  S<id>/smelly/, S<id>/fixed_fix_only/   gen1.* and how_made.json; removed_from_generator_view.json
```
