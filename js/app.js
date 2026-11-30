const titleEl = document.querySelector(".title");
const numEl = document.querySelector(".num");
const menWrapper = document.querySelector(".menu-wrapper");
const clockEl = document.querySelector(".clock-container");
const timerEl = document.querySelector(".timer-container");
const secundEl = document.querySelector(".sekund-container");

//sekundomer
const startBtn = document.querySelector(".start-btn");
const secundWrapper = document.querySelector(".sekund-wrapper");
console.log(secundWrapper);

let now = new Date();

setInterval(() => {
  let now = new Date();
  let hour = String(now.getHours()).padStart(2, "0");
  let min = String(now.getMinutes()).padStart(2, "0");
  let sekund = String(now.getSeconds()).padStart(2, "0");
  let year = now.getFullYear();
  let month = now.getMonth();
  let day = now.getDay();
  //   dateEl.textContent = `${year}/${month}/${day}`;
  numEl.textContent = `${hour}:${min}:${sekund}`;
}, 1000);

// print Menu
function menuControl() {
  menWrapper.innerHTML = `
    <div  data-name = "alarm" class="alarm menu-border">
    <img  class="size" src="./image/budilnik.svg" alt="alarm" />
    </div>
    <div  data-name = "clock" class="clock menu-border active">
    <img class="size" src="./image/clock.svg" alt="clock" />
    </div>
    <div  data-name = "timer" class="timer menu-border">
    <img class="size" src="./image/timer.svg" alt="timer" />
    </div>
    <div  data-name = "sekundomer" class="sekundomer menu-border">
    <img class="size" src="./image/sekundomer.svg" alt="sekundomer" />
    </div>
    </div>
    `;
}
menuControl();

const menuBtn = document.querySelectorAll(".menu-border");
const clock = document.querySelector(".clock");
const title = document.querySelector(".title");

clock.classList.add("active");
timerEl.classList.add("hidden");
secundEl.classList.add("hidden");

//  bo'limlarni almashtirish
function controlMenu(element, menuName) {
  menuBtn.forEach((item) => item.classList.remove("active"));
  element.classList.add("active");

  title.textContent = menuName.charAt(0).toUpperCase() + menuName.slice(1);
  if (title.textContent == "Timer") {
    clockEl.classList.add("hidden");
    secundEl.classList.add("hidden");
    timerEl.classList.remove("hidden");
  }
  if (title.textContent == "Clock") {
    timerEl.classList.add("hidden");
    secundEl.classList.add("hidden");
    clockEl.classList.remove("hidden");
  }
  if (title.textContent == "Sekundomer") {
    clockEl.classList.add("hidden");
    timerEl.classList.add("hidden");
    secundEl.classList.remove("hidden");
  }
}

menuBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    const TapMenu = btn.dataset.name;
    controlMenu(btn, TapMenu);
  });
});

// Sekundomer

let s_hour = 0;
let s_min = 0;
let s_sec = 0;
function printSekundomer() {
  setInterval(() => {
    s_sec++;
    if (s_sec == 59) {
      s_min++;
      s_sec = 0;
    }
    if (s_min == 59) {
      s_hour++;
      s_min = 0;
      s_sec = 0;
    }
    let sekund = "";
    sekund += `
          <p class="s_hour">${String(s_hour).padStart(2, "0")}:</p>
            <p class="s_min">${String(s_min).padStart(2, "0")}:</p>
            <p class="s_secund">${String(s_sec).padStart(2, "0")}</p>
          `;
    secundWrapper.innerHTML = sekund;
  }, 1000);
}

startBtn.addEventListener("click", (e) => {
  printSekundomer();
});
