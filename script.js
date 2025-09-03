// Typing Effect

const roles = ["Web Developer", "Designer", "Tech Enthusiast"];

let roleIndex = 0, charIndex = 0;

const typingElement = document.querySelector(".typing");

function type() {

  if (charIndex < roles[roleIndex].length) {

    typingElement.textContent += roles[roleIndex][charIndex];

    charIndex++;

    setTimeout(type, 100);

  } else {

    setTimeout(erase, 2000);

  }

}

function erase() {

  if (charIndex > 0) {

    typingElement.textContent = roles[roleIndex].slice(0, charIndex - 1);

    charIndex--;

    setTimeout(erase, 50);

  } else {

    roleIndex = (roleIndex + 1) % roles.length;

    setTimeout(type, 500);

  }

}

document.addEventListener("DOMContentLoaded", () => {

  if (roles.length) type();

});

// Scroll Reveal Animation

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {

  for (let i = 0; i < reveals.length; i++) {

    const windowHeight = window.innerHeight;

    const revealTop = reveals[i].getBoundingClientRect().top;

    const revealPoint = 100;

    if (revealTop < windowHeight - revealPoint) {

      reveals[i].classList.add("active");

    }

  }

});

// Particles Background

const canvas = document.getElementById("particles");

const ctx = canvas.getContext("2d");

let particlesArray;

canvas.width = window.innerWidth;

canvas.height = window.innerHeight;

window.addEventListener("resize", () => {

  canvas.width = window.innerWidth;

  canvas.height = window.innerHeight;

  init();

});

class Particle {

  constructor(x, y, size, speedX, speedY) {

    this.x = x;

    this.y = y;

    this.size = size;

    this.speedX = speedX;

    this.speedY = speedY;

  }

  update() {

    this.x += this.speedX;

    this.y += this.speedY;

    if (this.size > 0.2) this.size -= 0.02;

  }

  draw() {

    ctx.fillStyle = "rgba(26,188,156,0.7)";

    ctx.beginPath();

    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

    ctx.fill();

  }

}

function init() {

  particlesArray = [];

  for (let i = 0; i < 100; i++) {

    const size = Math.random() * 5 + 1;

    const x = Math.random() * canvas.width;

    const y = Math.random() * canvas.height;

    const speedX = Math.random() * 1 - 0.5;

    const speedY = Math.random() * 1 - 0.5;

    particlesArray.push(new Particle(x, y, size, speedX, speedY));

  }

}

function animate() {

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < particlesArray.length; i++) {

    particlesArray[i].update();

    particlesArray[i].draw();

  }

  requestAnimationFrame(animate);

}

init();

animate();