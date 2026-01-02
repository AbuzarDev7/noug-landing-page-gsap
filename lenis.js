// Initialize Lenis
const lenis = new Lenis({
    duration:6
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

