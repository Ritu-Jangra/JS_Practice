let attempts = 0;
let randomNumber = Math.floor(Math.random() * 100) + 1;

function checkGuess() {    
    const userGuess = Number(document.getElementById('guessInput').value);
    const resultElement = document.getElementById('result');
    const guessBtn = document.getElementById('guessButton');
    const attemptsElement = document.getElementById('attempts');

    attempts++;
    attemptsElement.textContent = `Attempts: ${attempts}`;
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        resultElement.textContent = 'Please enter a valid number between 1 and 100.';
        return;
    }

    if (userGuess === randomNumber) {
        resultElement.textContent = `Congratulations! You guessed the correct number: ${randomNumber}.`;
        guessBtn.disabled = true;
    } else if (userGuess < randomNumber) {
        resultElement.textContent = 'Too low! Try again.';
    } else {
        resultElement.textContent = 'Too high! Try again.';
    }
}