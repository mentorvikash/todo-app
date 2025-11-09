# use node.js image
FROM node:20-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# step run the build
EXPOSE 3000
CMD ["npm", "start"]