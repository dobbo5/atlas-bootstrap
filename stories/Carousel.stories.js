const carousel = (args, { id }) => `<div id="${id}-carousel" class="carousel slide">
  <div class="carousel-inner bg-body-secondary rounded">
    ${['Plan', 'Build', 'Ship']
      .map((label, index) => `<div class="carousel-item${index === 0 ? ' active' : ''}"><p class="h4 text-center py-5 mb-0">${label}</p></div>`)
      .join('')}
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#${id}-carousel" data-bs-slide="prev"><span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Previous</span></button>
  <button class="carousel-control-next" type="button" data-bs-target="#${id}-carousel" data-bs-slide="next"><span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Next</span></button>
</div>`;

export default {
  title: 'Components/Carousel',
  tags: ['organism'],
  render: carousel,
};

export const Default = {};
