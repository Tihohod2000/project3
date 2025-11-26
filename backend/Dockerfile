FROM node:22 AS development

WORKDIR /app/

COPY package*.json tsconfig.build.json tsconfig.json nest-cli.json ./
COPY src ./src

RUN npm install -g @nestjs/cli \
    && npm i \
    && npm run build

CMD ["npm", "run", "start:dev"]

FROM node:22 AS production

WORKDIR /production/

COPY package*.json tsconfig.build.json tsconfig.json nest-cli.json ./

RUN npm install --only=production

COPY --from=development ./app/dist ./dist

CMD ["node", "dist/main"]
