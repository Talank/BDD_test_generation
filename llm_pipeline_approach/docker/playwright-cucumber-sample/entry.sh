# Runs one feature file with the step definitions in /overlay; writes /out/{cucumber.json,log.txt,coverage-final.json}.
cp -r /overlay/. /app/
cd /app
mkdir -p test-results/reports
xvfb-run -a npx c8 --reporter=json --report-dir=/out --include 'src/**' --exclude 'src/**/steps/**' \
  npx cucumber-js --require-module ts-node/register --require 'src/**/steps/*.ts' --require src/support/config/hooks.ts \
  --publish-quiet --format json:/out/cucumber.json "$FEATURE" > /out/log.txt 2>&1
echo "exit $?" >> /out/log.txt
