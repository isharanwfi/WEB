'use strict';

const dogs = [];

// Ask for the names of six dogs
for (let i = 1; i <= 6; i++) {
  const name = prompt(`Enter the name of dog ${i} of 6:`);
  dogs.push(name);
}

// Sort in reverse alphabetical order (Z to A)
dogs.sort((a, b) => b.localeCompare(a));

// Print the names as list items inside the <ul>
const list = document.getElementById('dogs');
for (const dog of dogs) {
  const item = document.createElement('li');
  item.textContent = dog;
  list.appendChild(item);
}