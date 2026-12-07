// 08_DOMトラバーサルとイベント委譲
console.log("practice01 ready");

// 練習
const memoBtns = document.querySelectorAll(".memo-btn");

for (let i = 0; i < memoBtns.length; i++) {
  memoBtns[i].addEventListener("click", () => {
    memoBtns[i].parentElement.classList.toggle("is-active");
    memoBtns[i].nextElementSibling.classList.toggle("is-visible");
  });
}

const faqQuestion = document.querySelectorAll(".faq-question");

for (let i = 0; i < faqQuestion.length; i++) {
  faqQuestion[i].addEventListener("click", () => {
    faqQuestion[i].closest(".faq-item").classList.toggle("is-open");
    // faqQuestion[i].parentElement.classList.toggle("is-open");
  });
}
