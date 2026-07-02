# Build stage
FROM node:20-alpine AS build
WORKDIR /app

# Install deps using yarn lockfile
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# Copy source
COPY . .

# Inject backend URL at build time
ARG REACT_APP_BACKEND_URL=""
ENV REACT_APP_BACKEND_URL=$REACT_APP_BACKEND_URL
# CRA / CRACO requires CI=false to avoid treating warnings as errors
ENV CI=false

RUN yarn build

# Runtime stage – nginx serving the static build
FROM nginx:1.27-alpine

# SPA-friendly config that listens on $PORT (Cloud Run injects PORT)
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/templates/default.conf.template

COPY --from=build /app/build /usr/share/nginx/html

ENV PORT=8080
EXPOSE 8080

CMD ["/bin/sh", "-c", "envsubst '$PORT' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]
