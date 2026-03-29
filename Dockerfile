# Base stage for pnpm
FROM node:24-slim AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
ENV CI=true
RUN corepack enable
COPY . /app
WORKDIR /app

# Install dependencies
FROM base AS build
RUN pnpm install --frozen-lockfile

# Build the shared library first
RUN pnpm run build:commons

# Build the services
ARG APP_NAME
RUN pnpm run build:$APP_NAME

# Final production image
FROM node:24-slim
WORKDIR /app
COPY --from=build /app /app
ARG APP_NAME
ENV APP=$APP_NAME

# We use a dynamic start command based on the build arg
CMD npm run start:$APP:prod