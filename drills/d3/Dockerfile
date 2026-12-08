FROM node:26-alpine3.24
RUN apk add --no-cache tini
WORKDIR /app

COPY app.js ./

USER 1000
ENV PORT=3000
EXPOSE 3000

CMD [ "node","app.js" ]