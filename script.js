const cursor = document.querySelector(".cursor-glow");
const canvas = document.getElementById("ripple-canvas");
const ctx = canvas.getContext("2d");

let ripples = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

  ripples.push({
    x: e.clientX,
    y: e.clientY,
    radius: 0,
    alpha: 0.35
  });
});

function animateRipples() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ripples.forEach((ripple, index) => {
    ripple.radius += 2.5;
    ripple.alpha -= 0.01;

    ctx.beginPath();
    ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(180, 230, 255, ${ripple.alpha})`;
    ctx.lineWidth = 2;
    ctx.stroke();

    if (ripple.alpha <= 0) {
      ripples.splice(index, 1);
    }
  });

  requestAnimationFrame(animateRipples);
}

//animateRipples();

const portal = document.querySelector(".portal-transition");
const hero = document.querySelector(".hero");
const heroContent = document.querySelector(".hero-content");
const spaceSection = document.querySelector(".space-section");

let targetProgress = 0;
let currentProgress = 0;

function animatePortal() {
  currentProgress += (targetProgress - currentProgress) * 0.12;

  const eased = 1 - Math.pow(1 - currentProgress, 3);
  const maxRadius = Math.hypot(window.innerWidth, window.innerHeight);
  const radius = 50 + eased * maxRadius;

  const portalBox = portal.getBoundingClientRect();
const portalCenterX = portalBox.left + portalBox.width / 2;
const portalCenterY = portalBox.top + portalBox.height / 2;

spaceSection.style.clipPath = `circle(${radius}px at ${portalCenterX}px ${portalCenterY}px)`;

  hero.style.opacity = 1 - Math.max((eased - 0.88) / 0.12, 0);
  document.querySelector(".stats-grid").style.opacity =
    eased > 0.78 ? (eased - 0.78) / 0.22 : 0;

  requestAnimationFrame(animatePortal);
}

window.addEventListener("scroll", () => {
  targetProgress = Math.min(window.scrollY / 700, 1);
});

animatePortal();

// ============================================
// ABOUT PANEL open/close
// ============================================
const aboutBtn = document.querySelector("#aboutBtn");
const aboutPanel = document.querySelector("#aboutPanel");
const aboutClose = document.querySelector("#aboutClose");

function openAbout() {
  aboutPanel.classList.add("is-open");
  document.body.style.overflow = "hidden"; // freeze background scroll while panel is open
}

function closeAbout() {
  aboutPanel.classList.remove("is-open");
  document.body.style.overflow = "";
}

aboutBtn.addEventListener("click", openAbout);
aboutClose.addEventListener("click", closeAbout);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAbout();
});