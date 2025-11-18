// playlist = {
//   'song_1': 'song/005.mp3',
// }

var play = document.getElementById("play");
var music = document.querySelector("audio");
const img = document.getElementById("123");
var extra = document.getElementById("extra");
var playPaushBtn = document.getElementById("playPaushBtn");

var extraSecond = document.getElementById("extraSecond");
var playPaushBtnSecond = document.getElementById("playPaushBtnSecond");
var playSecond = document.getElementById("playSecond");


//img.classList.add("anime");
extra.classList.add("pulse")
extraSecond.classList.add("pulse")


play.classList.replace('bi-pause-circle', 'bi-play-circle');
playSecond.classList.replace('bi-pause-circle', 'bi-play-circle');



//for pause to play btn
let isplaying = false;
const pausemusic = () => {
  isplaying = false;
  music.pause();
  play.classList.replace('bi-pause-circle', 'bi-play-circle');
  playSecond.classList.replace('bi-pause-circle', 'bi-play-circle');
  //img.classList.remove("anime");
  extra.classList.remove("pulse");
  extraSecond.classList.remove("pulse");
};

//for play to payse btn
const playmusic = () => {
  isplaying = true;
  music.play();
  play.classList.replace('bi-play-circle', 'bi-pause-circle');
  playSecond.classList.replace('bi-play-circle', 'bi-pause-circle');
  //img.classList.add("anime");
  extra.classList.add("pulse");
  extraSecond.classList.add("pulse");
};

playPaushBtn.addEventListener('click', () => {
  if (isplaying == true) {
    pausemusic();
  }
  else {
    playmusic();
  }
}
);

playPaushBtnSecond.addEventListener('click', () => {
  if (isplaying == true) {
    pausemusic();
  }
  else {
    playmusic();
  }
}
);

setTimeout(function() {
  playPaushBtn.click();
  playmusic();
}, 6000);

document.addEventListener("click", () => {
    music.muted = false;
    music.play();
}, { once: true });


// Check();

window.onload = function () {
  playmusic();
}

// window.scroll = function () {
//   playmusic();
// }


window.onpause = function () {
  pausemusic();
}

window.onclose = function () {
  pausemusic();
}



$(document).ready(function () {
  $('.slick').slick({
    dots: false,
    infinite: true,
    autoplay: true,
    speed: 50,
    fade: true,
    prevArrow: false,
    nextArrow: false,
    cssEase: 'linear'
  });
});

$(document).ready(function () {
  $('.slick2').slick({
    dots: false,
    infinite: true,
    autoplay: true,
    speed: 100,
    fade: true,
    prevArrow: false,
    nextArrow: false,
    cssEase: 'linear'
  });
});


// PROGRESSBAR

let processScroll = () => {
  let docElem = document.documentElement,
    docBody = document.body,
    scrollTop = docElem["scrollTop"] || docBody["scrollTop"],
    scrollBottom = (docElem["scrollHeight"] || docBody["scrollHeight"]) - window.innerHeight,
    scrollPercent = scrollTop / scrollBottom * 100 + "%";

  document.getElementById("progress-bar").style.setProperty("--scrollAmount", scrollPercent);
}


document.addEventListener("scroll", processScroll);

//countdown script
// Get HTML elements
let days = document.getElementById('days');
let hours = document.getElementById('hours');
let minutes = document.getElementById('minutes');
let seconds = document.getElementById('seconds');

let dd = document.getElementById('dd');
let hh = document.getElementById('hh');
let mm = document.getElementById('mm');
let ss = document.getElementById('ss');

let day = 14;
let month = 12; // December

// Calculate next marriage day
function getNextDate() {
    let now = new Date();
    let target = new Date(now.getFullYear(), month - 1, day);

    // If today's date has passed, use next year
    if (now > target) {
        target = new Date(now.getFullYear() + 1, month - 1, day);
    }

    return target;
}

let targetDate = getNextDate();

setInterval(function () {

    let now = new Date();
    let distance = targetDate - now;

    let d = Math.floor(distance / (1000 * 60 * 60 * 24));
    let h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    let s = Math.floor((distance % (1000 * 60)) / 1000);

    days.innerHTML = `${d}<br><span>Days</span>`;
    hours.innerHTML = `${h}<br><span>Hours</span>`;
    minutes.innerHTML = `${m}<br><span>Minutes</span>`;
    seconds.innerHTML = `${s}<br><span>Seconds</span>`;

    // svg circle animation
    dd.style.strokeDashoffset = 190 - (190 * d) / 30;
    hh.style.strokeDashoffset = 190 - (190 * h) / 24;
    mm.style.strokeDashoffset = 190 - (190 * m) / 60;
    ss.style.strokeDashoffset = 190 - (190 * s) / 60;

    // finished
    if (distance < 0) {
        document.querySelector('.text').innerText = "Happy Anniversary!";
    }

}, 1000);

