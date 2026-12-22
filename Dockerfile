FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

RUN DATABASE_URL="postgresql://postgres:build-only@localhost:5432/Testdb?schema=public" npx prisma generate

RUN DATABASE_URL="postgresql://postgres:build-only@localhost:5432/Testdb?schema=public" npm run build

EXPOSE 3000

CMD ["npm", "run", "start", "--", "--hostname", "0.0.0.0"]
