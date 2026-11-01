const dice = Number(prompt('How many dice?'));
const target = Number(prompt('Which sum are you interested in?'));
const rounds = 10000;
let hits = 0;

for (let i = 0; i < rounds; i++) {
  let sum = 0;

  for (let d = 0; d < dice; d++) {
    sum += Math.floor(Math.random() * 6) + 1;
  }

  if (sum === target) {
    hits++;
  }
}

const probability = (hits / rounds) * 100;

document.querySelector('#result').innerHTML =
  `Probability to get sum ${target} with ${dice} dice is ${probability.toFixed(2)}%`;