# Runs one feature with the files in /overlay. Writes /out/log.txt, cucumber.json, coverage-final.json;
# with MUTANTS="m001 m002 ..." it instead runs the feature once per mutant in /mutants and writes /out/mutants.txt.
cp -r /overlay/. /app/
cd /app
until pg_isready -q -h pg -U admin; do sleep 1; done
DATABASE_URL="postgres://admin:test@pg:5432/test?sslmode=disable" npx dbmate --no-dump-schema up > /dev/null
echo "export default { import: ['tests/support/**/*.ts', 'tests/**/*.steps.ts'], paths: ['$FEATURE'] }" > eval.cucumber.mjs
export FASTIFY_AUTOLOAD_TYPESCRIPT=1
CUKE="npx cucumber-js --config eval.cucumber.mjs --exit"
if [ -n "$MUTANTS" ]; then
  for id in $MUTANTS; do
    files=$(cd /mutants/$id && find . -type f); cp -r /mutants/$id/. /app/
    timeout 120 $CUKE > /dev/null 2>&1; echo "$id $?" >> /out/mutants.txt
    git checkout -q -- $files
  done
  exit 0
fi
npx c8 --reporter=json --report-dir=/out --include 'src/**' $CUKE --format json:/out/cucumber.json > /out/log.txt 2>&1
echo "exit $?" >> /out/log.txt
