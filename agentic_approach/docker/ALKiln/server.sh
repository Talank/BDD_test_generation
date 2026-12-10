#!/bin/sh
# Start the local docassemble server once and install the ALKiln test package on it (writes project.env).
cd "$(dirname "$0")"
touch project.env
docker compose -p alkiln-da -f server.yml up -d --wait || exit 1
[ -s project.env ] && exit 0
docker compose -p alkiln-provision -f compose.yml run --rm -v "$PWD:/state" --entrypoint sh runner /provision.sh
