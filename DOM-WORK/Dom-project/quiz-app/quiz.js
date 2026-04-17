const questions = [
  {
    que: "Which of the following is the markup language?",
    a: "HTML",
    b: "CSS",
    c: "JavaScript",
    d: "PHP",
    correct: "a",
  },
  {
    que: "What year was JavaScript lanched?",
    a: "1996",
    b: "1995",
    c: "1994",
    d: "1997",
    correct: "b",
  },
  {
    que: "What does CSS stand for?",
    a: "Cover Style Sheet",
    b: "Complete Style Sheet",
    c: "Cascading Style Sheet",
    d: "Course Style Sheet",
    correct: "c",
  },
];
let index = 0;
let total = questions.length;
let right = 0,
  wrong = 0;
const quesBox = document.querySelector("#quesBox");
const optionInputs = document.querySelectorAll(".options");

const loadQuestion = () => {
    if (index === total) {
        return endQuiz();
    }
    reset()

  const data = questions[index];
  quesBox.innerText = `${index + 1} ${data.que}`;
  
  optionInputs[0].nextElementSibling.innerText = data.a;
  optionInputs[1].nextElementSibling.innerText = data.b;
  optionInputs[2].nextElementSibling.innerText = data.c;
  optionInputs[3].nextElementSibling.innerText = data.d;
};

loadQuestion();
const submitQuiz = () => {
  const data = questions[index];
  const ans = getAnswer();
  if (ans === data.correct) {
    right++;
  } else {
    wrong++;
  }
  index++;
  loadQuestion();
  return;
};

const getAnswer = () => {
    let answer;
  optionInputs.forEach((input) => {
    if (input.checked) {
      answer = input.value;
    }
  });
  return answer;
};

const reset = () => {
  optionInputs.forEach((input) => {
    input.checked = false;
  });
};

// reset();
const endQuiz = () => {
  document.getElementById(
    "box"
  ).innerHTML = `<h3>Thank you for playing the quiz</h3>
  
  <h2> ${right} / ${total} are correct </h2>`;
};
