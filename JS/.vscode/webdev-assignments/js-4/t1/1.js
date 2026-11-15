'use strict';

const target = document.getElementById('target');

// 1. Add the HTML using innerHTML
target.innerHTML = `
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
`;

// 2. Add the class "my-list"
target.classList.add('my-list');