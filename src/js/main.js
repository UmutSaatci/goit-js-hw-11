import iziToast from 'izitoast';

import SimpleLightbox from 'simplelightbox';

const searchForm = document.querySelector('.form-search');
const searchInput = document.querySelector('.form-input');
const gallery = document.querySelector('.gallery');
const loader = document.getElementById('loader');
const clear = document.querySelector(`.form-clear`);

const API_KEY = '56498857-093082d3f79dc0abc424cf2fd';
const BASE_URL = 'https://pixabay.com/api/';

let lightbox = new SimpleLightbox('.gallery a', {
  captionsData: 'alt',
  captionDelay: 250,
});

searchForm.addEventListener('submit', event => {
  event.preventDefault();

  const queryValue = searchInput.value.trim();

  if (!queryValue) {
    iziToast.warning({
      title: 'Warning',
      message: 'Please enter a search query!',
      position: 'topRight',
    });
    return;
  }

  gallery.innerHTML =
    '<p class="gallery-loading-text">Loading images, please wait...</p>';

  loader.classList.remove('is-hidden');

  const searchParams = new URLSearchParams({
    key: API_KEY,
    q: queryValue,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: 'true',
    per_page: 15,
  });

  const finalUrl = `${BASE_URL}?${searchParams.toString()}`;

  fetch(finalUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP hata kodu: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      loader.classList.add('is-hidden');

      searchForm.reset();

      if (data.hits.length === 0) {
        gallery.innerHTML = '';
        iziToast.error({
          title: 'Error',
          message:
            'Sorry, there are no images matching your search query. Please try again!',
          position: 'topRight',
        });
        return;
      }

      renderGallery(data.hits);
    })
    .catch(error => {
      loader.classList.add('is-hidden');
      gallery.innerHTML = '';
      searchForm.reset();

      iziToast.error({
        title: 'Error',
        message: `Bir sistem hatası oluştu: ${error.message}`,
        position: 'topRight',
      });
    });
});

function renderGallery(images) {
  const markup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => {
        return `
      <li class="card">
        <a class="card-link" href="${largeImageURL}">
          <img class="card-image" src="${webformatURL}" alt="${tags}" title="${tags}"/>
        </a>
        <ul class="card-stats">
          <li class="stat-item">
            <span class="stat-label">Likes</span>
            <span class="stat-value">${likes}</span>
          </li>
          <li class="stat-item">
            <span class="stat-label">Views</span>
            <span class="stat-value">${views}</span>
          </li>
          <li class="stat-item">
            <span class="stat-label">Comments</span>
            <span class="stat-value">${comments}</span>
          </li>
          <li class="stat-item">
            <span class="stat-label">Downloads</span>
            <span class="stat-value">${downloads}</span>
          </li>
        </ul>
      </li>
    `;
      }
    )
    .join('');

  gallery.innerHTML = markup;

  lightbox.refresh();
}
