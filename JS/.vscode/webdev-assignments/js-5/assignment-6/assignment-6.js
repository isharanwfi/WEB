'use strict';

const form = document.getElementById('search-form');
const input = document.getElementById('query');
const results = document.getElementById('results');

form.addEventListener('submit', async function (evt) {
  evt.preventDefault(); // stop the browser from leaving the page

  const value = input.value;

  try {
    const response = await fetch(`https://api.chucknorris.io/jokes/search?query=${value}`);
    const data = await response.json();
    console.log(data);

    results.innerHTML = ''; // clear the old jokes

    for (const joke of data.result) {
      const article = document.createElement('article');
      const p = document.createElement('p');
      p.innerText = joke.value;
      article.append(p);
      results.append(article);
    }
  } catch (error) {
    console.log(error.message);
  }
});