const year = Number(prompt('Enter a year:'));
let isLeap;

if (year % 400 === 0) {
  isLeap = true;
} else if (year % 100 === 0) {
  isLeap = false;
} else {
  isLeap = year % 4 === 0;
}

document.querySelector('#result').innerHTML = isLeap
  ? `${year} is a leap year.`
  : `${year} is not a leap year.`;