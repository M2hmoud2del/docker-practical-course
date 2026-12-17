FROM node:26

WORKDIR /app

COPY package.json .

ARG ENV=prod

RUN if [ '$ENV' = 'dev' ]; then\
 npm install;\
 else \
 npm install --omit=dev;

COPY . .

EXPOSE 4000
