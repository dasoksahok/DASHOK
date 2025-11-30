# Инструкция по загрузке проекта на GitHub

## Шаг 1: Установка Git

1. Скачайте Git с официального сайта: https://git-scm.com/download/win
2. Установите Git, следуя инструкциям установщика
3. Перезапустите терминал после установки

## Шаг 2: Настройка Git (первый раз)

```bash
git config --global user.name "Ваше имя"
git config --global user.email "ваш@email.com"
```

## Шаг 3: Инициализация и загрузка проекта

Откройте терминал (Git Bash или PowerShell) в папке проекта и выполните:

```bash
# Инициализация репозитория
git init

# Добавление всех файлов
git add .

# Создание первого коммита
git commit -m "first commit"

# Переименование ветки в main
git branch -M main

# Добавление удаленного репозитория
git remote add origin https://github.com/dasoksahok/DASHOK.git

# Отправка на GitHub
git push -u origin main
```

## Альтернативный способ: GitHub Desktop

Если не хотите использовать командную строку:

1. Скачайте GitHub Desktop: https://desktop.github.com/
2. Войдите в свой аккаунт GitHub
3. Выберите File → Add Local Repository
4. Выберите папку проекта
5. Нажмите Publish repository

## Примечание

При первом `git push` может потребоваться аутентификация:
- Используйте Personal Access Token вместо пароля
- Создайте токен: GitHub → Settings → Developer settings → Personal access tokens → Generate new token

