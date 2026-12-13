FROM mcr.microsoft.com/playwright:v1.56.0-noble

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

ENV TZ=Europe/Kyiv
ENV CI=true

CMD ["npx", "playwright", "test", "--config", "playwright.lab9.config.ts"]
