#!/bin/sh
# LLM pipeline: identify -> fix -> generate (smelly and fixed) -> score, one prompt per phase, for every subject in data.csv.
# Usage: ./run.sh [S1 S4 ...]      N=1 generation per condition (each prompt is sent once). New runs go to outputs/.
cd "$(dirname "$0")"
DATA=data.csv
IDS=${*:-$(tail -n +2 $DATA | cut -d, -f1)}
.venv/bin/python tool/subject.py --data $DATA --ids $IDS
for id in $IDS; do
  .venv/bin/python tool/pipeline.py --subject $id --out outputs/$id --n ${N:-1} > /dev/null || echo "$id failed"
done
.venv/bin/python tool/report.py --outputs outputs --csv outputs/result.csv
