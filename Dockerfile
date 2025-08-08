FROM node:22.17.0-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY docker-entrypoint.sh /usr/local/bin/
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

COPY . .

EXPOSE 3000

RUN npm run build

ENTRYPOINT [ "/usr/local/bin/docker-entrypoint.sh" ]