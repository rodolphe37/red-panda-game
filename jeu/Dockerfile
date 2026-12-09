# Construit le jeu (PWA) puis le sert avec son petit serveur (rappel du jour, sauvegarde en ligne), sur la même origine.
# Même principe que Gemmora Blast.
FROM node:22-alpine AS game
WORKDIR /game
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
ENV NODE_ENV=production DATA_DIR=/data STATIC_DIR=/srv/game PORT=8788
WORKDIR /srv/server
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev
COPY server/src ./src
COPY --from=game /game/dist /srv/game
RUN mkdir -p /data && chown node:node /data
USER node
VOLUME /data
EXPOSE 8788
CMD ["node", "src/index.mjs"]
