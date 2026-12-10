# Runs one feature with the files in /overlay. Writes /out/log.txt, cucumber.json, coverage-final.json;
# with MUTANTS="m001 m002 ..." it instead runs the feature once per mutant in /mutants and writes /out/mutants.txt.
cp -r /overlay/. /app/
cd /app
CUKE="npx cucumber-js -p default $FEATURE"
if [ -n "$MUTANTS" ]; then
  for id in $MUTANTS; do
    files=$(cd /mutants/$id && find . -type f); cp -r /mutants/$id/. /app/
    npx tsc -p cucumber-tsflow > /dev/null 2>&1
    timeout 180 $CUKE > /dev/null 2>&1; echo "$id $?" >> /out/mutants.txt
    git checkout -q -- $files
  done
  exit 0
fi
npx c8 --reporter=json --report-dir=/out --include 'cucumber-tsflow/**' --include 'cucumber-tsflow-specs/src/support/**' \
  $CUKE --format json:/out/cucumber.json > /out/log.txt 2>&1
echo "exit $?" >> /out/log.txt
