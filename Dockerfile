FROM node:22-alpine AS development
WORKDIR /usr/src/app
COPY package*.json ./
COPY .npmrc ./
RUN --mount=type=secret,id=NODE_AUTH_TOKEN,env=NODE_AUTH_TOKEN,required=true \
    npm ci
COPY . .
USER node

# Build stage
FROM node:22-alpine AS build

WORKDIR /usr/src/app

COPY package*.json ./
COPY .npmrc ./
COPY --from=development /usr/src/app/node_modules ./node_modules
COPY . .
RUN npm run build
ENV NODE_ENV=production
RUN --mount=type=secret,id=NODE_AUTH_TOKEN,env=NODE_AUTH_TOKEN,required=true \
    npm ci --omit=dev && npm cache clean --force
USER node

# Production stage
FROM node:22-alpine AS production
WORKDIR /usr/src/app
ENV NODE_ENV=production
COPY --from=build --chown=node:node /usr/src/app/node_modules ./node_modules
COPY --from=build --chown=node:node /usr/src/app/dist ./dist
USER node
EXPOSE 5555
CMD ["node", "dist/main.js"]