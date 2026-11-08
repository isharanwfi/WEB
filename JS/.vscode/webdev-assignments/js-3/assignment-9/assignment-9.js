'use strict';

// Returns a new array that contains only the even numbers of the given array
function even(numbers) {
  const evenNumbers = [];
  for (const number of numbers) {
    if (number % 2 === 0) {
      evenNumbers.push(number);
    }
  }
  return evenNumbers;
}

const original = [2, 7, 4];
const evens = even(original);

console.log('Original array:', original);
console.log('Even numbers:', evens);