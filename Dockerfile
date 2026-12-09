FROM node:22-alpine 
WORKDIR /app
COPY package.json ./
COPY index.js ./
COPY public ./public
CMD ["node", "index.js"]