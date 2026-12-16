FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
COPY server.js index.html ./
RUN mkdir -p data
EXPOSE 3000
USER node
CMD ["node","server.js"]
