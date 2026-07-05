FROM node:22-alpine AS build
WORKDIR /repo
# npm workspaces validate the lockfile against every workspace's package.json,
# so all three must be present even though this image only runs the server.
COPY package.json package-lock.json ./
COPY shared/package.json shared/package.json
COPY server/package.json server/package.json
COPY client/package.json client/package.json
RUN npm ci
COPY shared shared
COPY server server
RUN npm run build -w shared && npm run build -w server
RUN npm prune --omit=dev

FROM node:22-alpine
WORKDIR /repo
ENV NODE_ENV=production
COPY --from=build /repo/node_modules node_modules
COPY --from=build /repo/package.json package.json
COPY --from=build /repo/shared/package.json shared/package.json
COPY --from=build /repo/shared/dist shared/dist
COPY --from=build /repo/server/package.json server/package.json
COPY --from=build /repo/server/dist server/dist

EXPOSE 4000
CMD ["node", "server/dist/index.js"]
