FROM node:22-alpine AS build
WORKDIR /repo
# npm workspaces validate the lockfile against every workspace's package.json,
# so all three must be present even though this image only builds the client.
COPY package.json package-lock.json ./
COPY shared/package.json shared/package.json
COPY client/package.json client/package.json
COPY server/package.json server/package.json
RUN npm ci
COPY shared shared
COPY client client
ARG VITE_API_BASE_URL
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
RUN npm run build -w shared && npm run build -w client

FROM nginx:alpine
COPY --from=build /repo/client/dist /usr/share/nginx/html
COPY client/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
