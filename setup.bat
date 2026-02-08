@echo off
chcp 65001 >nul
echo ========================================
echo 📤 Настройка Git для Agar.io Clone
echo ========================================
echo.

echo 1️⃣ Инициализация Git...
git init
if errorlevel 1 (
    echo ❌ Ошибка: Git не установлен!
    echo Скачайте с https://git-scm.com/download/win
    pause
    exit /b 1
)

echo.
echo 2️⃣ Добавление файлов...
git add .

echo.
echo 3️⃣ Создание коммита...
git commit -m "Initial commit - Agar.io clone game"

echo.
echo 4️⃣ Переименование ветки в main...
git branch -M main

echo.
echo ========================================
echo ✅ Git настроен!
echo ========================================
echo.
echo Следующие шаги:
echo 1. Создайте репозиторий на GitHub: https://github.com/new
echo 2. Выполните команду:
echo    git remote add origin https://github.com/ВАШ_ЮЗЕР/agario-clone.git
echo 3. Отправьте на GitHub:
echo    git push -u origin main
echo.
pause
