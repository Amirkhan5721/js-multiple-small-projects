const questions = [
    {
      question: "What is the capital of France?",
      choices: ["Berlin", "Madrid", "Paris", "Rome"],
      correctAnswer: 2
    },
    {
      question: "Which planet is known as the Red Planet?",
      choices: ["Earth", "Mars", "Jupiter", "Saturn"],
      correctAnswer: 1
    },
    {
      question: "Who wrote 'Hamlet'?",
      choices: ["Mark Twain", "J.K. Rowling", "William Shakespeare", "Charles Dickens"],
      correctAnswer: 2
    },
    {
      question: "Which element has the chemical symbol 'O'?",
      choices: ["Oxygen", "Gold", "Silver", "Iron"],
      correctAnswer: 0
    }
  ];
  
  let currentQuestionIndex = 0;
  let score = 0;
  
  const questionElement = document.getElementById('question');
  const choiceButtons = document.querySelectorAll('.choice');
  const nextButton = document.getElementById('next-btn');
  const feedbackElement = document.getElementById('feedback');
  const scoreElement = document.getElementById('score');
  const playAgainButton = document.getElementById('play-again-btn');
  
  function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;
    choiceButtons.forEach((button, index) => {
      button.textContent = currentQuestion.choices[index];
      button.disabled = false;
    });
    feedbackElement.textContent = '';
  }
  
  function checkAnswer(selectedIndex) {
    const currentQuestion = questions[currentQuestionIndex];
    if (selectedIndex === currentQuestion.correctAnswer) {
      feedbackElement.textContent = 'Correct!';
      score++;
    } else {
      feedbackElement.textContent = 'Try Again!';
    }
    scoreElement.textContent = score;
    choiceButtons.forEach(button => button.disabled = true);
  }
  
  function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      loadQuestion();
    } else {
      endGame();
    }
  }
  
  function endGame() {
    questionElement.textContent = 'Quiz Completed!';
    feedbackElement.textContent = `Your final score is ${score}.`;
    choiceButtons.forEach(button => button.style.display = 'none');
    nextButton.style.display = 'none';
    playAgainButton.style.display = 'inline-block';
  }
  
  function resetGame() {
    currentQuestionIndex = 0;
    score = 0;
    scoreElement.textContent = score;
    playAgainButton.style.display = 'none';
    nextButton.style.display = 'inline-block';
    choiceButtons.forEach(button => button.style.display = 'inline-block');
    loadQuestion();
  }
  
  // Add click event listeners to choice buttons
  choiceButtons.forEach((button, index) => {
    button.addEventListener('click', () => checkAnswer(index));
  });
  
  // Add click event listener to next button
  nextButton.addEventListener('click', nextQuestion);
  
  // Add click event listener to play again button
  playAgainButton.addEventListener('click', resetGame);
  
  // Add hover effect using mouseover and mouseout events
  choiceButtons.forEach(button => {
    button.addEventListener('mouseover', () => {
      button.style.backgroundColor = '#ffc107';
    });
    button.addEventListener('mouseout', () => {
      button.style.backgroundColor = '#007bff';
    });
  });
  
  // Add keyboard interaction using keydown event
  document.addEventListener('keydown', (event) => {
    if (event.key >= 1 && event.key <= 4) {
      checkAnswer(event.key - 1);
    }
  });
  
  // Initial question load
  loadQuestion();
  