'use strict';

// Returns a random dice roll between 1 and 6
function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

const list = document.getElementById('rolls');
let roll;

// Roll until the result is 6, printing every roll to the list
do {
  roll = rollDice();
  const item = document.createElement('li');
  item.textContent = roll;
  list.appendChild(item);
} while (roll !== 6);