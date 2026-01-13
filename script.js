// Получить элементы DOM
const choiceButtons = document.querySelectorAll('.choice-btn');
const playerChoiceDisplay = document.getElementById('playerChoice');
const computerChoiceDisplay = document.getElementById('computerChoice');
const resultMessage = document.getElementById('resultMessage');
const playerScoreElement = document.getElementById('playerScore');
const computerScoreElement = document.getElementById('computerScore');
const drawScoreElement = document.getElementById('drawScore');
const resetBtn = document.getElementById('resetBtn');

// Состояние игры
let playerScore = 0;
let computerScore = 0;
let drawScore = 0;

// Эмодзи для выбора
const choiceEmojis = {
    rock: '✊',
    paper: '✋',
    scissors: '✌️'
};

// Названия на русском
const choiceNames = {
    rock: 'Камень',
    paper: 'Бумага',
    scissors: 'Ножницы'
};

// Получить случайный выбор компьютера
function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Определить победителя
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'draw';
    }
    
    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'player';
    }
    
    return 'computer';
}

// Обновить счет
function updateScore(result) {
    if (result === 'player') {
        playerScore++;
        playerScoreElement.textContent = playerScore;
    } else if (result === 'computer') {
        computerScore++;
        computerScoreElement.textContent = computerScore;
    } else {
        drawScore++;
        drawScoreElement.textContent = drawScore;
    }
}

// Показать результат
function displayResult(playerChoice, computerChoice, result) {
    playerChoiceDisplay.textContent = choiceEmojis[playerChoice];
    computerChoiceDisplay.textContent = choiceEmojis[computerChoice];
    
    // Удалить старые классы
    resultMessage.classList.remove('win', 'lose', 'draw', 'default');
    
    if (result === 'player') {
        resultMessage.textContent = `Вы выиграли! ${choiceNames[playerChoice]} побеждает ${choiceNames[computerChoice]}`;
        resultMessage.classList.add('win');
    } else if (result === 'computer') {
        resultMessage.textContent = `Вы проиграли! ${choiceNames[computerChoice]} побеждает ${choiceNames[playerChoice]}`;
        resultMessage.classList.add('lose');
    } else {
        resultMessage.textContent = `Ничья! Оба выбрали ${choiceNames[playerChoice]}`;
        resultMessage.classList.add('draw');
    }
}

// Обработать выбор игрока
function handlePlayerChoice(playerChoice) {
    const computerChoice = getComputerChoice();
    const result = determineWinner(playerChoice, computerChoice);
    
    displayResult(playerChoice, computerChoice, result);
    updateScore(result);
}

// Сбросить счет
function resetScore() {
    playerScore = 0;
    computerScore = 0;
    drawScore = 0;
    
    playerScoreElement.textContent = '0';
    computerScoreElement.textContent = '0';
    drawScoreElement.textContent = '0';
    
    playerChoiceDisplay.textContent = '-';
    computerChoiceDisplay.textContent = '-';
    
    resultMessage.textContent = 'Сделайте выбор!';
    resultMessage.classList.remove('win', 'lose', 'draw');
    resultMessage.classList.add('default');
}

// Добавить обработчики событий для кнопок выбора
choiceButtons.forEach(button => {
    button.addEventListener('click', () => {
        const choice = button.getAttribute('data-choice');
        handlePlayerChoice(choice);
    });
});

// Добавить обработчик для кнопки сброса
resetBtn.addEventListener('click', resetScore);

// Инициализация
resetScore();
