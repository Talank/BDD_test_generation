FROM mcr.microsoft.com/playwright:v1.27.1-focal
ARG REPO=https://github.com/Talank/playwright-cucumber-sample.git
ARG SHA=1bee12ab6962fde34e1e63c3592e76bd02df29f9
RUN git clone -q $REPO /app && git -C /app checkout -q $SHA
WORKDIR /app
RUN npm ci && npm install --no-save c8@8
COPY entry.sh /entry.sh
ENTRYPOINT ["sh", "/entry.sh"]
