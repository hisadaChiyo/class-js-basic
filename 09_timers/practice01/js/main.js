console.log("1. 処理を開始します");

// 2秒後（2000ミリ秒後）に実行する予約だけを行う
// setTimeout(() => {
//   console.log("2. 2秒経過しました");
// }, 2000);

// console.log("3. 次の処理へ進みます");

setTimeout(() => {
  console.log("3秒");
}, 3000);

// 演習1
const copyBtn = document.getElementById("copy-btn");
let copyTimerId = null;

copyBtn.addEventListener("click", () => {
  if (copyTimerId != null) {
    clearTimeout(copyTimerId);
  }
  copyTimerId = setTimeout(() => {
    copyBtn.textContent = `URLをコピー`;
    copyBtn.classList.remove(`is-copied`);
    copyTimerId = null;
  }, 2000);

  copyBtn.textContent = `コピーしました`;
  copyBtn.classList.add(`is-copied`);
});

// 演習2
const counterDisplay = document.getElementById("counter-display");
const counterStartBtn = document.getElementById("counter-start-btn");

let count = 0;

counterStartBtn.addEventListener("click", () => {
  setInterval(() => {
    count++;
    counterDisplay.textContent = `現在のカウント：${count}`;
  }, 1000);
});

const timeId = setInterval(() => {
  console.log("実行");
}, 1000);

console.log(timeId);
clearInterval(timeId);

// 演習3
const saveBtn = document.getElementById("save-btn");
const toast = document.getElementById("toast");

let toastTimerId = null;

saveBtn.addEventListener("click", () => {
  if (toastTimerId !== null) {
    clearTimeout(toastTimerId);
  }

  toast.classList.add("is-visible");

  toastTimerId = setTimeout(() => {
    toast.classList.remove("is-visible");
    toastTimerId = null;
  }, 3000);
});

// 演習4
const timerDisplay = document.getElementById("timer-display");
const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");
const resetBtn = document.getElementById("reset-btn");

let stopwatchId = null;
let seconds = 0;

const stopTimer = () => {
  if (stopwatchId !== null) {
    clearInterval(stopwatchId);
    stopwatchId = null;
  }
};
// スタートボタン
startBtn.addEventListener("click", () => {
  if (stopwatchId !== null) {
    return;
  }

  stopwatchId = setInterval(() => {
    seconds++;
    timerDisplay.textContent = seconds;
  }, 1000);
});

// ストップボタン
stopBtn.addEventListener("click", () => {
  stopTimer();
});

// リセットボタン
resetBtn.addEventListener("click", () => {
  stopTimer();
  seconds = 0;
  timerDisplay.textContent = seconds;
});
