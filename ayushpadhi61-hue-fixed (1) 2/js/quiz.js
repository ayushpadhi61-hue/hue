/**
 * ═══════════════════════════════════════════════════════════
 *  QUIZ.JS — Interactive Quiz Game
 * ═══════════════════════════════════════════════════════════
 */

const Quiz = (() => {
  let currentQuestion = 0;
  let score = 0;
  let answered = false;

  function init() {
    const titleEl = document.getElementById('quiz-title');
    if (titleEl) titleEl.textContent = CONFIG.quiz.title;

    const restartBtn = document.getElementById('quiz-restart');
    if (restartBtn) {
      restartBtn.addEventListener('click', (e) => {
        Utils.addRipple(e);
        restart();
      });
    }

    showQuestion();
  }

  function showQuestion() {
    const q = CONFIG.quiz.questions[currentQuestion];
    if (!q) return;

    answered = false;

    const questionEl = document.getElementById('quiz-question');
    const optionsEl = document.getElementById('quiz-options');
    const progressText = document.getElementById('quiz-progress-text');
    const progressFill = document.getElementById('quiz-progress-fill');

    if (questionEl) {
      gsap.to(questionEl, {
        opacity: 0,
        y: -10,
        duration: 0.2,
        onComplete: () => {
          questionEl.textContent = q.question;
          gsap.to(questionEl, { opacity: 1, y: 0, duration: 0.3 });
        },
      });
    }

    if (progressText) {
      progressText.textContent = `Question ${currentQuestion + 1} of ${CONFIG.quiz.questions.length}`;
    }
    if (progressFill) {
      progressFill.style.width = ((currentQuestion + 1) / CONFIG.quiz.questions.length * 100) + '%';
    }

    if (optionsEl) {
      optionsEl.innerHTML = '';

      q.options.forEach((option, idx) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = option;
        btn.style.opacity = '0';
        btn.style.transform = 'translateX(20px)';

        btn.addEventListener('click', () => selectAnswer(idx, btn));

        optionsEl.appendChild(btn);

        // Stagger animation
        gsap.to(btn, {
          opacity: 1,
          x: 0,
          duration: 0.3,
          delay: idx * 0.08,
          ease: 'power3.out',
        });
      });
    }
  }

  function selectAnswer(idx, btn) {
    if (answered) return;
    answered = true;

    const q = CONFIG.quiz.questions[currentQuestion];
    const options = document.querySelectorAll('.quiz-option');

    // Disable all options
    options.forEach((opt) => opt.classList.add('disabled'));

    if (idx === q.correct) {
      btn.classList.add('correct');
      score++;
    } else {
      btn.classList.add('wrong');
      // Highlight correct answer
      options[q.correct].classList.add('correct');
    }

    // Next question after delay
    setTimeout(() => {
      currentQuestion++;
      if (currentQuestion < CONFIG.quiz.questions.length) {
        showQuestion();
      } else {
        showResult();
      }
    }, 1200);
  }

  function showResult() {
    const container = document.getElementById('quiz-container');
    const resultEl = document.getElementById('quiz-result');
    const scoreEl = document.getElementById('quiz-score');
    const messageEl = document.getElementById('quiz-message');

    if (container) container.classList.add('hidden');
    if (resultEl) resultEl.classList.remove('hidden');

    const total = CONFIG.quiz.questions.length;
    const pct = score / total;

    if (scoreEl) {
      scoreEl.textContent = `${score} / ${total}`;
      Transitions.pop(scoreEl);
    }

    // Pick message based on score
    let msg = '';
    if (pct === 1) msg = CONFIG.quiz.messages.perfect;
    else if (pct >= 0.8) msg = CONFIG.quiz.messages.great;
    else if (pct >= 0.6) msg = CONFIG.quiz.messages.good;
    else if (pct >= 0.4) msg = CONFIG.quiz.messages.okay;
    else msg = CONFIG.quiz.messages.low;

    if (messageEl) messageEl.textContent = msg;

    // Confetti on good score
    if (pct >= 0.6) {
      Utils.confetti(80);
    }
  }

  function restart() {
    currentQuestion = 0;
    score = 0;

    const container = document.getElementById('quiz-container');
    const resultEl = document.getElementById('quiz-result');

    if (container) container.classList.remove('hidden');
    if (resultEl) resultEl.classList.add('hidden');

    showQuestion();
  }

  return { init };
})();
