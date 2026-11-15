'use strict';

// If your starter file already had a picArray, delete this one and keep yours.
const picArray = [
  {
    title: 'Title 1',
    caption: 'Caption 1',
    description: 'Description 1',
    image: {
      large: 'img/pic1.jpg',
      medium: 'img/pic1_medium.jpg',
    },
  },
  {
    title: 'Title 2',
    caption: 'Caption 2',
    description: 'Description 2',
    image: {
      large: 'img/pic2.jpg',
      medium: 'img/pic2_medium.jpg',
    },
  },
];

const section = document.querySelector('section');

for (let i = 0; i < picArray.length; i++) {
  const pic = picArray[i];

  const article = document.createElement('article');
  article.classList.add('card');

  const h2 = document.createElement('h2');
  h2.textContent = pic.title;

  const figure = document.createElement('figure');

  const img = document.createElement('img');
  img.src = pic.image.medium;
  img.alt = pic.title;

  const figcaption = document.createElement('figcaption');
  figcaption.textContent = pic.caption;

  figure.appendChild(img);
  figure.appendChild(figcaption);

  const p = document.createElement('p');
  p.textContent = pic.description;

  article.appendChild(h2);
  article.appendChild(figure);
  article.appendChild(p);

  section.appendChild(article);
}