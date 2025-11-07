const validNumbers = [11, 22, 33, 44, 55, 66, 77, 88, 99];
const targetNumber = 55;
let chances = 3;

document.getElementById('submit').addEventListener('click', checkGuess);

function checkGuess() {
  const guessInput = document.getElementById('guess');
  const guess = parseInt(guessInput.value);
  const message = document.getElementById('message');
  const remaining = document.getElementById('remaining');

  if (!validNumbers.includes(guess)) {
    message.innerText = `Invalid guess. Choose from ${validNumbers.join(', ')}`;
    guessInput.value = '';
    return;
  }

  if (guess === targetNumber) {
    message.innerText = `Correct! You guessed ${guess} and won!`;
    remaining.innerText = "";
    guessInput.disabled = true;
    document.getElementById('submit').disabled = true;
  } else {
    chances--;
    message.innerText = `You guessed wrong → ${guess}`;
    if (chances > 0) {
      remaining.innerText = `Remaining chances: ${chances}`;
    } else {
      remaining.innerText = `Remaining chances: 0`;
      message.innerText += "\nYou lost.";
      guessInput.disabled = true;
      document.getElementById('submit').disabled = true;
    }
  }

  guessInput.value = '';
}
