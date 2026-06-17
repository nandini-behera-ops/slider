let slides = document.querySelectorAll(".slide");
slides.forEach((slide, i) => {
  slide.style.left = `${i * 100}%`;
});
let count = 0;

const slideImage = () => {
  slides.forEach((slide) => {
    slide.style.transform = `translateX(-${count * 100}%)`;
  });
};
const goPrev = () => {
  count = (count - 1 + slides.length) % slides.length;
  slideImage();
};

const goNext = () => {
  count = (count + 1) % slides.length;
  slideImage();
};
