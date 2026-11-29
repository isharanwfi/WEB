'use strict';

const form = document.getElementById('search-form');
const input = document.getElementById('query');
const results = document.getElementById('results');

const defaultImage = 'https://placehold.co/210x295?text=Not%20Found';

form.addEventListener('submit', async function (evt) {
  evt.preventDefault(); // stop the browser from leaving the page

  const value = input.value;

  try {
    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${value}`);
    const data = await response.json();
    console.log(data);

    results.innerHTML = ''; // clear the old results

    for (const tvShow of data) {
      const article = document.createElement('article');

      const h2 = document.createElement('h2');
      h2.innerText = tvShow.show.name;

      const link = document.createElement('a');
      link.href = tvShow.show.url;
      link.target = '_blank';
      link.innerText = 'Details';

      const img = document.createElement('img');
      // ternary: if the show has an image, use the medium one, otherwise the default
      img.src = tvShow.show.image ? tvShow.show.image.medium : defaultImage;
      img.alt = tvShow.show.name;

      const summary = document.createElement('div');
      summary.innerHTML = tvShow.show.summary ?? '';

      article.append(h2, link, img, summary);
      results.append(article);
    }
  } catch (error) {
    console.log(error.message);
  }
});