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
  if (".is-liked") {
    let likeCount = 0;
    likeCount++;
    likeBtn.textContent = "♥ いいね済み";
  } else {
    let likeCount = 0;
    likeCount--;
    likeBtn.textContent = "♡ いいねする";
  }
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
const point = points++;
pointDisplay = `現在のポイント：${point}pt`;
// ==================================================

// ==================================================
// 【課題3】パスワードの表示・非表示切替（単元4：属性操作）
// ==================================================
const passwordInput = document.getElementById("password-input");
const togglePwBtn = document.getElementById("toggle-pw-btn");

togglePwBtn.addEventListener("click", () => {
  // 3. 現在の type 属性の値を取得
  const currentType = passwordInput.getAttribute("type");

  // 4. if文で条件分岐
  if (currentType === "password") {
    // パスワードが見えるようにする
    passwordInput.setAttribute("type", "text");
    togglePwBtn.textContent = "非表示";
    togglePwBtn.classList.add("is-active");
  } else {
    // パスワードを隠す（伏せ字に戻す）
    passwordInput.setAttribute("type", "password");
    togglePwBtn.textContent = "表示";
    togglePwBtn.classList.remove("is-active");
  }
});
// ==================================================
// 【課題4】持ち物リストの追加・表示（単元5：配列とfor文）
// ==================================================

// ==================================================
// 【課題5】サイズ選択の排他制御（単元5：querySelectorAll）
// ==================================================
