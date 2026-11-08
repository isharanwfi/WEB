'use strict';

const numbers = [];
let duplicateFound = false;

// Keep asking until the user enters a number that was already given
while (!duplicateFound) {
  const number = Number(prompt('Enter a number:'));

  if (numbers.includes(number)) {
    duplicateFound = true;
    const text = `The number ${number} has already been given.`;
    document.getElementById('message').textContent = text;
    console.log(text);
  } else {
    numbers.push(number);
  }
}

// Sort in ascending order (smallest to largest)
numbers.sort((a, b) => a - b);

console.log('Numbers in ascending order:');
for (const n of numbers) {
  console.log(n);
}