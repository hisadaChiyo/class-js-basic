// 13_中間総合演習（前半）
console.log("practice01 ready");

// ==================================================
// 【課題1】いいねボタンとカウント表示（単元1・2・3）

const likeBtn = document.getElementById("like-btn");
const likeStatus = document.getElementById("like-status");
const statusText = (cunt) => {};
likeBtn.classList.toggle(".is-liked");

likeCount = 0;

likeBtn.addEventListener("click", () => {
  const isLiked = likeBtn.classList.toggle("is-liked");

  ((likeBtn.textContent = "♥ いいね済み"), "♡ いいねする");
  likeStatus.textContent = `現在のいいね数：${likeCount}件`;
});

// ==================================================

// ==================================================
// 【課題2】ポイントに応じた会員ランク判定（単元4：if文）
const pointDisplay = document.getElementById("point-display");
const rankBadge = document.getElementById("rank-badge");
const addPointBtn = document.getElementById("add-point-btn");
const resetPointBtn = document.getElementById("reset-point-btn");

let points = 0;
addPointBtn.addEventListener("click", () => {
  points += 15;
  pointDisplay.textContent = `現在のポイント：${points}pt`;
  rankBadge.classList.remove("is-silver", "is-gold");
  if (points >= 60) {
    rankBadge.textContent = "ゴールド会員";
    rankBadge.classList.add("is-gold");
  } else if (points >= 30) {
    rankBadge.textContent = "シルバー会員";
    rankBadge.classList.add("is-silver");
  } else {
    rankBadge.textContent = "ブロンズ会員";
  }
});

resetPointBtn.addEventListener("click", () => {
  points = 0;
  pointDisplay.textContent = "現在のポイント：0pt";
  rankBadge.textContent = "ブロンズ会員";
  rankBadge.classList.remove("is-silver", "is-gold");
});
// ==================================================

// ==================================================
// 【課題3】パスワードの表示・非表示切替（単元4：属性操作）
// ==================================================
const passwordInput = document.getElementById("password-input");
const togglePwBtn = document.getElementById("toggle-pw-btn");

togglePwBtn.addEventListener("click", () => {
  const currentType = passwordInput.getAttribute("type");

  if (currentType === "password") {
    passwordInput.setAttribute("type", "text");
    togglePwBtn.textContent = "非表示";
    togglePwBtn.classList.add("is-active");
  } else {
    passwordInput.setAttribute("type", "password");
    togglePwBtn.textContent = "表示";
    togglePwBtn.classList.remove("is-active");
  }
});
// ==================================================
// 【課題4】持ち物リストの追加・表示（単元5：配列とfor文）
// ==================================================

const itemInput = document.getElementById("item-input");
const addItemBtn = document.getElementById("add-item-btn");
const itemList = document.getElementById("item-list");

addItemBtn.addEventListener("click", () => {
  const itemInput = itemList.value;
  if (itemList !== "") {
    steps.push(itemList);
    itemInput.value = "";
    console.log(steps);
  }
});
// ==================================================
// 【課題5】サイズ選択の排他制御（単元5：querySelectorAll）
// ==================================================
const sizeBtn = document.querySelectorAll("sizeBtn");
const sizsResult = document.querySelectorAll("size-result");
for (let i = 0; i < sizeBtn.length; i++) {
  sizeBtn[i].addEventListener(`click`, () => {
    for (let j = 0; j < sizeBtn.length; j++) {
      sizeBtn[j].classList.remove(`is-active`);
      sizsResult[j].classList.remove(`is-active`);
    }
    sizeBtn[i].classList.add(`is-active`);
    sizsResult[i].classList.add(`is-active`);

    sizsResult.textContent = `選択中のサイズ：${size}`;
  });
}
