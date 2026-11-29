'use strict';

const form = document.getElementById('search-form');
const input = document.getElementById('query');

form.addEventListener('submit', async function (evt) {
  evt.preventDefault(); // stop the browser from leaving the page

  const value = input.value;

  try {
    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${value}`);
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
});