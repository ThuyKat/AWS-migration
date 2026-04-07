let current = 1;
const total = document.querySelectorAll('.slide').length;
const dotsContainer = document.getElementById('dots');
const counter = document.getElementById('counter');
for (let i = 1; i <= total; i++) {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 1 ? ' active' : ''); //dot active
  dot.onclick = () => goToSlide(i); //user click on dot, trigger go to slide. Each dot is associated with a slide
  dotsContainer.appendChild(dot);
}
//EVENT LISTENERS
//when user press down forward/backward on keyboard
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === ' ') {
    e.preventDefault();
    changeSlide(1);
  }
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    changeSlide(-1);
  }
});
//when user swipe on screen/touch pad
let touchStartX = 0;
document.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
});
document.addEventListener('touchend', (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) changeSlide(diff > 0 ? 1 : -1);
});

document.addEventListener('mousemove', (e) => {
  const spotlight = document.querySelector('.mouse-spotlight'); //track the cursor with a soft radial gradiaent
  if (spotlight)
    spotlight.style.background = `radial-gradient(100px circle at ${e.clientX}px ${e.clientY}px, rgba(255, 220, 120, 0.35) 0%, rgba(255, 200, 80, 0.2) 50%, transparent 90%)`;
});

// TRIGGERED FUNCTION
function changeSlide(dir) {
  // when user click on forward symbol, each click is either changeSlide(1) or changeSlide(-1)
  let next = current + dir;
  if (next < 1) next = total;
  if (next > total) next = 1;
  goToSlide(next);
}

function goToSlide(n) {
  const prev = document.querySelector('.slide.active');
  const next = document.querySelector(`.slide[data-slide="${n}"]`);
  if (prev) prev.classList.remove('active');
  if (next) {
    next.classList.add('active');
    animateSlide(next);
  }
  current = n;
  updateNav(); // update page number
}

function updateNav() {
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i + 1 === current);
  });
  counter.textContent = current + ' / ' + total;
}

function animateSlide(slide) {
  //elements on active slide slowly reveal to user
  slide.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transition = 'none';
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.offsetHeight;
    const delay = i * 0.08;
    el.style.transition = `opacity 0.35s ease ${delay}s, transform 0.35s ease ${delay}s`;
    el.style.opacity = '1';
    el.style.transform = 'translateY(0px)';
  });
}

try {
  animateSlide(document.querySelector('.slide.active'));
} catch (e) {
  console.warn(e);
}
