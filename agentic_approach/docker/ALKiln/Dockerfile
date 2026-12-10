FROM node:20-bookworm
RUN apt-get update && apt-get install -y -q chromium fonts-liberation python3-pip curl git && rm -rf /var/lib/apt/lists/* \
 && pip3 install -q --break-system-packages "docassemblecli==0.0.17"
ARG REPO=https://github.com/SuffolkLITLab/ALKiln.git
ARG SHA=5b91c19a64cacb9221431b46e3b8abcf2ae822e9
RUN git clone -q $REPO /app && git -C /app checkout -q $SHA
WORKDIR /app
ENV PUPPETEER_SKIP_DOWNLOAD=true PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium
RUN npm ci -q && npm install -q --no-save c8@10
COPY entry.sh provision.sh /
ENTRYPOINT ["sh", "/entry.sh"]
