const generateButton = document.getElementById('generateButton');
const resetButton = document.getElementById('resetButton');
const spellArea = document.getElementById('spellArea');
const ingredientsList = document.getElementById('ingredientsList');

const defaultSpellText = 'Your spell will appear here...';
let countdownTimer = null;

function getRandomColor() {
  const hue = Math.floor(Math.random() * 360);
  return `hsl(${hue}, 80%, 75%)`;
}

function getRandomIngredient() {
  const items = ingredientsList.querySelectorAll('li');
  const randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex].textContent.trim();
}

function castSpell() {
  const ingredient = getRandomIngredient();
  spellArea.textContent = `Spell Cast using: ${ingredient}!`;
  spellArea.style.backgroundColor = getRandomColor();
  generateButton.disabled = false;
}

generateButton.addEventListener('click', () => {
  clearInterval(countdownTimer);
  generateButton.disabled = true;

  let count = 3;
  spellArea.textContent = `Casting in ${count}...`;

  countdownTimer = setInterval(() => {
    count -= 1;

    if (count > 0) {
      spellArea.textContent = `Casting in ${count}...`;
    } else {
      clearInterval(countdownTimer);
      castSpell();
    }
  }, 1000);
});

resetButton.addEventListener('click', () => {
  clearInterval(countdownTimer);
  spellArea.textContent = defaultSpellText;
  spellArea.style.backgroundColor = '';
  generateButton.disabled = false;
});