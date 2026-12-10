#!/bin/sh
# Approach 2: for each subject in data.csv, an independent Claude Code agent gets one goal (agent_prompt.txt):
# fix the scenario's smells and produce step definitions with the generator tool.
# This script is the supervisor. It builds a sandbox folder per subject that holds only the scenario, the step
# definitions it runs and the smell catalog. The agent can read and write only inside it, and can run only
# ./check and ./generate. Afterwards the supervisor checks the fix and scores the generations.
# Usage: ./run.sh [S1 S4 ...]      N=1 generation per condition: each prompt is sent once.
cd "$(dirname "$0")"
ROOT=$PWD DATA=data.csv
IDS=${*:-$(tail -n +2 $DATA | cut -d, -f1)}
.venv/bin/python tool/subject.py --data $DATA --ids $IDS
for id in $IDS; do
  box=$PWD/outputs/$id
  ext=$(.venv/bin/python -c "import json; print(json.load(open('subjects/$id/subject.json'))['ext'])")
  rm -rf $box && mkdir -p $box
  cp subjects/$id/original.feature $box/scenario.feature
  cp subjects/$id/dev_steps$ext $box/step_definitions$ext
  cp prompts/smell_catalog.csv check generate $box/
  sed -e "s#{{N}}#${N:-1}#g" -e "s#{{EXT}}#$ext#g" agent_prompt.txt > $box/agent_prompt.txt
  (cd $box && env -u ANTHROPIC_API_KEY ROOT=$ROOT ID=$id BOX=$box EXT=$ext \
    CLAUDE_CODE_DISABLE_CLAUDE_MDS=1 CLAUDE_CODE_DISABLE_AUTO_MEMORY=1 BASH_DEFAULT_TIMEOUT_MS=1800000 \
    claude -p "$(cat agent_prompt.txt)" --model claude-opus-5-5 --effort high --no-session-persistence \
      --restricted --strict-mcp-config --setting-sources "" --permission-mode dontAsk \
      --tools "Read,Write,Edit,Glob,Grep,Bash" \
      --allowedTools "Read" "Write" "Edit" "Glob" "Grep" "Bash(./check)" "Bash(./generate:*)" \
      --output-format stream-json --verbose > agent_transcript.jsonl 2>&1) || echo "$id: agent failed"
  .venv/bin/python tool/fix.py --subject $id --out $box --check > /dev/null || echo "$id: fix check failed"
  .venv/bin/python tool/score.py --subject $id --dir $box > /dev/null || echo "$id: scoring failed"
  .venv/bin/python -c "import json;p='$box/summary.json';d=json.load(open(p));d['identified_smells']=sorted({x['smell'] for x in json.load(open('$box/smells.json'))});open(p,'w').write(json.dumps(d,indent=2))" || echo "$id: no summary"
done
.venv/bin/python tool/report.py --outputs outputs --csv outputs/result.csv
