FROM node:18-alpine

WORKDIR /app

COPY Service/auth-service/package*.json ./
COPY Service/auth-service/server.js ./
COPY config ./config/ 
COPY routes/userRoute.js ./routes/
COPY controllers/userController.js ./controllers/
COPY models/userModel.js ./models/
COPY middleware ./middleware
COPY .env ./

RUN npm install
RUN npm install validator

EXPOSE 4001

CMD ["node", "server.js"]
