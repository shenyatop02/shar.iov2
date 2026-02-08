# 📤 Как загрузить на GitHub

## ✅ Теперь все файлы проекта в папке `agario-clone/`

Всего 9 файлов - легко загрузить!

---

## 📋 Шаги для загрузки:

### 1. Откройте терминал в папке `agario-clone`

```bash
cd agario-clone
```

### 2. Инициализируйте Git

```bash
git init
```

### 3. Проверьте какие файлы будут загружены

```bash
git status
```

Должно показать:
- `client/` (папка)
- `server/` (папка)
- `README.md`
- `DEPLOYMENT_GUIDE.md`
- `QUICKSTART.md`
- `render.yaml`
- `.gitignore`

### 4. Добавьте файлы

```bash
git add .
```

### 5. Сделайте коммит

```bash
git commit -m "Initial commit - Agar.io clone game"
```

### 6. Переименуйте ветку в main

```bash
git branch -M main
```

### 7. Создайте репозиторий на GitHub

1. Перейдите на https://github.com/new
2. Имя: `agario-clone`
3. Public или Private
4. НЕ отмечайте "Add README"
5. Нажмите "Create repository"

### 8. Свяжите с GitHub

```bash
# Замените URL на свой
git remote add origin https://github.com/ВАШ_ЮЗЕРНЕЙМ/agario-clone.git

# Отправьте на GitHub
git push -u origin main
```

---

## ✨ Готово!

Теперь ваш проект на GitHub и можно деплоить на Render!

См. `DEPLOYMENT_GUIDE.md` для деплоя.
