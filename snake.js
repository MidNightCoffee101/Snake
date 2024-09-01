const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const deathScreen = document.getElementById('deathScreen');
const deathScore = document.getElementById('deathScore');
const restartButton = document.getElementById('restartButton');

const gridSize = 20;
const canvasSize = 400;
const snakeBodyColor = 'green';
const snakeHeadColor = 'darkgreen';
const foodColor = 'yellow';

let snake = [{ x: gridSize * 5, y: gridSize * 5 }];
let direction = { x: gridSize, y: 0 };
let food = [];
let score = 0;
let gameStarted = false;
let snakeSpeed = 70; // Hard mode speed
let maxFood = 1;
let deathScreenTimer = 3000; // Death screen display time in milliseconds

function drawRect(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
}

function drawSnake() {
    drawRect(snake[0].x, snake[0].y, gridSize, gridSize, snakeHeadColor);
    snake.slice(1).forEach(segment => drawRect(segment.x, segment.y, gridSize, gridSize, snakeBodyColor));
}

function drawFood() {
    food.forEach(piece => drawRect(piece.x, piece.y, gridSize, gridSize, foodColor));
}

function updateSnake() {
    const newHead = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y,
    };

    snake.unshift(newHead);

    let ateFood = false;
    food = food.filter(piece => {
        if (newHead.x === piece.x && newHead.y === piece.y) {
            score++;
            ateFood = true;
            return false;
        }
        return true;
    });

    if (!ateFood) {
        snake.pop();
    } else {
        generateFood();
    }

    document.getElementById('score').textContent = `Score: ${score}`;
}

function generateFood() {
    while (food.length < maxFood) {
        let foodX = Math.floor(Math.random() * (canvasSize / gridSize)) * gridSize;
        let foodY = Math.floor(Math.random() * (canvasSize / gridSize)) * gridSize;

        if (!snake.some(segment => segment.x === foodX && segment.y === foodY)) {
            food.push({ x: foodX, y: foodY });
        }
    }
}

function checkCollision() {
    const head = snake[0];

    if (head.x < 0 || head.x >= canvasSize || head.y < 0 || head.y >= canvasSize) {
        return true;
    }

    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }

    return false;
}

function gameLoop() {
    if (!gameStarted) return;

    if (checkCollision()) {
        document.getElementById('deathScore').textContent = `Final Score: ${score}`;
        showDeathScreen();
        setTimeout(() => {
            resetGame();
            hideDeathScreen();
            gameLoop(); // Restart game loop after resetting
        }, deathScreenTimer);
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawSnake();
    drawFood();
    updateSnake();

    setTimeout(gameLoop, snakeSpeed);
}

function startGame() {
    if (gameStarted) return;
    gameStarted = true;
    score = 0;
    maxFood = 1; // Hard mode
    snakeSpeed = 70; // Hard mode speed
    document.getElementById('score').textContent = `Score: ${score}`;
    snake = [{ x: gridSize * 5, y: gridSize * 5 }];
    direction = { x: gridSize, y: 0 };
    food = [];
    generateFood();
    hideDeathScreen();
    gameLoop();
}

function resetGame() {
    gameStarted = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    snake = [{ x: gridSize * 5, y: gridSize * 5 }];
    direction = { x: gridSize, y: 0 };
    food = [];
    score = 0;
    document.getElementById('score').textContent = `Score: ${score}`;
}

function showDeathScreen() {
    deathScreen.style.display = 'flex';
}

function hideDeathScreen() {
    deathScreen.style.display = 'none';
}

document.getElementById('startButton').addEventListener('click', startGame);
document.getElementById('resetButton').addEventListener('click', () => {
    resetGame();
    hideDeathScreen();
});
restartButton.addEventListener('click', () => {
    resetGame();
    hideDeathScreen();
    gameLoop(); // Restart game loop after resetting
});

document.addEventListener('keydown', event => {
    switch (event.key) {
        case 'ArrowUp':
            if (direction.y === 0) direction = { x: 0, y: -gridSize };
            break;
        case 'ArrowDown':
            if (direction.y === 0) direction = { x: 0, y: gridSize };
            break;
        case 'ArrowLeft':
            if (direction.x === 0) direction = { x: -gridSize, y: 0 };
            break;
        case 'ArrowRight':
            if (direction.x === 0) direction = { x: gridSize, y: 0 };
            break;
        case 'w':
            if (direction.y === 0) direction = { x: 0, y: -gridSize };
            break;
        case 's':
            if (direction.y === 0) direction = { x: 0, y: gridSize };
            break;
        case 'a':
            if (direction.x === 0) direction = { x: -gridSize, y: 0 };
            break;
        case 'd':
            if (direction.x === 0) direction = { x: gridSize, y: 0 };
            break;
    }
});