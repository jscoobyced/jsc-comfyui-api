FROM node:26-alpine AS builder

WORKDIR /app
COPY code/ ./

ARG APP_NAME ${APP_NAME}
ARG APP_VERSION ${APP_VERSION}

RUN apk update && apk upgrade
RUN npm install -g npm@latest
RUN npm install -g pnpm@latest-11
RUN pnpm --dir code install
RUN pnpm --dir code build

FROM node:26-alpine

WORKDIR /app
RUN mkdir -p node_modules
COPY --from=builder /app/dist /app
COPY --from=builder /app/node_modules /app/node_modules
EXPOSE 3000

CMD ["node", "/app/index.js"]