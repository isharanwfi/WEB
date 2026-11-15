'use strict';

const input = document.querySelector('input');
const button = document.getElementById('start');
const result = document.getElementById('result');

button.addEventListener('click', function () {
  // remove spaces so "3 + 5" works too
  const text = input.value.replace(/\s/g, '');

  // find the operator, starting from index 1 so a negative first number (-4+10) still works
  const operators = '+-*/';
  let opIndex = -1;
  for (let i = 1; i < text.length; i++) {
    if (operators.includes(text[i])) {
      opIndex = i;
      break;
    }
  }

  if (opIndex === -1) {
    result.textContent = 'Please enter a calculation, for example 3+5.';
    return;
  }

  const num1 = parseInt(text.slice(0, opIndex));
  const operator = text[opIndex];
  const num2 = parseInt(text.slice(opIndex + 1));

  if (isNaN(num1) || isNaN(num2)) {
    result.textContent = 'Please enter a valid calculation, for example 3+5.';
    return;
  }

  let answer;

  if (operator === '+') {
    answer = num1 + num2;
  } else if (operator === '-') {
    answer = num1 - num2;
  } else if (operator === '*') {
    answer = num1 * num2;
  } else if (operator === '/') {
    if (num2 === 0) {
      result.textContent = 'Cannot divide by zero.';
      return;
    }
    answer = num1 / num2;
  }

  result.textContent = answer;
});