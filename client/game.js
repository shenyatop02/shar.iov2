// Глобальные переменные
let socket;
let canvas;
let ctx;
let myPlayerId = null;
let gameState = {
    players: [],
    bots: [],
    foods: [],
    leaderboard: []
};
let worldWidth = 3000;
let worldHeight = 3000;
let selectedColor = 'blue';
let mouseX = 0;
let mouseY = 0;

// Цвета (соответствуют серверу)
const COLORS = {
    'black': '#000000',
    'red': '#FF0000',
    'yellow': '#FFFF00',
    'blue': '#0000FF',
    'green': '#00FF00',
    'pink': '#FFC0CB',
    'cyan': '#00FFFF',
    'purple': '#800080',
    'orange': '#FFA500'
};

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');
    
    // Настройка размера canvas
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Обработчики выбора цвета
    setupColorPicker();
    
    // Обработчик кнопки входа
    document.getElementById('joinBtn').addEventListener('click', joinGame);
    
    // Обработчик кнопки выхода
    document.getElementById('leaveBtn').addEventListener('click', leaveGame);
    
    // Обработчики движения мыши
    canvas.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Обработчики для мобильных устройств (тач)
    canvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        const touch = e.touches[0];
        mouseX = touch.clientX;
        mouseY = touch.clientY;
    }, { passive: false });
});

// Настройка размера canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// Настройка выбора цвета
function setupColorPicker() {
    const colorOptions = document.querySelectorAll('.color-option');
    
    colorOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Убираем выделение со всех
            colorOptions.forEach(opt => opt.classList.remove('selected'));
            // Добавляем выделение выбранному
            option.classList.add('selected');
            selectedColor = option.dataset.color;
        });
    });
    
    // Выбираем синий по умолчанию
    const defaultColor = document.querySelector('.color-option[data-color="blue"]');
    if (defaultColor) {
        defaultColor.classList.add('selected');
    }
}

// Подключение к серверу
function connectToServer() {
    const serverUrl = window.location.origin;
    socket = io(serverUrl);
    
    // Получение инициализации
    socket.on('init', (data) => {
        myPlayerId = data.id;
        worldWidth = data.world.width;
        worldHeight = data.world.height;
        console.log('Инициализирован игрок:', myPlayerId);
    });
    
    // Получение состояния игры
    socket.on('gameState', (data) => {
        gameState = data;
        updateUI();
    });
    
    // Обработка ошибок
    socket.on('error', (error) => {
        console.error('Ошибка сокета:', error);
        alert('Ошибка подключения к серверу');
    });
    
    // Отключение
    socket.on('disconnect', () => {
        console.log('Отключено от сервера');
    });
}

// Вход в игру
function joinGame() {
    const nickname = document.getElementById('nickname').value.trim();
    
    if (!nickname) {
        alert('Пожалуйста, введите никнейм!');
        return;
    }
    
    // Подключаемся к серверу
    connectToServer();
    
    // Отправляем данные о входе
    socket.emit('join', {
        name: nickname,
        color: selectedColor
    });
    
    // Переключаем экраны
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('gameScreen').classList.remove('hidden');
    
    // Запускаем игровой цикл
    gameLoop();
}

// Выход из игры
function leaveGame() {
    if (socket) {
        socket.disconnect();
    }
    
    document.getElementById('gameScreen').classList.add('hidden');
    document.getElementById('loginScreen').classList.remove('hidden');
    document.getElementById('nickname').value = '';
    myPlayerId = null;
}

// Получение игрока
function getMyPlayer() {
    const allPlayers = [...gameState.players, ...gameState.bots];
    return allPlayers.find(p => p.id === myPlayerId);
}

// Отправка движения на сервер
function sendMovement() {
    const player = getMyPlayer();
    if (!player) return;
    
    // Вычисляем целевую позицию относительно камеры
    const targetX = player.x + (mouseX - canvas.width / 2);
    const targetY = player.y + (mouseY - canvas.height / 2);
    
    socket.emit('move', { x: targetX, y: targetY });
}

// Игровой цикл
function gameLoop() {
    update();
    render();
    requestAnimationFrame(gameLoop);
}

// Обновление
function update() {
    sendMovement();
}

