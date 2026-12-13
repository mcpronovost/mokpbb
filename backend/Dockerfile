FROM node:24-alpine AS base
WORKDIR /app
RUN apk add --no-cache openssl

FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

FROM deps AS dev
COPY . .
# Placeholder URL: "prisma generate" does not connect to the database
RUN DATABASE_URL="postgresql://build:build@localhost:5432/build" npx prisma generate
EXPOSE 3000
CMD ["npm", "run", "dev"]

FROM dev AS build
RUN npm run build

FROM base AS prod
ENV NODE_ENV="production"
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "--max-old-space-size=512", "dist/src/index.js"]
