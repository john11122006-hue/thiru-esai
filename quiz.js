const questions = [
  [
    'Our First Meet Up?',
    ['market', 'Scl', 'Bus Stop', 'Clg'],
    3
  ],
  [
    'Tell me the our first meetup date ?',
    ['11/2/2025', '2/2/2025', '4/2/2025', '14/2/2025'],
    1
  ],
  [
    'i am your?',
    ['wife', 'girlgriend', 'woldbee', 'fiyansi'],
    0
  ],
  [
    'what is firat gift to her?',
    ['Puliyanga', 'cake', 'vada', 'tea'],
    0
  ],
  [
    'our visiting first place ?',
    ['tea soap', 'dam', 'park', 'maall'],
    1
  ],
  [
    'we are complited .......years?',
    ['1.10', '1.5', '2.2', '2.4'],
    0
  ],
  
];

let n = 0;
let score = 0;
let selectedAnswer = null;

function render() {
  const question = questions[n];
  const q = question[0];
  const opts = question[1];

  selectedAnswer = null;

  document.getElementById('question').textContent = q;

  document.getElementById('progress').textContent =
    `QUESTION ${n + 1} OF ${questions.length}`;

  document.getElementById('bar').style.width =
    ((n + 1) / questions.length * 100) + '%';

  const optionsContainer = document.getElementById('options');

  optionsContainer.innerHTML = '';

  opts.forEach((optionText, index) => {
    const optionButton = document.createElement('button');

    optionButton.type = 'button';
    optionButton.className = 'quiz-option';
    optionButton.textContent = optionText;
    optionButton.dataset.index = index;

    optionButton.addEventListener('click', function () {
      selectAnswer(index);
    });

    optionsContainer.appendChild(optionButton);
  });

  const nextButton = document.getElementById('nextBtn');

  nextButton.disabled = true;

  nextButton.textContent =
    n === questions.length - 1
      ? 'Finish Quiz ✨'
      : 'Next Question →';
}

function selectAnswer(index) {
  selectedAnswer = index;

  const optionButtons = document.querySelectorAll('.quiz-option');

  optionButtons.forEach(function (button, buttonIndex) {
    button.classList.remove('selected-answer');

    if (buttonIndex === index) {
      button.classList.add('selected-answer');
    }
  });

  document.getElementById('nextBtn').disabled = false;
}

function nextQuestion() {
  if (selectedAnswer === null) {
    return;
  }

  const correctIndex = questions[n][2];

  if (selectedAnswer === correctIndex) {
    score++;
  }

  n++;

  if (n >= questions.length) {
    localStorage.setItem('birthdayQuizScore', score);
    localStorage.setItem('birthdayQuizTotal', questions.length);
    location.href = 'score.html';
    return;
  }

  render();
}

render();
