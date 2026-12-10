FROM node:24-bookworm
ARG REPO=https://github.com/Talank/cucumber-js-tsflow.git
ARG SHA=7034387993150b3a8848fcfc41375b7d19180be0
RUN git clone -q $REPO /app && git -C /app checkout -q $SHA
WORKDIR /app
RUN npm ci && npm run build && npm install --no-save c8@10 \
 && ln -sfn /app/node_modules/@cucumber/cucumber cucumber-tsflow/node_modules/@cucumber/cucumber \
 && ln -sfn /app/node_modules/@cucumber/cucumber cucumber-tsflow-specs/node_modules/@cucumber/cucumber
COPY entry.sh /entry.sh
ENTRYPOINT ["sh", "/entry.sh"]
