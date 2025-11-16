# backend/Dockerfile
FROM node:20-alpine

WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./

# Install dependencies
RUN npm install 

# Copy the rest of the backend code
COPY . .

# Expose backend port
EXPOSE 5000

# Default command
CMD ["npx", "nodemon", "server.js"]
