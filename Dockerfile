# Build stage
FROM node:26-alpine AS builder

WORKDIR /app

# Install build dependencies for node-gyp
RUN apk add --no-cache python3 make g++

# Install pnpm (version pinned to the "packageManager" field in package.json)
RUN npm install -g pnpm@12.30.1

# Install dependencies from the lockfile
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Build the Nuxt application
RUN pnpm build

# Production stage
FROM node:26-alpine

WORKDIR /app

# Install dumb-init to handle signals properly and pnpm to run the start script
RUN apk add --no-cache dumb-init && \
    npm install -g pnpm@12.30.1

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nuxtjs -u 1001

# Copy built application and node_modules from builder
COPY --from=builder --chown=nuxtjs:nodejs /app/.nuxt ./.nuxt
COPY --from=builder --chown=nuxtjs:nodejs /app/node_modules ./node_modules
COPY --chown=nuxtjs:nodejs package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Copy static and other necessary files
COPY --chown=nuxtjs:nodejs static ./static
COPY --chown=nuxtjs:nodejs nuxt.config.js ./
COPY --chown=nuxtjs:nodejs server-middleware ./server-middleware
COPY --chown=nuxtjs:nodejs app ./app
COPY --chown=nuxtjs:nodejs assets ./assets

# Switch to non-root user
USER nuxtjs

# Expose port
EXPOSE 3000

# Environment variables
ENV HOST=0.0.0.0 \
    NODE_ENV=production \
    PORT=3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3000/', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Use dumb-init to properly handle signals
ENTRYPOINT ["dumb-init", "--"]
CMD ["pnpm", "start"]
