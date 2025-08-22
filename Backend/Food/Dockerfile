FROM node:18-alpine

WORKDIR /app

COPY Service/Food/package*.json ./
COPY Service/Food/server.js ./
COPY config ./config/ 
COPY routes/foodRoute.js ./routes/
COPY controllers/foodController.js ./controllers/
COPY models/foodModel.js ./models/
COPY middleware ./middleware
COPY .env ./

RUN npm install

EXPOSE 4002

CMD ["node", "server.js"]
