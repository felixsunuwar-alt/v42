gsap.from(".hero h1", {
  y: 50,
  opacity: 0,
  duration: 1
});

gsap.from(".hero p", {
  y: 30,
  opacity: 0,
  duration: 1,
  delay: 0.3
});

gsap.from(".project-card", {
  opacity: 0,
  y: 40,
  duration: 0.8,
  stagger: 0.2,
  delay: 0.8
});

