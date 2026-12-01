const result = document.querySelector('#result');

if (confirm('Should I calculate the square root?')) {
  const number = Number(prompt('Enter a number:'));

  if (number < 0) {
    result.innerHTML = 'The square root of a negative number is not defined';
  } else {
    result.innerHTML = `The square root of ${number} is ${Math.sqrt(number)}`;
  }
} else {
  result.innerHTML = 'The square root is not calculated.';
}