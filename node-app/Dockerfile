FROM node:26

WORKDIR /app

COPY package.json .

ARG ENV=production

RUN if [ "$ENV" = "development" ]; \
    then npm install;\
    else npm install --omit=dev; \
    fi

COPY . .

EXPOSE 4000

CMD ["npm", "start"]
