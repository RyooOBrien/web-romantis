let currentPage = 0;
const pages = document.querySelectorAll(".page");
const dotsContainer = document.getElementById("dots");

pages.forEach((_, index) => {
  const dot = document.createElement("div");
  dot.className = "dot";

  if (index === 0) {
    dot.classList.add("active");
  }

  dot.onclick = () => goToPage(index);
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function updatePage() {
  pages.forEach((page, index) => {
    page.classList.toggle("active", index === currentPage);
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentPage);
  });

  startMusic();
}

function nextPage() {
  if (currentPage < pages.length - 1) {
    goToPage(currentPage + 1);
  }
}

function prevPage() {
  if (currentPage > 0) {
    goToPage(currentPage - 1);
  }
}

function goToPage(index) {
  currentPage = index;
  updatePage();

  if (currentPage === 0) {
    restartFlowerIntro();
  }
}

function showAnswer(type) {
  const yes = document.getElementById("answerYes");
  const later = document.getElementById("answerLater");

  yes.style.display = "none";
  later.style.display = "none";

  if (type === "yes") {
    yes.style.display = "block";
    createBigHearts();
  } else {
    later.style.display = "block";
  }
}

function startMusic() {
  const music = document.getElementById("music");

  if (!music) return;

  music.volume = 0.6;

  music.play().catch(() => {
    // Browser bisa memblokir autoplay.
    // Musik akan nyala setelah klik pertama.
  });
}

window.addEventListener("load", () => {
  updatePage();
  restartFlowerIntro();
});

document.addEventListener(
  "click",
  () => {
    startMusic();
  },
  { once: true }
);

document.addEventListener(
  "touchstart",
  () => {
    startMusic();
  },
  { once: true }
);

/* ===================== */
/* EFEK TULISAN DIKETIK */
/* ===================== */

function typeWriter(element, text, speed = 60, callback = null) {
  if (!element) return;

  element.textContent = "";
  element.classList.remove("done");

  let i = 0;

  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    } else {
      element.classList.add("done");

      if (callback) {
        callback();
      }
    }
  }

  typing();
}

function restartFlowerIntro() {
  const garden = document.getElementById("garden");
  const title = document.querySelector(".typing-title");
  const text = document.querySelector(".typing-text");
  const btn = document.getElementById("flowerBtn");

  if (!garden || !title || !text || !btn) return;

  garden.classList.remove("animate");
  void garden.offsetWidth;
  garden.classList.add("animate");

  title.textContent = "";
  text.textContent = "";

  title.classList.remove("done");
  text.classList.remove("done");
  btn.classList.remove("show");

  const titleText = title.getAttribute("data-text");
  const bodyText = text.getAttribute("data-text");

  setTimeout(() => {
    typeWriter(title, titleText, 75, () => {
      setTimeout(() => {
        typeWriter(text, bodyText, 42, () => {
          setTimeout(() => {
            btn.classList.add("show");
          }, 250);
        });
      }, 250);
    });
  }, 3400);
}

/* ===================== */
/* EFEK HATI JATUH */
/* ===================== */

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";
  heart.style.fontSize = Math.random() * 16 + 12 + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

function createBigHearts() {
  for (let i = 0; i < 35; i++) {
    setTimeout(createHeart, i * 80);
  }
}

setInterval(createHeart, 650);

/* ===================== */
/* EFEK KELOPAK JATUH */
/* ===================== */

function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal-fall");
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = Math.random() * 3 + 6 + "s";
  petal.style.opacity = (Math.random() * 0.4 + 0.5).toString();

  document.body.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 10000);
}

setInterval(createPetal, 900);

/* ===================== */
/* KEYBOARD KANAN / KIRI */
/* ===================== */

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") nextPage();
  if (event.key === "ArrowLeft") prevPage();
});
const noBtn = document.getElementById("noBtn");

function moveNoButton() {
  if (!noBtn) return;

  const box = noBtn.closest(".card-box");
  if (!box) return;

  const boxWidth = box.clientWidth;
  const boxHeight = box.clientHeight;

  const btnWidth = noBtn.offsetWidth;
  const btnHeight = noBtn.offsetHeight;

  const safePadding = 18;

  const maxX = boxWidth - btnWidth - safePadding;
  const maxY = boxHeight - btnHeight - safePadding;

  const randomX = safePadding + Math.random() * Math.max(0, maxX - safePadding);
  const randomY = safePadding + Math.random() * Math.max(0, maxY - safePadding);

  noBtn.style.position = "absolute";
  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
  noBtn.style.zIndex = "20";
  noBtn.textContent = "Eits, jangan dulu 😭";
}

if (noBtn) {
  noBtn.addEventListener("mouseenter", moveNoButton);

  noBtn.addEventListener("touchstart", (event) => {
    event.preventDefault();
    moveNoButton();
  });

  noBtn.addEventListener("click", (event) => {
    event.preventDefault();
    moveNoButton();
  });
}

if (noBtn) {
  noBtn.addEventListener("mouseenter", moveNoButton);

  noBtn.addEventListener("touchstart", (event) => {
    event.preventDefault();
    moveNoButton();
  });

  noBtn.addEventListener("click", (event) => {
    event.preventDefault();
    moveNoButton();
  });
}
function openYesPage() {
  createBigHearts();

  const yesPage = document.getElementById("yesPage");
  const yesPageIndex = Array.from(pages).indexOf(yesPage);

  if (yesPageIndex !== -1) {
    goToPage(yesPageIndex);
  }
}