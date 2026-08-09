
const btnStartQuiz = document.getElementById("btn-startQuiz");
const screenStart = document.getElementById("screen-start");
const screenSecond = document.getElementById("screen-second");
const screenThird = document.getElementById("screen-third");

btnStartQuiz.addEventListener("click", startQuiz);


function startQuiz() {
  screenStart.classList.remove("active");
  screenSecond.classList.add("active");

  showQuestions();
  showImg();
  startChrono();
}




const quizQuestions = [


{
  question: "Quel centre de civilisation africaine est connu pour ses sculptures en bronze très réalistes ?",
  images: [
    "images/ife_bronze1.png",
    "images/ife_bronze2.png",
    "images/ife_art1.png",
    "images/ife_art2.png"
  ],
  answers: [
    
    { text: "Tombouctou", correct: false },
    { text: "Le Caire", correct: false },
    { text: "Ife", correct: true },
    { text: "Axoum", correct: false }
  ]
},


{
  question: "Quel lieu de mémoire de la traite négrière est représenté ici ?",
  images: [
    "images/goree1.png",
    "images/goree2.png",
    "images/goree3.png",
    "images/goree4.png"
  ],
  answers: [
   
    { text: "Zanzibar", correct: false },
    { text: "Luanda", correct: false },
     { text: "Île de Gorée", correct: true },
    { text: "Cape Coast", correct: false }
  ]
},



  {
    question: "Quel pays est représenté par ces images ?",
    images: [
      "images/eiffel.jpg",
      "images/notre-dame.jpg",
      "images/louvre.jpg",
      "images/seine.jpg"
    ],
    answers: [
      
      { text: "Italie", correct: false },
      { text: "Espagne", correct: false },
      { text: "France", correct: true },
      { text: "Allemagne", correct: false }
    ]
  },


{
  question: "Quel grand fleuve africain est illustré par ces images ?",
  images: [
    "images/nil1.jpeg",
    "images/nil2.jpeg",
    "images/nil3.jpeg",
    "images/nil4.jpeg"
  ],
  answers: [
    { text: "Nil", correct: true },
    { text: "Congo", correct: false },
    { text: "Niger", correct: false },
    { text: "Zambèze", correct: false }
  ]
},


{
  question: "Quel animal africain est reconnu pour être le roi de la savane ?",
  images: [
    "images/lion1.png",
    "images/tigre.png",
    "images/gorille.png",
    "images/elephant.png"
  ],
  answers: [
    
    { text: "Éléphant", correct: false },
    { text: "Tigre", correct: false },
    { text: "Lion", correct: true },
    { text: "Gorille", correct: false }
  ]
},


{
  question: "Quel désert est représenté sur ces images ?",
  images: [
    "images/sahara1.jpg",
    "images/sahara2.jpeg",
    "images/sahara3.jpeg",
    "images/sahara4.jpg"
  ],
  answers: [
   
    { text: "Kalahari", correct: false },
     { text: "Sahara", correct: true },
    { text: "Namib", correct: false },
    { text: "Gobi", correct: false }
  ]
},


{
  question: "Quel événement culturel chinois est représenté ici ?",
  images: [
    "images/festival_lanternes1.jpeg",
    "images/festival_lanternes2.jpeg",
    "images/festival_lanternes3.jpeg",
    "images/festival_lanternes4.jpeg"
  ],
  answers: [
    { text: "Fête des lanternes", correct: true },
    { text: "Carnaval de Rio", correct: false },
    { text: "Oktoberfest", correct: false },
    { text: "Diwali", correct: false }
  ]
},

{
  question: "Quelle ville historique du Mali est connue pour ses manuscrits anciens ?",
  images: [
    "images/tombouctou1.jpg",
    "images/tombouctou2.jpeg",
    "images/tombouctou3.jpeg",
    "images/tambouctou4.jpeg"
  ],
  answers: [
   
    { text: "Bamako", correct: false },
     { text: "Tombouctou", correct: true },
    { text: "Gao", correct: false },
    { text: "Kidal", correct: false }
  ]
},

{
  question: "À quel empire africain est associé ce personnage et ces lieux ?",
  images: [
    "images/homme.jpeg",
    "images/ville.jpeg",
    "images/statue.jpeg",
    "images/instrument.jpeg"
  ],
  answers: [
   
    { text: "Empire Songhaï", correct: false },
    { text: "Empire du Ghana", correct: false },
    { text: "Empire d'Égypte", correct: false },
     { text: "Empire du Mali", correct: true }
  ]
},


 {
    question: "Quel animal est un mammifère marin célèbre pour sa taille et son intelligence ?",
    images: [
      "images/dauphin.jpg",
      "images/baleine.jpeg",
      "images/torture.jpeg",
      "images/meduse.jpeg"
    ],
    answers: [
      
      {text: "Requin", correct: false},
      {text: "Méduse", correct: false},
      {text: "Dauphin", correct: true},
      {text: "Tortue", correct: false}
    ]
  }

];





