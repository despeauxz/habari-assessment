FROM node:20-alpine as builder
WORKDIR /app 
COPY package.json . 
RUN npm install --legacy-peer-deps
COPY . . 
RUN NODE_OPTIONS="--max-old-space-size=4096" npm run build

FROM nginx 
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]



