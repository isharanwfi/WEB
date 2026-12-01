'use strict';

// Returns a random dice roll between 1 and the given number of sides
function rollDice(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

// Ask how many sides the dice has (this is also the number that stops the rolling)
const sides = Number(prompt('How many sides does the dice have?'));

const list = document.getElementById('rolls');
let roll;

// Roll until the maximum number comes up, printing every roll to the list
do {
  roll = rollDice(sides);
  const item = document.createElement('li');
  item.textContent = roll;
  list.appendChild(item);
} while (roll !== sides);