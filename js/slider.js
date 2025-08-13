const track = document.querySelector('.slider-track');
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.querySelector('.dots');
const prevBtn = document.querySelector('.arrow.left');
const nextBtn = document.querySelector('.arrow.right');

let index = 0;
const slideWidth = slides[0].offsetWidth + 20; // slide + margin

const updateDots = () => {
  dotsContainer.innerHTML = '';
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === index) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });
};

const goToSlide = (i) => {
  index = i;
  track.style.transform = `translateX(-${slideWidth * index}px)`;
  updateDots();
};

const nextSlide = () => {
  index = (index + 1) % slides.length;
  goToSlide(index);
};

const prevSlide = () => {
  index = (index - 1 + slides.length) % slides.length;
  goToSlide(index);
};

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

window.addEventListener('resize', () => {
  goToSlide(index); // Adjust slide width on resize
});

updateDots();