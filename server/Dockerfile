FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Create uploads directories
RUN mkdir -p uploads/ideas uploads/updates uploads/avatars

# Expose port
EXPOSE 5000

# Start the server
CMD ["node", "server.js"]
