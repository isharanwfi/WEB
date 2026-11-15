'use strict';

// Keep your own picArray from task 5 here. This is only a placeholder.
const picArray = [
  {
    title: 'Title 1',
    caption: 'Caption 1',
    description: 'Description 1',
    image: {
      large: 'https://picsum.photos/id/10/1200/900',
      medium: 'https://picsum.photos/id/10/320/240',
    },
  },
  {
    title: 'Title 2',
    caption: 'Caption 2',
    description: 'Description 2',
    image: {
      large: 'https://picsum.photos/id/20/1200/900',
      medium: 'https://picsum.photos/id/20/320/240',
    },
  },
  {
    title: 'Title 3',
    caption: 'Caption 3',
    description: 'Description 3',
    image: {
      large: 'https://picsum.photos/id/30/1200/900',
      medium: 'https://picsum.photos/id/30/320/240',
    },
  },
];

const container = document.querySelector('section');
const dialog = document.querySelector('dialog');
const modalImg = dialog.querySelector('img');
const closeButton = dialog.querySelector('span');

closeButton.addEventListener('click', function () {
  dialog.close();
});

for (const pic of picArray) {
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
  figure.append(img, figcaption);

  const p = document.createElement('p');
  p.textContent = pic.description;

  article.append(h2, figure, p);

  article.addEventListener('click', function () {
    modalImg.src = pic.image.large;
    modalImg.alt = pic.title;
    dialog.showModal();
  });

  container.appendChild(article);
}