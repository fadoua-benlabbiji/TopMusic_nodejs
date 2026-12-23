FROM node:24-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY shared ./shared
COPY controllers/providerController.js ./controllers/
COPY services ./services
COPY provider_apple ./provider_apple
USER node
EXPOSE 3001
CMD ["node", "provider_apple/index.js"]