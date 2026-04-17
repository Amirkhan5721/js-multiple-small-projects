const userInput = document.querySelector("#user-input");
const form = document.querySelector("form");
let results = document.querySelector(".results");
let allGuesses = document.querySelector(".all-guesses");
const startGameBtn = document.querySelector("#startGame");
const submitBtn = document.querySelector("#submitBtn");

//All code set in one function 
function guessingGame() {

//without naming function and not want to calling function is called invoked function 
  // (function(){
  const allGuessesArray = [];
  let randomNumber = Math.round(Math.random() * 100);

  form.addEventListener("submit", guessNumberGame);

  function guessNumberGame(e) {
    e.preventDefault();
    let userInputValue = parseInt(userInput.value);
    if (userInputValue < randomNumber) {
      results.innerText = "Too Low";
    } else if (userInputValue > randomNumber) {
      results.innerText = "Too High";
    } else {
      results.innerText = "You got it Congrats";
      startGameBtn.disabled = false;
      submitBtn.disabled = true;
    }
    allGuessesArray.push(userInputValue);
    allGuesses.innerText = "Your Guesses :" + allGuessesArray.join(", ");
    form.reset();
    results.style.marginTop = "1rem";
    allGuesses.style.marginTop = "1rem";
  }

  startGameBtn.addEventListener("click", restartGame);

  function restartGame() {
    allGuesses.innerText = "";
    results.innerText = "";
    randomNumber = Math.round(Math.random() * 100);
    startGameBtn.disabled = true;
    submitBtn.disabled = false;
  }
}
guessingGame();