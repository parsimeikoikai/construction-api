# --- build stage ---
    FROM node:20-alpine AS build
    WORKDIR /app
    COPY package*.json ./
    RUN npm ci --omit=dev
    COPY . .
    
    # --- runtime stage ---
    FROM node:20-alpine
    ENV NODE_ENV=production
    WORKDIR /app
    COPY --from=build /app /app
    
    # security: run as non-root
    RUN addgroup -S app && adduser -S app -G app
    USER app
    
    EXPOSE 5200
    CMD ["node", "src/app.js"]
    