FROM node:18-alpine

WORKDIR /app

COPY Service/order-service/package*.json ./
COPY Service/order-service/server.js ./
COPY config ./config/ 
COPY routes/orderRoute.js ./routes/
COPY controllers/orderController.js ./controllers/
COPY models ./models/
COPY middleware ./middleware
COPY .env ./
RUN npm install
RUN npm install stripe

EXPOSE 4003

CMD ["node", "server.js"]
