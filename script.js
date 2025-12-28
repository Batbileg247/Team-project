const heroImages = document.getElementById("hero");
const natsoImages = document.getElementById("natso");
const audio = document.getElementById("bg-audio");
const teachersGoldenWords = document.getElementById("teachersGoldenWords");
const clickSound = new Audio("./talkingSound.mp3")
const start = document.getElementById("start-btn");
const startPage = document.getElementById("startPage");

clickSound.preload = "auto";

// start.addEventListener("click",(event) => {
//   if (event.target.tagName === "BUTTON" || event.target.closest("button")) {
//     clickSound.currentTime = 0;
//     clickSound.play();
//     heroImages.classList.add("animation-hero");
//     natsoImages.classList.add("animation-natso");
//     teachersGoldenWords.classList.remove("text-animation");
//     void teachersGoldenWords.offsetWidth;
//     teachersGoldenWords.classList.add("text-animation");
//     startPage.classList.add("hide");
//     setTimeout(() => {
//       clickSound.pause();
//       clickSound.currentTime = 0;
//       heroImages.classList.remove("animation-hero");
//       natsoImages.classList.remove("animation-natso");
//     }, 1000);
//   }
// })

document.addEventListener("click", (event) => {
  if (event.target.tagName === "BUTTON" || event.target.closest("button")) {
    clickSound.currentTime = 0;
    clickSound.play();
    heroImages.classList.add("animation-hero");
    natsoImages.classList.add("animation-natso");
    teachersGoldenWords.classList.remove("text-animation");
    void teachersGoldenWords.offsetWidth;
    teachersGoldenWords.classList.add("text-animation");
    startPage.classList.add("hide");
    setTimeout(() => {
      clickSound.pause();
      clickSound.currentTime = 0;
      heroImages.classList.remove("animation-hero");
      natsoImages.classList.remove("animation-natso");
    }, 1000);
  }
});