let currentQuestionsIndex = 0;
let score = 0;
let timeAnswer = 60;
let chronodecompte;

const partQuestion = document.getElementById("part-question");
const totalQuestions = document.getElementById("total-questions");
const numberQuestions = document.getElementById("current-questions");
const answersContainer = document.getElementById("answers");
const imagesDiv = document.getElementById("images");
const scoreSpan = document.getElementById("score");

totalQuestions.textContent = quizQuestions.length;


// AFFICHAGE IMAGES


function showImg() {
  const currentQuestions = quizQuestions[currentQuestionsIndex];

  partQuestion.textContent = currentQuestions.question;
  numberQuestions.textContent = currentQuestionsIndex + 1;

  imagesDiv.innerHTML = "";

  currentQuestions.images.forEach((imgPath) => {
    const img = document.createElement("img");
    img.src = imgPath;
   
    img.classList.add("imagesDiv")
    imagesDiv.appendChild(img);
  });
}


// AFFICHAGE RÉPONSES


function showQuestions() {
  const currentQuestions = quizQuestions[currentQuestionsIndex];

  answersContainer.innerHTML = "";

  currentQuestions.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("btn-answer");
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectedAnswers);

    answersContainer.appendChild(button);
  });
}

// PROGRESSION


const progressCircle = document.getElementById("progress-circle");
const progressText = document.getElementById("progress-text");

function updateProgress() {
  const progressPercent = Math.floor(
    (currentQuestionsIndex / quizQuestions.length) * 100
  );

  progressText.textContent = progressPercent + "%";
  progressCircle.style.background =
    `conic-gradient( deepskyblue ${progressPercent}%, #eee ${progressPercent}%)`;
}

// GESTION RÉPONSES

function selectedAnswers(event) {
  const selectedButton = event.target;

  const isCorrect = selectedButton.dataset.correct === "true";

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }

    button.disabled = true;
  });

  setTimeout(() => {
    currentQuestionsIndex++;
    updateProgress();

    if (currentQuestionsIndex < quizQuestions.length) {
      showQuestions();
      showImg();
    } else {
      showResult();
    }
  }, 1000);
}

//  CHRONO

const chronoTime = document.getElementById("chrono");

function ChronoQuestions() {
  let minute = Math.floor(timeAnswer / 60);
  let second = timeAnswer % 60;

  if (minute < 10) minute = "0" + minute;
  if (second < 10) second = "0" + second;

  chronoTime.textContent = `${minute}:${second}`;
}

function startChrono() {
  chronodecompte = setInterval(() => {
    timeAnswer--;
    ChronoQuestions();

    if (timeAnswer < 0) {
      clearInterval(chronodecompte);
      showResult();
    }
  }, 1000);
}

function restartChrono() {
  clearInterval(chronodecompte);
  timeAnswer = 60;

  ChronoQuestions();
  startChrono();
}


// 🏁 FIN DU QUIZ
const resultMessage = document.getElementById("result-message");
function showResult() {
  clearInterval(chronodecompte);

  screenSecond.classList.remove("active");
  screenThird.classList.add("active");

  if (score === 10) {
  resultMessage.textContent = "Excellent  ";
} 
else if (score >= 8) {
  resultMessage.textContent = "Très bien  ";
} 
else if (score >= 6) {
  resultMessage.textContent = "Bien  ";
} 
else if (score >= 4) {
  resultMessage.textContent = "Assez bien ";
} 
else if (score >= 2) {
  resultMessage.textContent = "Insuffisant ";
} 
else {
  resultMessage.textContent = "Très faible ";
}

}



// RESTART QUIZ


const btnRestartQuiz = document.getElementById("btn-RestartQuiz");

btnRestartQuiz.addEventListener("click", RestartQuiz);

function RestartQuiz() {
  // reset données
  currentQuestionsIndex = 0;
  score = 0;
  timeAnswer = 60;

  scoreSpan.textContent = score;

  // reset progression
  progressText.textContent = "0%";
  progressCircle.style.background =
    "conic-gradient(crimson 0%, #eee 0%)";

  // reset écran
  screenThird.classList.remove("active");
  screenSecond.classList.add("active");

  // reset chrono
  restartChrono();

  // relancer quiz
  showQuestions();
  showImg();
}