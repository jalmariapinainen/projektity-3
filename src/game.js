const questionBank = window.GAME_QUESTION_BANK;
const answersPerQuestion = window.GAME_ANSWERS_PER_QUESTION;
const roundsPerGame = 12;
const flightMilestones = {
  atmosphere: 235,
  space: 469,
  moon: 781,
  mars: 1250
};
let questions = [];
let currentQuestion = 0;
let totalScore = 0;
let highScore = 0;
let highScoreAvailable = true;
const highScoreStorageKey = "sanapeli-high-score";

const questionEl = document.getElementById("question");
const roundEl = document.getElementById("round");
const answerEl = document.getElementById("answer");
const feedbackEl = document.getElementById("feedback");
const suggestionBtn = document.getElementById("suggestion");
const scoreEl = document.getElementById("score");
const recordScoreEl = document.getElementById("record-score");
const submitBtn = document.getElementById("submit");
const nextBtn = document.getElementById("next");
const flightSceneEl = document.getElementById("flight-scene");
const rocketEl = document.getElementById("rocket");
const flightStatusEl = document.getElementById("flight-status");
const flightSteps = [...document.querySelectorAll(".flight-step")];
const flightStages = ["earth", "atmosphere", "space", "moon", "mars"];

function validateQuestionBank(bank) {
  if (!Array.isArray(bank) || bank.length !== 56) {
    throw new Error("Kysymystietokannassa pitää olla 56 kysymystä.");
  }

  const categoryCounts = new Map();
  for (const entry of bank) {
    if (typeof entry.question !== "string" || !entry.question.trim() ||
        typeof entry.category !== "string" || !entry.category.trim() ||
        !Array.isArray(entry.answers) || entry.answers.length !== answersPerQuestion ||
        entry.answers.some((answer, index) =>
          !answer || typeof answer.text !== "string" || !answer.text.trim() ||
          answer.score !== index + 1
        )) {
      throw new Error(`Jokaisella kysymyksellä pitää olla ${answersPerQuestion} tietokantavastausta.`);
    }

    categoryCounts.set(entry.category, (categoryCounts.get(entry.category) || 0) + 1);
    const normalizedAnswers = entry.answers.map((answer) => normalizeAnswer(answer.text));
    if (normalizedAnswers.some((answer) => !answer) ||
        new Set(normalizedAnswers).size !== answersPerQuestion) {
      throw new Error("Kysymyksen vastauslistassa on tyhjiä tai toistuvia vastauksia.");
    }
  }

  if (categoryCounts.size !== roundsPerGame ||
      [...categoryCounts.values()].some((count) => count < 4 || count > 5)) {
    throw new Error("Kysymykset pitää jakaa kahteentoista neljän tai viiden kysymyksen aiheeseen.");
  }
}

