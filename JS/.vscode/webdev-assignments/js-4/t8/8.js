'use strict';

const button = document.getElementById('start');

button.addEventListener('click', function () {
  const num1 = parseFloat(document.getElementById('num1').value);
  const num2 = parseFloat(document.getElementById('num2').value);
  const operation = document.getElementById('operation').value;
  const result = document.getElementById('result');

  if (isNaN(num1) || isNaN(num2)) {
    result.textContent = 'Please enter both numbers.';
    return;
  }

  let answer;

  if (operation === 'add') {
    answer = num1 + num2;
  } else if (operation === 'sub') {
    answer = num1 - num2;
  } else if (operation === 'multi') {
    answer = num1 * num2;
  } else if (operation === 'div') {
    if (num2 === 0) {
      result.textContent = 'Cannot divide by zero.';
      return;
    }
    answer = num1 / num2;
  }

  result.textContent = answer;
});