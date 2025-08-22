FROM node:16-alpine

WORKDIR /app

COPY Service/cart-service/package*.json ./
COPY Service/cart-service/server.js ./
COPY config ./config
COPY routes/cartRoute.js ./routes/
COPY controllers/cartController.js ./controllers/
COPY middleware ./middleware
COPY models ./models/
COPY .env ./
RUN npm install

EXPOSE 4004

CMD ["npm", "start"]