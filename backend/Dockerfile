FROM node:22 AS development

WORKDIR /app/

RUN cd ./backend
COPY ./backend/package*.json ./backend/tsconfig.build.json ./backend/tsconfig.json ./backend/nest-cli.json ./
COPY ./backend/src ./src

RUN npm i && npm run build

CMD ["npm", "run", "start:dev"]

FROM node:22 AS production

WORKDIR /production/

COPY ./backend/package*.json ./backend/tsconfig.build.json ./backend/tsconfig.json ./backend/nest-cli.json ./

RUN npm install --only=production

COPY --from=development ./app/dist ./dist

CMD ["node", "dist/main"]
