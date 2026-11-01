const number = Number(prompt('Enter an integer:'));
let isPrime = number > 1; // 1, 0 and negative numbers are not prime

for (let i = 2; i * i <= number; i++) {
  if (number % i === 0) {
    isPrime = false;
    break;
  }
}

document.querySelector('#result').innerHTML = isPrime
  ? `${number} is a prime number.`
  : `${number} is not a prime number.`;