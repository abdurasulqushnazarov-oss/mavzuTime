const currentTimeEl = document.getElementById("currentTime");
const secondsInput = document.getElementById("secondsInput");
const setBtn = document.getElementById("setBtn");
const myAudio = document.getElementById("myAudio");

let qolganSekund = 0;
let taymer = null;

// Sekundlarni 00:00:00 formatiga keltiruvchi funksiya
function vaqtniKorsat() {
  let hours = Math.floor(qolganSekund / 3600);
  let minutes = Math.floor((qolganSekund % 3600) / 60);
  let seconds = qolganSekund % 60;

  if (hours < 10) {
    hours = "0" + hours;
  }
  if (minutes < 10) {
    minutes = "0" + minutes;
  }
  if (seconds < 10) {
    seconds = "0" + seconds;
  }

  currentTimeEl.textContent = hours + ":" + minutes + ":" + seconds;
}

setBtn.addEventListener("click", () => {
  // Agar musiqa chalinayotgan bo'lsa, tugma bosilganda uni to'xtatish
  if (setBtn.textContent === "Stop") {
    myAudio.pause();
    myAudio.currentTime = 0;
    setBtn.textContent = "Start";
    secondsInput.value = "";
    currentTimeEl.textContent = "00:00:00";
    return;
  }

  // Oddiy start mantiqi
  if (secondsInput.value !== "") {
    qolganSekund = parseInt(secondsInput.value);
    vaqtniKorsat();

    taymer = setInterval(() => {
      qolganSekund = qolganSekund - 1;
      vaqtniKorsat();

      if (qolganSekund <= 0) {
        clearInterval(taymer);
        myAudio.play();
        setBtn.textContent = "Stop";
      }
    }, 1000);
  }
});
