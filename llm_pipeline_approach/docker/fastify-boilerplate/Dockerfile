FROM node:24-bookworm
RUN corepack enable && apt-get update && apt-get install -y --no-install-recommends postgresql-client && rm -rf /var/lib/apt/lists/*
ARG REPO=https://github.com/Talank/fastify-boilerplate.git
ARG SHA=da45add02ecdee3c71d89b00ee082f103a4c18d2
RUN git clone -q $REPO /app && git -C /app checkout -q $SHA
WORKDIR /app
RUN CI=true pnpm install --frozen-lockfile --ignore-scripts
COPY entry.sh /entry.sh
ENTRYPOINT ["sh", "/entry.sh"]