function normalizeAnswer(answer) {
  return answer
    .normalize("NFC")
    .toLocaleLowerCase("fi-FI")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function updateFlightProgress() {
  const maxPossibleScore = roundsPerGame * answersPerQuestion;
  let stage;
  let stageLabel;
  let progress;

  if (totalScore < flightMilestones.atmosphere) {
    stage = "earth";
    stageLabel = "Maan pinta";
    progress = totalScore / flightMilestones.atmosphere * 0.12;
  } else if (totalScore < flightMilestones.space) {
    stage = "atmosphere";
    stageLabel = "Ilmakehä";
    progress = 0.12 +
      (totalScore - flightMilestones.atmosphere) /
      (flightMilestones.space - flightMilestones.atmosphere) * 0.23;
  } else if (totalScore < flightMilestones.moon) {
    stage = "space";
    stageLabel = "Avaruus";
    progress = 0.35 +
      (totalScore - flightMilestones.space) /
      (flightMilestones.moon - flightMilestones.space) * 0.25;
  } else if (totalScore < flightMilestones.mars) {
    stage = "moon";
    stageLabel = "Kuu";
    progress = 0.6 +
      (totalScore - flightMilestones.moon) /
      (flightMilestones.mars - flightMilestones.moon) * 0.23;
  } else {
    stage = "mars";
    stageLabel = "Mars";
    const remainingScore = maxPossibleScore - flightMilestones.mars;
    progress = 0.83 +
      Math.min((totalScore - flightMilestones.mars) / remainingScore, 1) * 0.17;
  }

  const minBottom = 18;
  const rocketHeight = rocketEl.getBoundingClientRect().height || 42;
  const maxBottom = Math.max(
    minBottom,
    flightSceneEl.clientHeight - rocketHeight - 18
  );
  const rocketBottom = minBottom + progress * (maxBottom - minBottom);

  flightSceneEl.style.setProperty("--rocket-bottom", `${rocketBottom}px`);
  flightSceneEl.dataset.stage = stage;
  flightStatusEl.textContent = stageLabel;

  const activeStageIndex = flightStages.indexOf(stage);
  flightSteps.forEach((step, index) => {
    step.classList.toggle("is-reached", index <= activeStageIndex);
    if (index === activeStageIndex) {
      step.setAttribute("aria-current", "step");
    } else {
      step.removeAttribute("aria-current");
    }
  });
}

function chooseQuestions(bank) {
  const categories = [...new Set(bank.map((entry) => entry.category))];
  const shuffled = categories.map((category) => {
    const categoryQuestions = bank.filter((entry) => entry.category === category);
    return categoryQuestions[Math.floor(Math.random() * categoryQuestions.length)];
  });

  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled.slice(0, roundsPerGame);
}

function showQuestion() {
  questionEl.textContent = questions[currentQuestion].question;
  roundEl.textContent = `Kysymys ${currentQuestion + 1} / ${roundsPerGame}`;
  answerEl.value = "";
  answerEl.disabled = false;
  answerEl.hidden = false;
  submitBtn.disabled = false;
  submitBtn.hidden = false;
  feedbackEl.textContent = "";
  nextBtn.hidden = true;
  answerEl.focus();
  suggestionBtn.hidden = true;
  suggestionBtn.textContent = "";
}

function loadHighScore() {
  try {
    const savedScore = window.localStorage.getItem(highScoreStorageKey);
    if (savedScore === null) {
      return 0;
    }

    if (!/^\d+$/.test(savedScore)) {
      throw new Error("Tallennettu ennätyspistemäärä ei kelpaa.");
    }

    const parsedScore = Number(savedScore);
    if (!Number.isSafeInteger(parsedScore)) {
      throw new Error("Tallennettu ennätyspistemäärä ei kelpaa.");
    }

    return parsedScore;
  } catch (error) {
    highScoreAvailable = false;
    console.error("Ennätyspisteiden lataus epäonnistui.", error);
    return 0;
  }
}

function updateHighScoreDisplay() {
  recordScoreEl.textContent = highScoreAvailable
    ? `Ennätys: ${highScore}`
    : "Ennätys: ei saatavilla";
}

function rarityForScore(score) {
  const scoreRatio = score / answersPerQuestion;
  if (scoreRatio >= 0.81) return "erittäin harvinainen";
  if (scoreRatio >= 0.61) return "harvinainen";
  if (scoreRatio >= 0.41) return "melko harvinainen";
  if (scoreRatio >= 0.21) return "melko yleinen";
  return "yleinen";
}

function editDistance(left, right) {
  let previousRow = Array.from({ length: right.length + 1 }, (_, index) => index);
  let rowBeforePrevious = null;

  for (let leftIndex = 1; leftIndex <= left.length; leftIndex++) {
    const currentRow = [leftIndex];
    for (let rightIndex = 1; rightIndex <= right.length; rightIndex++) {
      const substitutionCost =
        left[leftIndex - 1] === right[rightIndex - 1] ? 0 : 1;
      currentRow[rightIndex] = Math.min(
        previousRow[rightIndex] + 1,
        currentRow[rightIndex - 1] + 1,
        previousRow[rightIndex - 1] + substitutionCost
      );

      if (
        rowBeforePrevious &&
        leftIndex > 1 &&
        rightIndex > 1 &&
        left[leftIndex - 1] === right[rightIndex - 2] &&
        left[leftIndex - 2] === right[rightIndex - 1]
      ) {
        currentRow[rightIndex] = Math.min(
          currentRow[rightIndex],
          rowBeforePrevious[rightIndex - 2] + 1
        );
      }
    }

    rowBeforePrevious = previousRow;
    previousRow = currentRow;
  }

  return previousRow[right.length];
}

function scoreAnswer(entry, answer) {
  const normalizedAnswer = normalizeAnswer(answer);
  const knownAnswer = entry.answers.find(
    (knownAnswer) => normalizeAnswer(knownAnswer.text) === normalizedAnswer
  );

  if (knownAnswer) {
    const score = knownAnswer.score;
    return {
      matched: true,
      score,
      feedback: `Tietokannan arvio: ${rarityForScore(score)} vastaus.`
    };
  }

  let nearestAnswer = null;
  let nearestDistance = Infinity;
  for (const knownAnswer of entry.answers) {
    const distance = editDistance(
      normalizedAnswer,
      normalizeAnswer(knownAnswer.text)
    );
    if (distance < nearestDistance) {
      nearestAnswer = knownAnswer.text;
      nearestDistance = distance;
    }
  }

  const maxSuggestionDistance = Math.min(
    3,
    Math.max(1, Math.floor(normalizedAnswer.length * 0.2))
  );
  return {
    matched: false,
    suggestion: nearestDistance <= maxSuggestionDistance ? nearestAnswer : null
  };
}

try {
  highScore = loadHighScore();
  updateHighScoreDisplay();
  validateQuestionBank(questionBank);
  questions = chooseQuestions(questionBank);
  updateFlightProgress();
  showQuestion();
} catch (error) {
  questionEl.textContent = "Kysymysten lataus epäonnistui";
  feedbackEl.textContent = error.message;
  answerEl.disabled = true;
  submitBtn.disabled = true;
}

submitBtn.addEventListener("click", () => {
  const answer = answerEl.value.trim();

  if (!answer) {
    feedbackEl.textContent = "Kirjoita ensin vastaus!";
    return;
  }

  const result = scoreAnswer(questions[currentQuestion], answer);
  if (!result.matched) {
    suggestionBtn.hidden = true;
    if (result.suggestion) {
      feedbackEl.textContent =
        "Löysin lähimmän vastauksen. Klikkaa ehdotusta, niin täytän vastauskentän.";
      suggestionBtn.textContent = result.suggestion;
      suggestionBtn.setAttribute(
        "aria-label",
        `Käytä ehdotusta: ${result.suggestion}`
      );
      suggestionBtn.hidden = false;
    } else {
      feedbackEl.textContent =
        "Vastausta ei löytynyt. Tarkista kirjoitusasu ja yritä uudelleen.";
    }
    return;
  }

  suggestionBtn.hidden = true;
  totalScore += result.score;
  const pointsWord = result.score === 1 ? "pisteen" : "pistettä";
  feedbackEl.textContent = `${result.feedback} Sait ${result.score} ${pointsWord}.`;
  scoreEl.textContent = `Pisteet: ${totalScore}`;
  answerEl.disabled = true;
  submitBtn.disabled = true;
  updateFlightProgress();
  nextBtn.hidden = false;
  nextBtn.focus();
});

suggestionBtn.addEventListener("click", () => {
  answerEl.value = suggestionBtn.textContent;
  suggestionBtn.hidden = true;
  feedbackEl.textContent =
    "Ehdotus lisättiin vastauskenttään. Lähetä vastaus, kun olet valmis.";
  answerEl.focus();
});

answerEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    submitBtn.click();
  }
});

nextBtn.addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion >= questions.length) {
    questionEl.textContent = "Peli päättyi!";
    roundEl.textContent = `Kaikki ${roundsPerGame} kysymystä suoritettu!`;
    feedbackEl.textContent = `Loppupisteesi: ${totalScore}`;
    if (totalScore > highScore) {
      try {
        window.localStorage.setItem(highScoreStorageKey, String(totalScore));
        highScore = totalScore;
        highScoreAvailable = true;
        feedbackEl.textContent += " Uusi ennätys!";
      } catch (error) {
        highScoreAvailable = false;
        feedbackEl.textContent += " Ennätyksen tallennus epäonnistui.";
        console.error("Ennätyspisteiden tallennus epäonnistui.", error);
      }
    }
    updateHighScoreDisplay();
    answerEl.hidden = true;
    submitBtn.hidden = true;
    nextBtn.hidden = true;
    return;
  }

  showQuestion();
});

window.addEventListener("resize", updateFlightProgress);
