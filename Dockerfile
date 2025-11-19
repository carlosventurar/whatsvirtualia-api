FROM node:24-alpine AS builder

RUN apk update && \
    apk add --no-cache git ffmpeg wget curl bash openssl

LABEL version="1.0.0" description="REST API for WhatsApp communication - WhatsVirtualia"
LABEL maintainer="WhatsVirtualia" git="https://github.com/WhatsVirtualia"
LABEL contact="contacto@whatsvirtualia.com"

WORKDIR /whatsvirtualia

COPY ./package*.json ./
COPY ./tsconfig.json ./
COPY ./tsup.config.ts ./

RUN npm ci --silent

COPY ./src ./src
COPY ./public ./public
COPY ./prisma ./prisma
COPY ./manager ./manager
COPY ./.env.example ./.env
COPY ./runWithProvider.js ./

COPY ./Docker ./Docker

RUN chmod +x ./Docker/scripts/* && dos2unix ./Docker/scripts/*

RUN ./Docker/scripts/generate_database.sh

RUN npm run build

FROM node:24-alpine AS final

RUN apk update && \
    apk add tzdata ffmpeg bash openssl

ENV TZ=America/Sao_Paulo
ENV DOCKER_ENV=true

WORKDIR /whatsvirtualia

COPY --from=builder /whatsvirtualia/package.json ./package.json
COPY --from=builder /whatsvirtualia/package-lock.json ./package-lock.json

COPY --from=builder /whatsvirtualia/node_modules ./node_modules
COPY --from=builder /whatsvirtualia/dist ./dist
COPY --from=builder /whatsvirtualia/prisma ./prisma
COPY --from=builder /whatsvirtualia/manager ./manager
COPY --from=builder /whatsvirtualia/public ./public
COPY --from=builder /whatsvirtualia/.env ./.env
COPY --from=builder /whatsvirtualia/Docker ./Docker
COPY --from=builder /whatsvirtualia/runWithProvider.js ./runWithProvider.js
COPY --from=builder /whatsvirtualia/tsup.config.ts ./tsup.config.ts

ENV DOCKER_ENV=true

EXPOSE 8080

ENTRYPOINT ["/bin/bash", "-c", ". ./Docker/scripts/deploy_database.sh && npm run start:prod" ]
