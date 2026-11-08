'use strict';

const count = Number(prompt('How many participants are there?'));
const names = [];

// Ask for the name of every participant
for (let i = 1; i <= count; i++) {
  const name = prompt(`Enter the name of participant ${i}:`);
  names.push(name);
}

// Sort alphabetically (localeCompare handles upper/lower case and letters like ä and ö)
names.sort((a, b) => a.localeCompare(b));

// Print the names as list items inside the <ol>
const list = document.getElementById('participants');
for (const name of names) {
  const item = document.createElement('li');
  item.textContent = name;
  list.appendChild(item);
}