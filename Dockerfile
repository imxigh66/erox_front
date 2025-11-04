# Используем Node.js как базовый образ для сборки React-приложения
FROM node:18 AS build

# Устанавливаем рабочую директорию внутри контейнера
WORKDIR /app

# Копируем package.json и package-lock.json в контейнер
COPY package.json /app/package.json

# Устанавливаем зависимости
RUN npm install

# Копируем весь код приложения в контейнер
COPY . /app

# Сборка приложения для production
RUN npm run build

# Используем минимальный образ Nginx для обслуживания статических файлов
FROM nginx:alpine

# Копируем сгенерированные файлы из папки dist в Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Открываем порт 80 для HTTP-трафика
EXPOSE 80

# Запуск Nginx
CMD ["nginx", "-g", "daemon off;"]
