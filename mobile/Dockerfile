FROM node:20

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 19000 19001 19002 8081

RUN npm install -g @expo/ngrok
CMD ["npx", "expo", "start", "--host", "tunnel"]