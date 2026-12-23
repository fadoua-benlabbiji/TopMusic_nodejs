FROM node:24-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY shared ./shared
COPY controllers/providerController.js ./controllers/
COPY services ./services
COPY provider_deezer ./provider_deezer
USER node
EXPOSE 3002
CMD ["node", "provider_deezer/index.js"]