# Run one scenario of teswiz (Java, cucumber-jvm, Gradle) with JaCoCo coverage; or, with MUTANTS set, each mutant.
cp -r /overlay/. /app/; cd /app
sed -i '1i @evalTarget' "$FEATURE"                                 # the runner selects scenarios by tag
RUN="./gradlew run --no-daemon -q"
if [ -n "$MUTANTS" ]; then
  for id in $MUTANTS; do
    files=$(cd /mutants/$id && find . -type f); cp -r /mutants/$id/. /app/
    timeout 600 $RUN > /dev/null 2>&1; echo "$id $?" >> /out/mutants.txt
    git checkout -q -- $files
  done; exit 0
fi
JAVA_TOOL_OPTIONS="-javaagent:/jacoco/agent.jar=destfile=/out/jacoco.exec,includes=com.znsio.*" $RUN > /out/log.txt 2>&1
echo "exit $?" >> /out/log.txt
cp "$(find target -name 'cucumber-json-report.json' | head -1)" /out/cucumber.json 2>/dev/null
for part in main test; do                                           # one report each: both define AspectLogging
  java -jar /jacoco/cli.jar report /out/jacoco.exec --classfiles build/classes/java/$part --xml /out/jacoco-$part.xml > /dev/null 2>&1
done
rm -f /out/jacoco.exec
