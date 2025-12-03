const container = document.querySelector(".word");

const words = ['juice', 'class', 'bathroom', 'loader', 'queen'];

let currentWord = '';
let currentIndex = 0;

function randomWord() {
  const randomIndex = Math.floor(Math.random() * words.length);
  return words[randomIndex];
}

function initializeGame() {
  currentWord = randomWord();
  currentIndex = 0;

  container.innerHTML = '';
  currentWord.split('').forEach((item, index) => {
    const span = document.createElement('span');
    span.textContent = item;
    span.id = `item-${index}`;
    container.append(span);
  })
}

document.addEventListener('keydown', (event) => {
  if (currentIndex >= currentWord.length) {
    return;
  }

  typedKey = event.key;
  expectedSymbol = currentWord[currentIndex];
  currentSymbolSpan = document.getElementById(`item-${currentIndex}`);

  if (typedKey.toLowerCase() === expectedSymbol.toLowerCase()) {
    currentSymbolSpan.classList.remove('w');
    currentSymbolSpan.classList.add('c');
    currentIndex++;
  } else {
    currentSymbolSpan.classList.add('w');
  }

  event.preventDefault();
})

document.addEventListener('DOMContentLoaded', function () {
  initializeGame();
})