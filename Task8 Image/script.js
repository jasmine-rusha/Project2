/* script.js - Image Slider with autoplay, dots, keyboard, and swipe */

const slider = document.querySelector('.slider');
const slides = document.querySelector('.slides');
const images = document.querySelectorAll('.slides img');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const dotsContainer = document.querySelector('.dots');

let currentIndex = 0;
let interval = null;
const slideCount = images.length;

/* ---------- Create dots ---------- */
images.forEach((_, index) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', `Slide ${index + 1}`);
  if (index === 0) dot.classList.add('active');
  dotsContainer.appendChild(dot);
});

/* ---------- Functions ---------- */
function updateSlider() {
  slides.style.transform = `translateX(-${currentIndex * 100}%)`;
  document.querySelectorAll('.dots button').forEach((dot, idx) => {
    dot.classList.toggle('active', idx === currentIndex);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slideCount;
  updateSlider();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slideCount) % slideCount;
  updateSlider();
}

function goToSlide(index) {
  currentIndex = index;
  updateSlider();
}

function startAutoPlay() {
  if (!interval) {
    interval = setInterval(nextSlide, 3000);
  }
}

function stopAutoPlay() {
  clearInterval(interval);
  interval = null;
}

/* ---------- Event Listeners ---------- */
nextBtn.addEventListener('click', () => {
  nextSlide();
  stopAutoPlay(); startAutoPlay();
});

prevBtn.addEventListener('click', () => {
  prevSlide();
  stopAutoPlay(); startAutoPlay();
});

dotsContainer.addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON') {
    const index = Array.from(dotsContainer.children).indexOf(e.target);
    goToSlide(index);
    stopAutoPlay(); startAutoPlay();
  }
});

slider.addEventListener('mouseenter', stopAutoPlay);
slider.addEventListener('mouseleave', startAutoPlay);

/* Keyboard navigation */
slider.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { nextSlide(); stopAutoPlay(); startAutoPlay(); }
  if (e.key === 'ArrowLeft') { prevSlide(); stopAutoPlay(); startAutoPlay(); }
});

/* Swipe support */
let startX = 0;
slider.addEventListener('touchstart', e => startX = e.touches[0].clientX);
slider.addEventListener('touchend', e => {
  const endX = e.changedTouches[0].clientX;
  if (endX - startX > 50) { prevSlide(); stopAutoPlay(); startAutoPlay(); }
  if (startX - endX > 50) { nextSlide(); stopAutoPlay(); startAutoPlay(); }
});

/* ---------- Init ---------- */
updateSlider();
startAutoPlay();
