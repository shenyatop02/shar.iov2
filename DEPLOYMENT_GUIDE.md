# 📘 ПОДРОБНЫЙ ГАЙД ПО ДЕПЛОЮ НА RENDER.COM

Этот гайд проведет вас через весь процесс развертывания игры Agar.io Clone на Render.com.

---

## 📋 Что вам понадобится

1. Аккаунт на GitHub.com
2. Аккаунт на Render.com
3. Установленный Git на компьютере
4. Проект Agar.io Clone (уже создан)

---

## 🔧 ШАГ 1: Подготовка Git

### Если Git еще не установлен:

**Windows:**
1. Скачайте с https://git-scm.com/download/win
2. Установите с настройками по умолчанию

**Mac:**
```bash
brew install git
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install git
```

### Проверка установки:
```bash
git --version
```

---

## 📤 ШАГ 2: Загрузка проекта на GitHub

### 2.1 Создайте репозиторий на GitHub

1. Перейдите на https://github.com/new
2. Введите имя репозитория: `agario-clone`
3. Выберите **Public** или **Private**
4. НЕ отмечайте "Add a README file" (у нас уже есть)
5. Нажмите **Create repository**

### 2.2 Инициализируйте Git в проекте

Откройте терминал/PowerShell в папке проекта:

```bash
# Инициализация
git init

# Добавление всех файлов
git add .

# Первый коммит
git commit -m "Initial commit - Agar.io clone game"

# Переименование ветки в main (требование GitHub)
git branch -M main
```

### 2.3 Связывание с GitHub

Скопируйте URL вашего репозитория с GitHub (кнопка "Code" → HTTPS)

```bash
# Замените URL на свой
git remote add origin https://github.com/ВАШ_ЮЗЕРНЕЙМ/agario-clone.git

# Отправка на GitHub
git push -u origin main
```

**Если попросит логин:**
- Используйте ваш GitHub логин
- Для пароля используйте **Personal Access Token** (см. ниже)

### 2.4 Создание Personal Access Token (если нужно)

1. GitHub → Settings (右上角) → Developer settings
2. Personal access tokens → Tokens (classic)
3. Generate new token → Generate new token (classic)
4. Введите название, выберите срок действия
5. Отметьте галочку **repo**
6. Нажмите Generate token
7. Скопируйте токен (покажется только один раз!)

Используйте этот токен как пароль при `git push`.

---

## 🚀 ШАГ 3: Деплой на Render.com

### 3.1 Регистрация на Render

1. Перейдите на https://render.com
2. Нажмите **Get Started** или **Sign Up**
3. Выберите вход через GitHub (рекомендуется)
4. Авторизуйте Render для доступа к вашим репозиториям

### 3.2 Создание нового Web Service

1. После входа нажмите **New +** (верхнее меню)
2. Выберите **Web Service**
3. Выберите ваш репозиторий `agario-clone`
4. Если репозиторий не появляется:
   - Нажмите "Connect account"
   - Нажмите "Configure Render app" на вашем репозитории на GitHub

### 3.3 Настройка Web Service

Заполните форму:

**Basic Information:**
- **Name:** `agario-clone` (или любое другое)
- **Region:** выберите ближайший к вам (Frankfurt для Европы, Oregon для США)
- **Branch:** `main`

**Build & Deploy:**

Важная часть! Настройте так:

```
Root Directory: server
Build Command: npm install
Start Command: node server.js
```

**Runtime:**
- **Runtime:** Node
- **Node Version:** 18

**Instance:**
- **Instance Type:** Free (бесплатно)
  - Ограничения: 512MB RAM, спит после 15 мин неактивности
- **Paid** ($7/мес) - для постоянной работы

**Advanced:**
- Все оставьте по умолчанию

### 3.4 Создание сервиса

Нажмите **Create Web Service**

---

## ⏳ ШАГ 4: Ожидание деплоя

Деплой займет 2-5 минут. Вы увидите:

1. **Cloning repository** - клонирование кода
2. **Installing dependencies** - установка npm пакетов
3. **Build completed** - сборка завершена
4. **Deploying** - развертывание

Статус изменится с **"In progress"** на **"Live"** ✅

---

## 🎮 ШАГ 5: Получение URL игры

Когда статус станет "Live", вы увидите URL вида:

