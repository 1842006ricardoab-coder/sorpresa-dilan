// Fecha local de Colombia (UTC-5): 4 de diciembre de 2026 a las 00:00.
const unlockAt = new Date('2026-12-04T00:00:00-05:00').getTime();
const gate = document.getElementById('gate');
const surprise = document.getElementById('surprise');
const openGift = document.getElementById('openGift');
const countLabel = document.getElementById('countLabel');
const countdown = document.getElementById('countdown');
const privateNote = document.getElementById('privateNote');
let timer;
const previewMode = new URLSearchParams(window.location.search).has('preview');

function showUnlockedButton() {
  clearInterval(timer);
  countLabel.textContent = '¡Llegó tu día!';
  countdown.hidden = true;
  openGift.hidden = false;
  privateNote.textContent = '♡ Feliz cumpleaños, mi amor.';
}
function updateCountdown() {
  const remaining = unlockAt - Date.now();
  if (remaining <= 0) { showUnlockedButton(); return; }
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  document.getElementById('days').textContent = String(days).padStart(2,'0');
  document.getElementById('hours').textContent = String(hours).padStart(2,'0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2,'0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2,'0');
}
openGift.addEventListener('click', () => {
  gate.hidden = true;
  surprise.hidden = false;
  window.scrollTo({top:0, behavior:'instant'});
});
if (previewMode) {
  showUnlockedButton();
} else {
  updateCountdown();
  timer = setInterval(updateCountdown, 1000);
}

document.querySelectorAll('.reaction').forEach((button) => {
  button.addEventListener('click', () => {
    document.getElementById('reactionThanks').textContent = '¡Esa reacción me llegó hasta aquí! Te amo. ♡';
  });
});
