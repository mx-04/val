const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const answer = document.getElementById("answer");
const confettiRoot = document.getElementById("confetti");
const confettiBtn = document.getElementById("confettiBtn");
const buttons = document.querySelector(".buttons");
const iosToast = document.getElementById("iosToast");
const flashbang = document.getElementById("flashbang");
const iosReply = document.getElementById("iosReply");
let startTime = Date.now();

let dodgeCount = 0;
let accepted = false;

const placeButton = (button) => {
  const buttonBox = buttons.getBoundingClientRect();
  const maxX = buttonBox.width - button.offsetWidth;
  const maxY = buttonBox.height - button.offsetHeight;

  const nextX = Math.max(0, Math.random() * maxX);
  const nextY = Math.max(0, Math.random() * maxY);

  const spin = Math.random() * 16 - 8;
  button.style.transform = `translate(${nextX}px, ${nextY}px) rotate(${spin}deg)`;
};

const centerButtons = () => {
  const buttonBox = buttons.getBoundingClientRect();
  const gap = 18;
  const totalWidth = yesBtn.offsetWidth + noBtn.offsetWidth + gap;
  const startX = Math.max(0, (buttonBox.width - totalWidth) / 2);
  const centerY = (buttonBox.height - yesBtn.offsetHeight) / 2;

  yesBtn.style.transform = `translate(${startX}px, ${centerY}px)`;
  noBtn.style.transform = `translate(${startX + yesBtn.offsetWidth + gap}px, ${centerY}px)`;
};

const celebrate = () => {
  accepted = true;
  const elapsed = Date.now() - startTime;
  if (elapsed <= 5000) {
    answer.classList.remove("show");
    flashbang.classList.add("show");
    iosToast.classList.remove("show");
    setTimeout(() => {
      flashbang.classList.remove("show");
    }, 2000);
    return;
  }
  answer.classList.add("show");
  makeConfetti();
};

const makeConfetti = () => {
  confettiRoot.innerHTML = "";
  const count = 120;

  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("span");
    const size = Math.random() * 8 + 6;
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.width = `${size}px`;
    piece.style.height = `${size * 1.4}px`;
    piece.style.background = `hsl(${Math.random() * 360}, 80%, 70%)`;
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    confettiRoot.appendChild(piece);
  }
};

const dodge = () => {
  if (accepted) {
    return;
  }
  dodgeCount += 1;
  noBtn.classList.remove("mad");
  void noBtn.offsetWidth;
  noBtn.classList.add("mad");
  placeButton(noBtn);
};

const dodgeYes = () => {
  if (accepted) {
    return;
  }
  placeButton(yesBtn);
};

yesBtn.addEventListener("click", celebrate);
confettiBtn.addEventListener("click", makeConfetti);

noBtn.addEventListener("mouseenter", dodge);
noBtn.addEventListener("click", dodge);
yesBtn.addEventListener("mouseenter", dodgeYes);

window.addEventListener("load", () => {
  startTime = Date.now();
  centerButtons();
  setTimeout(() => {
    iosToast.classList.add("show");
  }, 600);
});

iosReply.addEventListener("click", () => {
  flashbang.classList.add("show", "flicker");
  flashbang.querySelector(".flashbang-popup").textContent =
    "BEANSSS GET FLASHBANGED";
  setTimeout(() => {
    flashbang.classList.remove("show", "flicker");
  }, 1800);
});

window.addEventListener("resize", () => {
  centerButtons();
});
