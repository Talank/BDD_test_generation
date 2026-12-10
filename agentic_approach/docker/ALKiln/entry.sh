# Run one ALKiln scenario (cucumber-js + puppeteer) with c8 coverage of lib/; or, with MUTANTS set, each mutant.
cp -r /overlay/. /app/; cd /app
sed -i '1i @evalTarget' "$FEATURE"
EXTRA=""; [ -f lib/generated.steps.js ] && EXTRA="--require lib/generated.steps.js"
CUKE="npx cucumber-js --require lib/index.js $EXTRA --retry 0 --tags @evalTarget $FEATURE"
if [ -n "$MUTANTS" ]; then
  for id in $MUTANTS; do
    files=$(cd /mutants/$id && find . -type f); cp -r /mutants/$id/. /app/
    timeout 900 $CUKE > /dev/null 2>&1; echo "$id $?" >> /out/mutants.txt
    git checkout -q -- $files
  done; exit 0
fi
npx c8 --reporter=json --report-dir=/out --include 'lib/**' --exclude 'lib/steps.js' --exclude 'lib/generated.steps.js' \
  $CUKE --format json:/out/cucumber.json > /out/log.txt 2>&1
echo "exit $?" >> /out/log.txt
