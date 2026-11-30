FROM node:8-slim AS builder

COPY . /app
WORKDIR /app
RUN npm install && npm run build

FROM nginx:1-alpine

COPY --from=builder /dist /usr/share/nginx/html/

EXPOSE 80