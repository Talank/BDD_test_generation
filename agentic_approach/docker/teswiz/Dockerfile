FROM gradle:8.14.2-jdk17
ARG REPO=https://github.com/znsio/teswiz.git
ARG SHA=5e92b3a8b8b30d48fb2d1f45640c31a9a596b996
RUN git clone -q $REPO /app && git -C /app checkout -q $SHA
WORKDIR /app
RUN chmod +x gradlew && ./gradlew compileTestJava --no-daemon -q
RUN mkdir /jacoco && cd /jacoco \
 && curl -sLo agent.jar https://repo1.maven.org/maven2/org/jacoco/org.jacoco.agent/0.8.12/org.jacoco.agent-0.8.12-runtime.jar \
 && curl -sLo cli.jar https://repo1.maven.org/maven2/org/jacoco/org.jacoco.cli/0.8.12/org.jacoco.cli-0.8.12-nodeps.jar
COPY entry.sh /entry.sh
ENTRYPOINT ["sh", "/entry.sh"]
