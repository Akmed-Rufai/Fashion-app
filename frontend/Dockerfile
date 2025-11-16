# Stage 1: Build the React app
FROM node:20-alpine AS build

WORKDIR /app

# Install dependencies required for esbuild (Vite) on Alpine
RUN apk add --no-cache python3 g++ make

# Copy package files first for better caching
COPY package*.json ./

# Install node dependencies
RUN npm install

# Copy the rest of the app
COPY . .

# Build the React app
RUN npm run build

# Stage 2: Serve with Apache
FROM httpd:2.4-alpine

# Enable mod_rewrite for React Router
RUN sed -i '/LoadModule rewrite_module/s/^#//g' /usr/local/apache2/conf/httpd.conf

# Copy build output to Apache's web root
COPY --from=build /app/dist/ /usr/local/apache2/htdocs/

# Copy React Router config
COPY react-router.conf /usr/local/apache2/conf/extra/react-router.conf
RUN echo "Include conf/extra/react-router.conf" >> /usr/local/apache2/conf/httpd.conf

# Expose Apache port
EXPOSE 80

# Start Apache
CMD ["httpd-foreground"]