```
https://agario-clone-xxxx.onrender.com
```

Это URL вашей игры! Поделитесь им с друзьями.

---

## 🔄 ШАГ 6: Обновление игры

### 6.1 Внесите изменения в код

Например, измените количество ботов в `server/server.js`:

```javascript
const GAME_CONFIG = {
  BOT_COUNT: 20,  // Было 10
  // ...
};
```

### 6.2 Сохраните и отправьте на GitHub

```bash
git add .
git commit -m "Increase bot count to 20"
git push
```

### 6.3 Render автоматически обновится

Render обнаружит изменения и начнет новый деплой!

---

## 🐛 Решение проблем

### Проблема: "Build failed"

**Решение 1:** Проверьте структуру файлов
```
agario-clone/
├── server/
│   ├── package.json  ← Должен быть здесь!
│   └── server.js
└── client/
```

**Решение 2:** Проверьте Build Settings
- Root Directory: `server` (не `/`!)

**Решение 3:** Посмотрите логи
- Render → ваш сервис → Logs
- Найдите ошибку и исправьте

### Проблема: "Service crashed"

**Решение:** Проверьте порт
- Убедитесь что сервер использует `process.env.PORT`
- В `server.js` должно быть:
  ```javascript
  const PORT = process.env.PORT || 3000;
  ```

### Проблема: "Can't connect to server"

**Решение 1:** Проверьте что сервер запущен
- В панели Render статус должен быть "Live"

**Решение 2:** Проверьте консоль браузера
- F12 → Console
- Ищите ошибки подключения

**Решение 3:** Проверьте CORS
- В `server.js` убедитесь что CORS настроен:
  ```javascript
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
  ```

### Проблема: Сервис "спит" (бесплатный план)

**Решение:**
- Бесплатный план спит после 15 мин неактивности
- Первый запрос займет ~30 сек (пробуждение)
- Для постоянной работы нужен платный план ($7/мес)

---

## 📊 Мониторинг

### Просмотр логов

1. Render → ваш сервис
2. Вкладка **Logs**
3. Выберите тип логов:
   - **Deploy logs** - логи деплоя
   - **Runtime logs** - логи работы сервера

### Метрики

1. Render → ваш сервис
2. Вкладка **Metrics**
3. Смотрите:
   - CPU использование
   - RAM использование
   - Количество запросов

---

## 🔒 Безопасность

### Environment Variables (Переменные окружения)

Для хранения секретов:

1. Render → ваш сервис → Environment
2. Add Environment Variable
3. Например: `API_KEY=your_secret_key`

Использование в коде:
```javascript
const apiKey = process.env.API_KEY;
```

### Защита от DDoS

- Render имеет базовую защиту
- Для серьезной защиты рассмотрите Cloudflare

---

## 💰 Стоимость

### Бесплатный план (Free)
- 512MB RAM
- 0.1 CPU
- Спит после 15 мин неактивности
- Подходит для тестов и небольших проектов

### Платный план ($7/мес)
- 512MB RAM
- 0.5 CPU
- Постоянная работа
- Быстрее пробуждение

### Для игры с друзьями
- Бесплатный план достаточен для 5-10 игроков
- Для большего количества нужен платный план

---

## 🎯 Советы

1. **Тестируйте локально перед деплоем**
   ```bash
   cd server
   npm start
   ```

2. **Используйте Git ветки для экспериментов**
   ```bash
   git checkout -b feature-new-bots
   # ... вносите изменения ...
   git checkout main
   git merge feature-new-bots
   ```

3. **Следите за логами после изменений**
   - Каждый деплой создает новые логи
   - Проверяйте что нет ошибок

4. **Оптимизируйте для мобильных**
   - Тестируйте на телефоне
   - Проверьте что тач-управление работает

---

## 📞 Дополнительная помощь

**Документация Render:**
- https://render.com/docs

**Документация Socket.io:**
- https://socket.io/docs/v4/

**Сообщество:**
- Render Discord: https://discord.gg/render
- Stack Overflow: тег [render]

---

## 🎉 Поздравляем!

Ваша игра теперь доступна онлайн! Поделитесь URL с друзьями и наслаждайтесь мультиплеером!

**URL игры:** `https://agario-clone-xxxx.onrender.com`

---

**Создано с ❤️ для Agar.io Clone**
