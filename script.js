const cover = document.getElementById("cover");
const invite = document.getElementById("invite");
const openButton = document.getElementById("openInvite");
const closeButton = document.getElementById("closeInvite");
const music = document.getElementById("music");
const soundHint = document.getElementById("soundHint");

function playMusic() {
  music.volume = 0.7;
  music.play().then(() => soundHint.classList.add("visible")).catch(() => {
    // Audible autoplay is commonly blocked until a visitor taps the bouquet.
  });
}

openButton.addEventListener("click", () => {
  playMusic();
  cover.classList.add("leaving");
  setTimeout(() => {
    cover.classList.add("hidden");
    invite.classList.remove("hidden");
    window.scrollTo({top:0,behavior:"smooth"});
  }, 280);
});

closeButton.addEventListener("click", () => {
  music.pause();
  music.currentTime = 0;
  invite.classList.add("hidden");
  cover.classList.remove("hidden","leaving");
  soundHint.classList.remove("visible");
  window.scrollTo({top:0,behavior:"smooth"});
});

const targetDate = new Date("2027-01-07T18:00:00+02:00").getTime();
const ids = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};
const countdownNote = document.getElementById("countdownNote");
const toArabicDigits = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

function updateCountdown() {
  const diff = targetDate - Date.now();
  if (diff <= 0) {
    Object.values(ids).forEach(el => el.textContent = "٠");
    countdownNote.textContent = "النهارده يوم فرحتنا.. مستنيينكم!";
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  ids.days.textContent = toArabicDigits(days);
  ids.hours.textContent = toArabicDigits(hours);
  ids.minutes.textContent = toArabicDigits(minutes);
  ids.seconds.textContent = toArabicDigits(seconds);
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Attempt once on load; if blocked, playback starts on the bouquet tap.
window.addEventListener("load", playMusic);
