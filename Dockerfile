# syntax = docker/dockerfile:1.2.1

ARG BUN_VERSION=oven/bun:1.4.5-alpine

FROM $BUN_VERSION AS dependency-base

WORKDIR /app

# copy the app, note .dockerignore
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

FROM dependency-base AS production-base

COPY . .
RUN NITRO_PRESET=bun bun --bun run build

FROM $BUN_VERSION AS production

COPY --from=production-base /app/.output /app/.output

# Service hostname
ENV NUXT_HOST=0.0.0.0

# Run in production mode
ENV NODE_ENV=production

EXPOSE 3000

# start the app
CMD [ "bun", "/app/.output/server/index.mjs" ]