// Рендеринг
function render() {
    // Очистка canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    const player = getMyPlayer();
    
    // Если игрок не найден, рендерим весь мир
    let cameraX = worldWidth / 2;
    let cameraY = worldHeight / 2;
    let scale = 1;
    
    if (player) {
        cameraX = player.x;
        cameraY = player.y;
        // Масштаб зависит от размера игрока
        scale = Math.max(0.5, 1 - (player.radius - 20) / 300);
    }
    
    ctx.save();
    
    // Центрируем камеру на игроке
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.scale(scale, scale);
    ctx.translate(-cameraX, -cameraY);
    
    // Рисуем сетку
    drawGrid();
    
    // Рисуем еду
    gameState.foods.forEach(food => {
        drawFood(food);
    });
    
    // Рисуем ботов
    gameState.bots.forEach(bot => {
        drawPlayer(bot);
    });
    
    // Рисуем игроков
    gameState.players.forEach(p => {
        drawPlayer(p);
    });
    
    ctx.restore();
}

// Рисование сетки
function drawGrid() {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    
    const gridSize = 50;
    
    for (let x = 0; x <= worldWidth; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, worldHeight);
        ctx.stroke();
    }
    
    for (let y = 0; y <= worldHeight; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(worldWidth, y);
        ctx.stroke();
    }
    
    // Границы мира
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, worldWidth, worldHeight);
}

// Рисование еды
function drawFood(food) {
    ctx.beginPath();
    ctx.arc(food.x, food.y, food.radius, 0, Math.PI * 2);
    ctx.fillStyle = food.color;
    ctx.fill();
    
    // Свечение
    ctx.shadowColor = food.color;
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.shadowBlur = 0;
}

// Рисование игрока
function drawPlayer(player) {
    // Тело
    ctx.beginPath();
    ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
    ctx.fillStyle = player.color;
    ctx.fill();
    
    // Граница
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Имя
    const fontSize = Math.max(12, player.radius / 2);
    ctx.font = `bold ${fontSize}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'white';
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 3;
    
    ctx.strokeText(player.name, player.x, player.y);
    ctx.fillText(player.name, player.x, player.y);
    
    // Индикатор бота
    if (player.isBot) {
        ctx.font = `${fontSize * 0.6}px Arial`;
        ctx.fillStyle = '#ff4757';
        ctx.fillText('🤖', player.x, player.y + player.radius + fontSize);
    }
}

// Обновление UI
function updateUI() {
    const player = getMyPlayer();
    
    // Обновление очков
    const scoreDisplay = document.getElementById('scoreDisplay');
    if (player) {
        scoreDisplay.textContent = `Очки: ${Math.floor(player.score)}`;
    }
    
    // Обновление таблицы лидеров
    updateLeaderboard();
}

// Обновление таблицы лидеров
function updateLeaderboard() {
    const leaderboardList = document.getElementById('leaderboardList');
    leaderboardList.innerHTML = '';
    
    gameState.leaderboard.forEach((entry, index) => {
        const li = document.createElement('li');
        
        const playerInfo = document.createElement('div');
        playerInfo.className = 'player-info';
        
        const rank = document.createElement('span');
        rank.textContent = `${index + 1}. `;
        
        const name = document.createElement('span');
        name.className = 'player-name';
        name.textContent = entry.name;
        
        const tag = document.createElement('span');
        tag.className = entry.isBot ? 'bot-tag' : 'player-tag';
        tag.textContent = entry.isBot ? 'БОТ' : 'ИГРОК';
        
        playerInfo.appendChild(rank);
        playerInfo.appendChild(name);
        playerInfo.appendChild(tag);
        
        const score = document.createElement('span');
        score.textContent = Math.floor(entry.score);
        
        li.appendChild(playerInfo);
        li.appendChild(score);
        
        // Подсветка текущего игрока
        if (!entry.isBot && gameState.players.find(p => p.name === entry.name)) {
            const currentPlayer = gameState.players.find(p => p.name === entry.name);
            if (currentPlayer && currentPlayer.id === myPlayerId) {
                li.style.background = 'rgba(46, 213, 115, 0.3)';
            }
        }
        
        leaderboardList.appendChild(li);
    });
}
