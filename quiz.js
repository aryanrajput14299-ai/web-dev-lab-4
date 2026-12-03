// ==========================================
// Lab Assignment 4: Prompt Quizzer
// Student: Aryan Rajput | Roll No: 2601010074
// ==========================================

// 1. Predefined array of quiz question objects
const quizQuestions = [
  {
    question: "Q1. What does HTML stand for?",
    answer: "hypertext markup language",
    hint: "It is the standard markup language used to structure web pages."
  },
  {
    question: "Q2. Which CSS layout module is best suited for two-dimensional rows and columns?",
    answer: "css grid",
    hint: "Its name refers to a 2D grid system (Grid / CSS Grid)."
  },
  {
    question: "Q3. Which JavaScript method removes whitespace from both ends of a string?",
    answer: "trim()",
    hint: "It is called as str.trim()."
  },
  {
    question: "Q4. Which planet is known as the Red Planet?",
    answer: "mars",
    hint: "It is the fourth planet from the Sun."
  },
  {
    question: "Q5. What is the time complexity of binary search on a sorted array?",
    answer: "o(log n)",
    hint: "The search space is halved on each step."
  },
  {
    question: "Q6. Which command is used in Git to upload local commits to a remote repository?",
    answer: "git push",
    hint: "Think of pushing your changes to GitHub."
  }
];

// 2. Function to run the quiz game in the browser console
function runQuiz() {
  let score = 0; // Initialize score counter

  alert("Welcome to Prompt Quizzer!\nAnswer each question in the prompt box.");

  // Loop through every question in the array
  for (let i = 0; i < quizQuestions.length; i++) {
    const currentItem = quizQuestions[i];

    // Collect user input via prompt()
    const userAnswer = prompt(
      `Question ${i + 1} of ${quizQuestions.length}:\n${currentItem.question}`
    );

    // Handle case where user clicks "Cancel"
    if (userAnswer === null) {
      const confirmExit = confirm("Do you want to exit the quiz early?");
      if (confirmExit) {
        alert(`Quiz exited early. Your current score is ${score} out of ${quizQuestions.length}.`);
        return;
      } else {
        i--; // Repeat the current question
        continue;
      }
    }

    // Normalize both user input and expected answer
    const normalizedUser = userAnswer.toLowerCase().trim();
    const normalizedCorrect = currentItem.answer.toLowerCase().trim();

    // Compare answers (also allow "grid" for Q2 or "trim" for Q3)
    const isMatch =
      normalizedUser === normalizedCorrect ||
      (i === 1 && normalizedUser === "grid") ||
      (i === 2 && normalizedUser === "trim");

    if (isMatch) {
      score++;
      alert(`Correct! 🎉\nCurrent Score: ${score}/${quizQuestions.length}`);
    } else {
      alert(
        `Wrong! ❌\nCorrect Answer: ${currentItem.answer}\nHint: ${currentItem.hint}`
      );
    }
  }

  // Track best score in localStorage
  const previousBest = Number(localStorage.getItem("promptQuizzerHighScore")) || 0;
  const highScore = Math.max(score, previousBest);
  localStorage.setItem("promptQuizzerHighScore", String(highScore));

  // Generate performance message based on final score
  let remark = "";
  if (score === quizQuestions.length) {
    remark = "Outstanding! Perfect score!";
  } else if (score >= Math.ceil(quizQuestions.length / 2)) {
    remark = "Great job! Keep practicing.";
  } else {
    remark = "Good effort! Review the hints and try again.";
  }

  // Display final score alert
  alert(
    `Quiz Over!\nFinal Score: ${score} out of ${quizQuestions.length}\nHigh Score: ${highScore} out of ${quizQuestions.length}\n${remark}`
  );

  // Ask if the user wants to play again
  if (confirm("Would you like to play again?")) {
    runQuiz();
  }
}

// Start the quiz automatically when pasted into the console
runQuiz();