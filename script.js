// ================= BURGER =================
const burger = document.getElementById("burger");
const navLinks = document.getElementById("nav-links");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  burger.classList.toggle("active");
});

// AUTO CLOSE BURGER
document.querySelectorAll("#nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    burger.classList.remove("active");
  });
});


// ================= TYPING FUNCTION =================
function typeEffect(element){
  const text = element.getAttribute("data-text");
  let i = 0;
  element.innerHTML = "";

  function typing(){
    if(i < text.length){
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, 40);
    } else {
      element.innerHTML += "<span class='cursor'>|</span>";
    }
  }

  typing();
}


// ================= SCROLL + REVERSE ANIMATION =================
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

  sections.forEach(sec => {
    const top = window.scrollY;
    const offset = sec.offsetTop - 250;
    const height = sec.offsetHeight;

    if(top >= offset && top < offset + height){

      // MUNCUL
      sec.classList.add("show");

      const title = sec.querySelector(".typing");
      if(title && !title.classList.contains("active-typing")){
        typeEffect(title);
        title.classList.add("active-typing");
      }

    } else {

      // HILANG SAAT SCROLL BALIK
      sec.classList.remove("show");

      const title = sec.querySelector(".typing");
      if(title){
        title.classList.remove("active-typing");
        title.innerHTML = "";
      }

    }

  });

});


// ================= FAKE LOGIN =================
const progress = document.querySelector(".loading-progress");
const statusText = document.getElementById("loading-status");
const loader = document.getElementById("loader");

let load = 0;

const fakeLoad = setInterval(() => {

  load += Math.floor(Math.random() * 10);

  if(load >= 100){
    load = 100;
    progress.style.width = load + "%";
    statusText.innerText = "Connected ✔";

    setTimeout(() => {

      loader.style.opacity = "0";
      loader.style.transition = "1s";

      setTimeout(() => {
        loader.style.display = "none";

        // 🔥 START BERANDA SETELAH LOADER HILANG
        const first = document.querySelector("#beranda");
        first.classList.add("show");

        const firstTitle = first.querySelector(".typing");
        typeEffect(firstTitle);
        firstTitle.classList.add("active-typing");

      }, 1000);

    }, 800);

    clearInterval(fakeLoad);

  } else {
    progress.style.width = load + "%";
    statusText.innerText = "Loading... " + load + "%";
  }

}, 200);

const bars = document.querySelectorAll(".bar-fill");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {

      const value = parseInt(entry.target.getAttribute("data-value"));
      const max = 32; // total siswa
      const percent = (value / max) * 100;

      entry.target.style.height = percent + "%";

      let start = 0;
      const number = entry.target.querySelector(".number");

      const counter = setInterval(() => {
        if (start < value) {
          start++;
          number.innerText = start;
        } else {
          clearInterval(counter);
        }
      }, 30);
    }
  });
});

bars.forEach(bar => {
  observer.observe(bar);
});

const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let index = 0;

function showSlide(i) {
  if (i < 0) index = images.length - 1;
  else if (i >= images.length) index = 0;
  else index = i;

  slides.style.transform = `translateX(-${index * 100}%)`;
}

next.addEventListener("click", () => showSlide(index + 1));
prev.addEventListener("click", () => showSlide(index - 1));

const galleryImages = document.querySelectorAll(".slides img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");

let currentIndex = 0;

function showLightbox(index) {
  currentIndex = index;
  lightbox.style.display = "flex";
  lightboxImg.src = galleryImages[currentIndex].src;
}

galleryImages.forEach((img, index) => {
  img.addEventListener("click", () => showLightbox(index));
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  lightboxImg.src = galleryImages[currentIndex].src;
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  lightboxImg.src = galleryImages[currentIndex].src;
});

const musicButton = document.getElementById("music-button");
const bgMusic = document.getElementById("bg-music");
let isPlaying = false;

musicButton.addEventListener("click", () => {
  if (!isPlaying) {
    bgMusic.play();
    musicButton.innerText = "⏸️"; // ganti ikon jadi pause
  } else {
    bgMusic.pause();
    musicButton.innerText = "▶️"; // ganti ikon jadi play
  }
  isPlaying = !isPlaying;
});