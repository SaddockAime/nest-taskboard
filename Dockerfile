FROM node:18-alpine

# Create app directory
WORKDIR /usr/src/app

# Copy package files
COPY package*.json ./

# Install all dependencies (including dev dependencies for build)
RUN npm ci

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Remove dev dependencies to reduce image size
RUN npm prune --production

# Copy and make start script executable
COPY scripts/start.sh ./scripts/
RUN chmod +x scripts/start.sh

# Expose port
EXPOSE ${PORT:-3000}

# Start the application
CMD ["./scripts/start.sh"]