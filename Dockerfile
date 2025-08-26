# Node.js leve
FROM node:20-alpine

WORKDIR /app

# Copia package.json e package-lock.json
COPY package*.json ./

# Instala dependências de produção
RUN npm install --production

# Copia arquivo .env
COPY .env ./

# Copia o build da aplicação
COPY dist ./dist

# Copia schema do Prisma
COPY prisma ./prisma

# Gera o client do Prisma
RUN npx prisma generate

# Expõe porta
EXPOSE 3333

# Roda a aplicação
CMD ["node", "dist/index.js"]
