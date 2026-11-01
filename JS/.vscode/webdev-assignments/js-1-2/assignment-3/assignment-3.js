const a = Number(prompt('Enter the first integer:'));
const b = Number(prompt('Enter the second integer:'));
const c = Number(prompt('Enter the third integer:'));

const sum = a + b + c;
const product = a * b * c;
const average = sum / 3;

document.querySelector('#result').innerHTML = `
  <p>Sum: ${sum}</p>
  <p>Product: ${product}</p>
  <p>Average: ${average}</p>
`;