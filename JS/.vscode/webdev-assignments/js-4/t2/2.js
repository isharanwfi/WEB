'use strict';

const target = document.getElementById('target');

// Create the three list items with createElement()
const first = document.createElement('li');
first.textContent = 'First item';

const second = document.createElement('li');
second.textContent = 'Second item';
second.classList.add('my-item'); // class for the second item only

const third = document.createElement('li');
third.textContent = 'Third item';

// Add them to #target with appendChild()
target.appendChild(first);
target.appendChild(second);
target.appendChild(third);