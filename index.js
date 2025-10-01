let min = 0;
let sec = 0;
let tens = 0;
let interval;

const minElem = document.getElementById('min');
const secElem = document.getElementById('second');
const tensElem = document.getElementById('tens');

const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');





function format(n) {
  return n < 10 ? '0' + n : n;
}






function updateDisplay() {
  minElem.textContent = format(min) + ":";
  secElem.textContent = format(sec) + ":";
  tensElem.textContent = format(tens);
}




startBtn.onclick = function () {
  clearInterval(interval);
  interval = setInterval(startTimer, 10);
};




function startTimer() {
  tens++;
  if (tens > 99) {
    tens = 0;
    sec++;
  }
  if (sec > 59) {
    sec = 0;
    min++;
  }
  updateDisplay();
}





stopBtn.onclick = function () {
  clearInterval(interval);
};





resetBtn.onclick = function () {
  clearInterval(interval);
  min = 0;
  sec = 0;
  tens = 0;
  updateDisplay();
};
