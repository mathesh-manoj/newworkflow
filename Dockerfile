
# Use the official Playwright image
FROM mcr.microsoft.com/playwright:v1.64.1-noble

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install project dependencies
RUN npm ci

# Copy project files
COPY . .

# Run Playwright tests
CMD ["npx", "playwright", "test", "tests/data.spec.ts"]
