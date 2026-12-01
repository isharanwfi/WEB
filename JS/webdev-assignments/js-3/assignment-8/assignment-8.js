'use strict';

// Returns a string formed by concatenating all elements of the array
function concat(strings) {
  let result = '';
  for (const text of strings) {
    result += text;
  }
  return result;
}

const names = ['Johnny', 'DeeDee', 'Joey', 'Marky'];

document.getElementById('result').textContent = concat(names);