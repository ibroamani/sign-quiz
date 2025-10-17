// // ============================================
// // SIGN QUIZ APP - JAVASCRIPT LOGIC
// // Handles question display, scoring, and behavior
// // ============================================
// const startBtn = document.getElementById("start-btn");
// const quizHeader = document.getElementById("quiz-header");
// const quizBox = document.getElementById("quiz-box");
// const resultBox = document.getElementById("result-box");
// const questionCounter = document.getElementById("question-counter");
// const questionText = document.getElementById("question-text");
// const optionsContainer = document.getElementById("options-container");
// const scoreText = document.getElementById("score-text");
// const correctText = document.getElementById("correct-text");
// const wrongText = document.getElementById("wrong-text");
// const shareLink = document.getElementById("share-link");

// let questions = [];
// document.querySelectorAll("#questions-list li").forEach((li) => {
//   const options = Array.from(li.querySelectorAll("span")).map(
//     (span) => span.textContent
//   );
//   questions.push({
//     question: li.firstChild.textContent.trim(),
//     options: options,
//     answer: parseInt(li.dataset.answer),
//   });
// });

// let currentQuestion = 0;
// let correctCount = 0;
// let wrongCount = 0;

// // Start Quiz
// startBtn.addEventListener("click", () => {
//   quizHeader.classList.add("hidden");
//   quizBox.classList.remove("hidden");
//   showQuestion();
// });

// function showQuestion() {
//   if (currentQuestion >= questions.length) {
//     showResult();
//     return;
//   }
//   const q = questions[currentQuestion];
//   questionCounter.textContent = `Question ${currentQuestion + 1} of ${
//     questions.length
//   }`;
//   questionText.textContent = q.question;
//   optionsContainer.innerHTML = "";

//   q.options.forEach((opt, idx) => {
//     const btn = document.createElement("button");
//     btn.classList.add("option-btn");
//     btn.textContent = opt;
//     btn.addEventListener("click", () => selectAnswer(idx, btn));
//     optionsContainer.appendChild(btn);
//   });
// }

// function selectAnswer(idx, btn) {
//   const q = questions[currentQuestion];
//   const buttons = document.querySelectorAll(".option-btn");
//   buttons.forEach((b) => (b.disabled = true));

//   if (idx === q.answer) {
//     btn.classList.add("correct");
//     btn.textContent = "✅ Correct";
//     correctCount++;
//   } else {
//     btn.classList.add("wrong");
//     btn.textContent = "❌ Wrong";
//     buttons[q.answer].classList.add("correct");
//     buttons[q.answer].textContent = "✅ Correct";
//     wrongCount++;
//   }

//   // Move to next question after short delay
//   setTimeout(() => {
//     currentQuestion++;
//     showQuestion();
//   }, 1000);
// }

// function showResult() {
//   quizBox.classList.add("hidden");
//   resultBox.classList.remove("hidden");

//   const scorePercent = Math.round((correctCount / questions.length) * 100);
//   scoreText.textContent = `Your Score: ${scorePercent}%`;
//   correctText.textContent = `Correct Answers: ${correctCount}`;
//   wrongText.textContent = `Wrong Answers: ${wrongCount}`;

//   // Twitter/X share link
//   shareLink.href = `https://twitter.com/intent/tweet?text=I just scored ${scorePercent}%25 on @musty0411 Sign-Quiz app 🔐 
//   Test your knowledge on Sign-Quiz tech. Don't forget to share your score on X 😎.`;
// }

// ============================================
// SIGN QUIZ APP - JAVASCRIPT LOGIC
// Handles question display, scoring, and behavior
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const quizHeader = document.getElementById("quiz-header");
  const quizBox = document.getElementById("quiz-box");
  const resultBox = document.getElementById("result-box");
  const questionCounter = document.getElementById("question-counter");
  const questionText = document.getElementById("question-text");
  const optionsContainer = document.getElementById("options-container");
  const scoreText = document.getElementById("score-text");
  const correctText = document.getElementById("correct-text");
  const wrongText = document.getElementById("wrong-text");
  const shareLink = document.getElementById("share-link");

  let questions = [];
  document.querySelectorAll("#questions-list li").forEach((li) => {
    const options = Array.from(li.querySelectorAll("span")).map(
      (span) => span.textContent
    );
    questions.push({
      question: li.firstChild.textContent.trim(),
      options: options,
      answer: parseInt(li.dataset.answer),
    });
  });

  let currentQuestion = 0;
  let correctCount = 0;
  let wrongCount = 0;

  // === Start Quiz ===
  startBtn.addEventListener("click", () => {
    quizHeader.classList.add("hidden");
    quizBox.classList.remove("hidden");
    showQuestion();
  });

  // === Show Questions ===
  function showQuestion() {
    if (currentQuestion >= questions.length) {
      showResult();
      return;
    }
    const q = questions[currentQuestion];
    questionCounter.textContent = `Question ${currentQuestion + 1} of ${
      questions.length
    }`;
    questionText.textContent = q.question;
    optionsContainer.innerHTML = "";

    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.classList.add("option-btn");
      btn.textContent = opt;
      btn.addEventListener("click", () => selectAnswer(idx, btn));
      optionsContainer.appendChild(btn);
    });
  }

  // === Select Answer ===
  function selectAnswer(idx, btn) {
    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll(".option-btn");
    buttons.forEach((b) => (b.disabled = true));

    if (idx === q.answer) {
      btn.classList.add("correct");
      btn.textContent = "✅ Correct";
      correctCount++;
    } else {
      btn.classList.add("wrong");
      btn.textContent = "❌ Wrong";
      buttons[q.answer].classList.add("correct");
      buttons[q.answer].textContent = "✅ Correct";
      wrongCount++;
    }

    // Move to next question after delay
    setTimeout(() => {
      currentQuestion++;
      showQuestion();
    }, 1000);
  }

  // === Show Result ===
  function showResult() {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    const scorePercent = Math.round((correctCount / questions.length) * 100);
    scoreText.textContent = `Your Score: ${scorePercent}%`;
    correctText.textContent = `Correct Answers: ${correctCount}`;
    wrongText.textContent = `Wrong Answers: ${wrongCount}`;

    // === Share on X (Twitter) ===
    const tweetText = encodeURIComponent(
      `I just scored ${scorePercent}% on @musty0411 Sign-Quiz app 🔐 Test your knowledge about Sign tech. Don't forget to share your score on X 😎.`
    );
    shareLink.href = `https://twitter.com/intent/tweet?text=${tweetText}`;
  }
});
