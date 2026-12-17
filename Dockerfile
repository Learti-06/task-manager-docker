# Stage 1: Install production dependencies for the Express API
FROM node:22-alpine AS api-deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

# Stage 2: Node.js API image
FROM node:22-alpine AS api
ENV NODE_ENV=production
WORKDIR /app
COPY --from=api-deps /app/node_modules ./node_modules
COPY package*.json ./
COPY server.js ./server.js
EXPOSE 3000
CMD ["node", "server.js"]

# Stage 3: Nginx image serving the static frontend
FROM nginx:1.27-alpine AS web
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY public/ /usr/share/nginx/html/
EXPOSE 80
