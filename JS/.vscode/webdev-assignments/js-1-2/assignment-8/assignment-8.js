const start = Number(prompt('Enter the start year:'));
const end = Number(prompt('Enter the end year:'));

let items = '';

for (let year = start; year <= end; year++) {
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  if (isLeap) {
    items += `<li>${year}</li>`;
  }
}

document.querySelector('#result').innerHTML = `<ul>${items}</ul>`;