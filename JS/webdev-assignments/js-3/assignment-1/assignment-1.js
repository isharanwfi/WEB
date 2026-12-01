'use strict';

const numbers = [];

// Ask for five numbers and save them to the array
for (let i = 1; i <= 5; i++) {
  const input = prompt(`Enter number ${i} of 5:`);
  numbers.push(Number(input));
}

// Iterate the array in reverse order (no array.reverse())
console.log('Numbers in reverse order:');
for (let i = numbers.length - 1; i >= 0; i--) {
  console.log(numbers[i]);
}