const board = document.querySelector('.board')
const startBtn = document.querySelector('.btn-start')
const startGameModal = document.querySelector('.start-game')
const gameOverModal = document.querySelector('.game-over')
const modal = document.querySelector('.modal')
const restartBtn = document.querySelector('.btn-restart')
const clearBtn = document.querySelector('.btn-clear')
const highScoreElement = document.querySelector('#high-score')
const scoreElement = document.querySelector('#score')

const oneSpeed = document.querySelector('.oneSpeed')
const twoSpeed = document.querySelector('.twoSpeed')
const threeSpeed = document.querySelector('.threeSpeed')
const fourSpeed = document.querySelector('.fourSpeed')
const blockHeight = 40;
const blockWidth = 40;


const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null
let food = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)}

let blocks = []
let snake = [
    { x: 1, y: 3 }
]

let direction = '';

let highScore = localStorage.getItem("highscore") || 0;
let score = 0;

highScoreElement.innerText = highScore

// for(let i = 0; i < rows * cols; i++){
//     const block = document.createElement('div');
//     block.classList.add("block");
//     board.appendChild(block);
// }

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++){
        const block = document.createElement('div');
        block.classList.add("block");
        board.appendChild(block);
        blocks[`${row}-${col}`] = block
    }
}

function render() {
    let head = null;

    blocks[`${food.x}-${food.y}`].classList.add('food')

    if(direction === 'left'){
        head = {x : snake[0].x, y: snake[0].y -1}
    } else if (direction === 'right') {
        head = {x : snake[0].x, y: snake[0].y + 1}
    } else if (direction === 'down') {
        head = {x : snake[0].x + 1, y: snake[0].y}
    } else if (direction === 'up') {
        head = {x : snake[0].x - 1, y: snake[0].y}
    }

    if(!head) return;

    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        clearInterval(intervalId)
        modal.style.display = "flex"
        startGameModal.style.display = "none"
        gameOverModal.style.display = "flex"
        gameOverModal.style.flexDirection = "column"
        gameOverModal.style.alignItems = "center"
        gameOverModal.style.gap = "10px"

        return;
    }

    if(head.x == food.x && head.y == food.y){
        blocks[`${food.x}-${food.y}`].classList.remove('food')
        food = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)}

        blocks[`${food.x}-${food.y}`].classList.remove('food')
        
        snake.unshift(head)

        score += 10
        scoreElement.innerText = score

        if(score > highScore) {
            highScore = score
            localStorage.setItem('highscore', highScore.toString());
        }
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill')
    })
    snake.unshift(head)
    snake.pop()

    snake.forEach(segment => {
       blocks[`${segment.x}-${segment.y}`].classList.add('fill')
    })
}

startBtn.addEventListener('click', () => {
    modal.style.display = "none"
    direction = ''
    snake.forEach(segment => {
       blocks[`${segment.x}-${segment.y}`].classList.add('fill')
    })
    intervalId = setInterval(() => { render()}, 200)
})

restartBtn.addEventListener('click', restartGame) // reference function that waits until the user click the button 

function restartGame() {
    blocks[`${food.x}-${food.y}`].classList.remove('food')
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill')
    })
    score = 0;

    highScoreElement.innerText = highScore
    scoreElement.innerText = score

    snake = [{x: 1, y: 3}]
    food = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)}
    direction = ''
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add('fill')
    })
    intervalId = setInterval(() => {render()}, 200)

    modal.style.display = 'none'
}

addEventListener('keydown', (event) => {
    if(event.key == 'ArrowUp'){
        direction = 'up'
    } else if (event.key == 'ArrowDown'){
        direction = 'down'
    } else if (event.key == 'ArrowRight'){
        direction = 'right'
    } else if (event.key == 'ArrowLeft'){
        direction = 'left'
    }
})


clearBtn.addEventListener('click', () => {
    localStorage.clear("highscore")
    highScoreElement.innerText = 0
})