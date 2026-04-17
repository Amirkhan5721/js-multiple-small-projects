const openModelBtn = document.querySelector("#openModel");
const modelElement = document.querySelector(".model");
const modelContentElement = modelElement.querySelector(".model__content");

openModelBtn.addEventListener("click", () => {
  modelElement.classList.add('open');
});

modelContentElement.addEventListener('click', () => {
  modelElement.classList.remove('open');
})