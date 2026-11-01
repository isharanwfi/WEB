const count = Number(prompt('How many dice do you want to roll?'));
let sum = 0;

for (let i = 0; i < count; i++) {
  sum += Math.floor(Math.random() * 6) + 1;
}

document.querySelector('#result').innerHTML = `The sum of the dice rolls is ${sum}`;