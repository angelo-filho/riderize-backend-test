#!/bin/sh

set -e

npm run migrate:deploy

npm run prisma:generate

npm run start

exec "$@"