// Dummy gambar sementara. Ganti emoji ini dengan URL gambar milikmu nanti.
const imageDeck = [
  { face: '🍋', tone: '#f9f4d9', name: 'lemon' }, { face: '🍓', tone: '#f8e7e4', name: 'stroberi' },
  { face: '🍊', tone: '#f9eadb', name: 'jeruk' }, { face: '🍇', tone: '#eee8f4', name: 'anggur' },
  { face: '🍐', tone: '#edf2de', name: 'pir' }, { face: '🍒', tone: '#f4e5e4', name: 'ceri' },
  { face: '🥝', tone: '#e8f0df', name: 'kiwi' }, { face: '🍉', tone: '#f7e9e3', name: 'semangka' },
  { face: '🍍', tone: '#f4efd9', name: 'nanas' }, { face: '🥥', tone: '#eee9e0', name: 'kelapa' },
  { face: '🫐', tone: '#e8eaf4', name: 'blueberry' }, { face: '🍑', tone: '#f7e8dd', name: 'persik' }
];

const pixelatedDeck = [
  { name: 'Penyihir pixel', src: 'src/images/assets/download__17_-removebg-preview.png', tone: '#efeff0', pixelated: true },
  { name: 'Tumpukan tengkorak', src: 'src/images/assets/download__18_-removebg-preview.png', tone: '#f2eadc', pixelated: true },
  { name: 'Topeng pixel', src: 'src/images/assets/download__20_-removebg-preview.png', tone: '#eeeefa', pixelated: true },
  { name: 'Jaring laba-laba', src: 'src/images/assets/pixel_art_spider_web_icon_on_white_background-removebg-preview.png', tone: '#f0f0ee', pixelated: true },
  { name: 'Spider-Man', src: 'src/images/assets/Spider-Man__Tobey_Maguire_-removebg-preview.png', tone: '#f3eeee', pixelated: true },
  { name: 'Kucing pixel', src: 'src/images/assets/WhatsApp_Image_2026-11-28_at_18.44.51-removebg-preview.png', tone: '#f0f0ed', pixelated: true },
  { name: 'Laba-laba pixel', src: 'src/images/assets/WhatsApp_Image_2026-11-28_at_19.07.11__1_-removebg-preview.png', tone: '#f0efed', pixelated: true },
  { name: 'Pita pixel', src: 'src/images/assets/WhatsApp_Image_2026-11-28_at_19.07.11-removebg-preview.png', tone: '#efefef', pixelated: true },
  { name: 'Hati pixel', src: 'src/images/assets/WhatsApp_Image_2026-11-28_at_19.07.12__1_-removebg-preview.png', tone: '#f2e9eb', pixelated: true },
  { name: 'Permata pixel', src: 'src/images/assets/WhatsApp_Image_2026-11-28_at_19.07.28-removebg-preview.png', tone: '#f1edf2', pixelated: true },
  { name: 'Kelelawar pixel', src: 'src/images/assets/WhatsApp_Image_2026-11-28_at_19.07.29-removebg-preview.png', tone: '#efeff1', pixelated: true },
  { name: 'Jaring neon', src: 'src/images/assets/pixel_art_spider_web_icon_on_white_background-removebg-preview.png', tone: '#edf1e8', pixelated: true, imageFilter: 'hue-rotate(85deg) saturate(1.4)' }
];

const board = document.querySelector('#board');
const moveOutput = document.querySelector('#moves');
const movesLabel = document.querySelector('#movesLabel');
const timeOutput = document.querySelector('#time');
const pairOutput = document.querySelector('#pairs');
let boardDifficulty = 'normal';
const aiDifficulty = document.querySelector('#aiDifficulty');
const timeControl = document.querySelector('#timeControl');
const winOverlay = document.querySelector('#winOverlay');
const winMessage = document.querySelector('#winMessage');
const winTitle = document.querySelector('#winTitle');
const winEyebrow = document.querySelector('#winEyebrow');
const winSparkle = document.querySelector('#winSparkle');
const gameFooter = document.querySelector('#gameFooter');
const restartButton = document.querySelector('#restart');
const backToMenuButton = document.querySelector('#backToMenu');
const defaultRestartMarkup = restartButton.innerHTML;
const defaultBackLabel = backToMenuButton.textContent;
const defaultBackAriaLabel = backToMenuButton.getAttribute('aria-label');
const playAgainButton = document.querySelector('#playAgain');
const resultMenuButton = document.querySelector('#resultMenu');
const defaultPlayAgainMarkup = playAgainButton.innerHTML;
const defaultResultMenuLabel = resultMenuButton.textContent;
const sequenceHud = document.querySelector('#sequenceHud');
const sequenceGameLevel = document.querySelector('#sequenceGameLevel');
const sequenceAccuracyOutput = document.querySelector('#sequenceAccuracy');
const sequenceProgressOutput = document.querySelector('#sequenceProgress');
const sequenceStatus = document.querySelector('#sequenceStatus');
const sequenceGrid = document.querySelector('#sequenceLevelGrid');
const sequenceBestLabel = document.querySelector('#sequenceBestLabel');
const sequenceSelectedLabel = document.querySelector('#sequenceSelectedLabel');
const sequenceMilestone = document.querySelector('#sequenceMilestone');
const sequenceChallenge = document.querySelector('#sequenceChallenge');
const sequenceLengthPreview = document.querySelector('#sequenceLengthPreview');
const sequenceTempoPreview = document.querySelector('#sequenceTempoPreview');
const startSequenceButton = document.querySelector('#startSequenceLevel');
const pageTitle = document.querySelector('#page-title');
const introEyebrow = document.querySelector('.intro .eyebrow');
const introCopy = document.querySelector('.intro .intro-copy');
const defaultIntro = { title: pageTitle.innerHTML, eyebrow: introEyebrow.textContent, copy: introCopy.textContent };
const feedbackToast = document.querySelector('#feedbackToast');
const turnStrip = document.querySelector('#turnStrip');
const turnLabel = document.querySelector('#turnLabel');
const scoreOne = document.querySelector('#scoreOne');
const scoreTwo = document.querySelector('#scoreTwo');
const scoreNameOne = document.querySelector('#scoreNameOne');
const scoreNameTwo = document.querySelector('#scoreNameTwo');
const timeOne = document.querySelector('#timeOne');
const timeTwo = document.querySelector('#timeTwo');
let firstCard = null;
let locked = false;
let moves = 0;
let matched = 0;
let seconds = 0;
let timerId = null;
let started = false;
let gameMode = 'solo';
let playerName = 'Kamu';
let currentPlayer = 1;
let scores = [0, 0];
let playerTimes = [0, 0];
let gameId = 0;
let computerMemory = new Map();
let gameOver = false;
let computerThinking = false;
let inputBlockedUntil = 0;
let feedbackTimer = null;
let pendingCard = null;
let pendingCardTimer = null;
let sequenceLevel = 1;
let sequenceSelectedLevel = 1;
let sequencePattern = [];
let sequenceInputIndex = 0;
let sequenceInputCount = 0;
let sequenceCorrectInputs = 0;
let sequenceScore = 0;
let sequenceInputEnabled = false;
let sequenceLevelPassed = false;
const sequenceProgressKey = 'pairly-sequence-highest-completed';
let sequenceHighestCompleted = readSequenceProgress();

function showFeedback(message, type) {
  if (!feedbackToast) return;
  window.clearTimeout(feedbackTimer);
  feedbackToast.textContent = message;
  feedbackToast.className = `feedback-toast is-visible ${type}`;
  feedbackTimer = window.setTimeout(() => feedbackToast.classList.remove('is-visible'), 1100);
}

function flipCard(card, flipped) {
  const wasFlipped = card.classList.contains('is-flipped');
  if (wasFlipped === flipped) return;
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    inputBlockedUntil = Math.max(inputBlockedUntil, Date.now() + 300);
  }
  card.classList.toggle('is-flipped', flipped);
  card.setAttribute('aria-pressed', String(flipped));
}

function clearPendingCardClick() {
  window.clearTimeout(pendingCardTimer);
  pendingCardTimer = null;
  pendingCard = null;
}

const menuTips = {
  solo: {
    easy: 'Santai saja: buka dua kartu dan ingat posisi gambarnya.',
    normal: 'Ingat posisi kartu yang sudah terbuka agar langkahmu lebih hemat.',
    hard: 'Ada 24 kartu. Perhatikan posisi setiap gambar sebelum memilih lagi.'
  },
  local: {
    easy: 'Kumpulkan pasangan terbanyak. Kalau tebakan meleset, giliran temanmu.',
    normal: 'Ingat kartu yang dibuka temanmu untuk membantu giliran berikutnya.',
    hard: 'Banyak kartu berarti banyak peluang mengingat pilihan temanmu.'
  },
  computer: {
    easy: 'Santai saja, easy mode, ingat posisi kartunya dan menangkan gamenya!',
    normal: 'Sudah mulai susah nih, manfaatkan ingatan mu dan instingmu.',
    hard: 'Susah! ingat semua posisi kartu manfaatkan ingatan dan instingmu!'
  }
};

const sequenceLengths = [3, 3, 4, 4, 5, 6, 6, 7, 7, 8, 8, 8, 9, 9, 10, 10, 11, 11, 12, 13];
const sequenceIntervals = [850, 850, 830, 810, 790, 740, 720, 700, 680, 660, 620, 590, 560, 530, 500, 460, 430, 400, 370, 340];
const sequenceMilestones = ['Beginner', 'Intermediate', 'Advanced', 'Master'];

function readSequenceProgress() {
  try {
    const saved = Number(window.localStorage.getItem(sequenceProgressKey)) || 0;
    return Math.min(20, Math.max(0, Math.floor(saved)));
  } catch {
    return 0;
  }
}

function saveSequenceProgress() {
  try {
    window.localStorage.setItem(sequenceProgressKey, String(sequenceHighestCompleted));
  } catch {
    // Progress still works for this session if storage is unavailable.
  }
}

function getSequenceConfig(level) {
  const index = Math.min(20, Math.max(1, level)) - 1;
  const group = Math.floor(index / 5);
  const length = sequenceLengths[index];
  const interval = sequenceIntervals[index];
  const challenges = [
    `Kenali urutan pendek: ${length} langkah yang tampil satu per satu.`,
    `Urutan mulai panjang: ingat ${length} langkah tanpa tertukar.`,
    `Tempo semakin cepat: ulangi ${length} langkah dengan fokus.`,
    `Urutan panjang dan cepat: hafalkan ${length} langkah dengan tepat.`
  ];
  return {
    level: index + 1,
    length,
    interval,
    flash: Math.max(150, Math.round(interval * 0.52)),
    milestone: sequenceMilestones[group],
    challenge: challenges[group]
  };
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function formatTime(value) {
  const mins = Math.floor(value / 60).toString().padStart(2, '0');
  const secs = (value % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

function getTimeLimit() {
  return { flash: 30, rush: 45, focus: 60 }[timeControl.value] || 45;
}

function startTimer() {
  if (started) return;
  started = true;
  timerId = window.setInterval(() => {
    seconds += 1;
    if (gameMode === 'computer') {
      playerTimes[currentPlayer - 1] = Math.max(0, playerTimes[currentPlayer - 1] - 1);
      if (playerTimes[currentPlayer - 1] === 0) {
        timeOutput.textContent = formatTime(seconds);
        updateTurnDisplay();
        window.clearInterval(timerId);
        finishGame(currentPlayer);
        return;
      }
      updateTurnDisplay();
    } else if (gameMode === 'local') {
      playerTimes[currentPlayer - 1] += 1;
      updateTurnDisplay();
    }
    timeOutput.textContent = formatTime(seconds);
  }, 1000);
}

function handleCardClick(event) {
  if (gameOver) return;
  if (gameMode === 'computer' && currentPlayer === 2) return;
  pickCard(event.currentTarget);
}

function pickCard(card) {
  if (gameOver || locked || card === firstCard || card.classList.contains('is-matched')) return;
  if (Date.now() < inputBlockedUntil) {
    if (!pendingCard) {
      pendingCard = card;
      const thisGame = gameId;
      pendingCardTimer = window.setTimeout(() => {
        const queuedCard = pendingCard;
        pendingCard = null;
        pendingCardTimer = null;
        if (thisGame === gameId && queuedCard && !gameOver && !locked) pickCard(queuedCard);
      }, inputBlockedUntil - Date.now() + 20);
    }
    return;
  }
  startTimer();
  computerMemory.set(card.dataset.cardId, card.dataset.name);
  flipCard(card, true);

  if (!firstCard) {
    firstCard = card;
    return;
  }

  moves += 1;
  moveOutput.textContent = moves.toString().padStart(2, '0');
  const isMatch = firstCard.dataset.name === card.dataset.name;

  if (isMatch) {
    firstCard.classList.add('is-matched');
    card.classList.add('is-matched');
    firstCard.setAttribute('aria-label', `Pasangan ${card.dataset.name}, ditemukan`);
    card.setAttribute('aria-label', `Pasangan ${card.dataset.name}, ditemukan`);
    matched += 1;
    firstCard.classList.add('is-match-pop');
    card.classList.add('is-match-pop');
    showFeedback(gameMode === 'solo' ? 'Pasangan ditemukan!' : 'MATCH! +1 poin', 'match');
    pairOutput.textContent = `${matched} / ${Number(boardDifficulty === 'easy' ? 6 : boardDifficulty === 'hard' ? 12 : 8)}`;
    if (gameMode !== 'solo') {
      scores[currentPlayer - 1] += 1;
      updateTurnDisplay();
    }
    firstCard = null;
    if (matched === Number(pairOutput.textContent.split(' / ')[1])) {
      finishGame();
    } else if (gameMode === 'computer' && currentPlayer === 2) {
      runComputerTurn(gameId);
    }
  } else {
    locked = true;
    const previous = firstCard;
    previous.classList.add('is-mismatch');
    card.classList.add('is-mismatch');
    showFeedback('Belum cocok!', 'mismatch');
    firstCard = null;
    const thisGame = gameId;
    window.setTimeout(() => {
      if (thisGame !== gameId || gameOver) return;
      previous.classList.remove('is-mismatch');
      card.classList.remove('is-mismatch');
      flipCard(previous, false);
      flipCard(card, false);
      locked = false;
      if (gameMode !== 'solo') switchTurn();
    }, 850);
  }
}

function playerLabel(player) {
  if (player === 1) return playerName;
  return gameMode === 'computer' ? 'Bot' : 'Pemain 2';
}

function updateTurnDisplay() {
  if (gameMode === 'solo' || gameMode === 'sequence') {
    turnStrip.hidden = true;
    return;
  }
  turnStrip.hidden = false;
  turnLabel.textContent = computerThinking && gameMode === 'computer' && currentPlayer === 2
    ? 'Bot sedang memilih kartu...'
    : `Giliran ${currentPlayer === 1 ? 'kamu' : playerLabel(currentPlayer)}`;
  scoreNameOne.textContent = playerLabel(1);
  scoreNameTwo.textContent = playerLabel(2);
  scoreOne.textContent = String(scores[0]);
  scoreTwo.textContent = String(scores[1]);
  const clockLabel = gameMode === 'computer' ? 'SISA' : '⏱';
  timeOne.textContent = `${clockLabel} ${formatTime(playerTimes[0])}`;
  timeTwo.textContent = `${clockLabel} ${formatTime(playerTimes[1])}`;
  turnStrip.dataset.player = String(currentPlayer);
}

function updateMenuTip() {
  const clockHelp = {
    flash: '30 detik per pemain · tanpa tambahan waktu, mode full focus',
    rush: '45 detik per pemain · tanpa tambahan waktu, sedikit kelonggaran',
    focus: '1 menit per pemain · tanpa tambahan waktu, sangat santai'
  }[timeControl.value];
  document.querySelector('#timeControlHelp').textContent = clockHelp;

  let tip = menuTips[gameMode]?.[boardDifficulty] || menuTips.solo.normal;
  if (gameMode === 'computer') {
    const aiTips = {
      easy: 'Bot Casual memilih kartu secara acak dan tidak mengingat kartu sebelumnya.',
      medium: 'Bot Skilled kadang mengingat kartu yang pernah terbuka, jadi manfaatkan tiap giliran.',
      hard: 'Bot Expert selalu mengingat kartu yang pernah terbuka. Cari pasangan secepat mungkin.'
    };
    const timeTips = {
      flash: 'Flash hanya memberi 30 detik per pemain, jadi pilih pasangan yang paling kamu ingat.',
      rush: 'Rush memberi 45 detik per pemain. Jaga tempo sambil mengingat posisi kartu.',
      focus: 'Focus memberi 1 menit per pemain. Gunakan waktu untuk mengamati kartu dengan tenang.'
    };
    tip += ` ${aiTips[aiDifficulty.value]} ${timeTips[timeControl.value]}`;
  }
  document.querySelector('#menuTipText').textContent = tip;
}

function switchTurn() {
  if (gameOver) return;
  currentPlayer = currentPlayer === 1 ? 2 : 1;
  computerThinking = false;
  updateTurnDisplay();
  if (gameMode === 'computer' && currentPlayer === 2) runComputerTurn(gameId);
}

function runComputerTurn(thisGame) {
  const hiddenCards = [...board.querySelectorAll('.card:not(.is-flipped):not(.is-matched)')];
  if (thisGame !== gameId || gameOver || hiddenCards.length < 2) return;
  computerThinking = true;
  updateTurnDisplay();
  const useMemory = aiDifficulty.value === 'hard' || (aiDifficulty.value === 'medium' && Math.random() < 0.65);
  let first;
  let rememberedSecond;
  for (let i = 0; useMemory && i < hiddenCards.length && !rememberedSecond; i += 1) {
    const rememberedName = computerMemory.get(hiddenCards[i].dataset.cardId);
    if (!rememberedName) continue;
    rememberedSecond = hiddenCards.slice(i + 1).find((card) => computerMemory.get(card.dataset.cardId) === rememberedName);
    if (rememberedSecond) first = hiddenCards[i];
  }
  if (!first) first = hiddenCards[Math.floor(Math.random() * hiddenCards.length)];
  window.setTimeout(() => {
    if (thisGame !== gameId || gameOver || currentPlayer !== 2) return;
    pickCard(first);
    const remaining = [...board.querySelectorAll('.card:not(.is-flipped):not(.is-matched)')];
    const rememberedMatch = useMemory
      ? remaining.find((card) => computerMemory.get(card.dataset.cardId) === first.dataset.name)
      : null;
    const second = rememberedMatch || rememberedSecond || remaining[Math.floor(Math.random() * remaining.length)];
    if (!second) return;
    window.setTimeout(() => {
      if (thisGame !== gameId || gameOver || currentPlayer !== 2) return;
      pickCard(second);
    }, 650);
  }, 650);
}

function finishGame(timeoutPlayer = null) {
  window.clearInterval(timerId);
  clearPendingCardClick();
  gameOver = true;
  computerThinking = false;
  winOverlay.classList.remove('is-sequence-success');
  const victoryLabel = (winner) => {
    if (winner === 1) return 'KAMU MENANG';
    return 'GAME OVER';
  };

  if (gameMode === 'solo') {
    winEyebrow.textContent = 'SOLO COMPLETE';
    winTitle.textContent = 'Semua ketemu.';
    winSparkle.textContent = '✳';
    winMessage.textContent = `${pairOutput.textContent} pasangan · ${moves} langkah · selesai ${formatTime(seconds)}.`;
  } else if (timeoutPlayer) {
    const isDraw = scores[0] === scores[1];
    const winnerNumber = scores[0] > scores[1] ? 1 : 2;
    const winner = playerLabel(winnerNumber);
    winEyebrow.textContent = isDraw ? 'DRAW' : victoryLabel(winnerNumber);
    winTitle.textContent = isDraw ? 'Hasil seri!' : `${winner} menang!`;
    winSparkle.textContent = isDraw ? '↔' : '✦';
    const remaining = gameMode === 'computer'
      ? ` Sisa waktu ${playerLabel(1)} ${formatTime(playerTimes[0])} · ${playerLabel(2)} ${formatTime(playerTimes[1])}.`
      : '';
    winMessage.textContent = `Waktu ${playerLabel(timeoutPlayer)} habis. Skor ${scores[0]} – ${scores[1]} · ${pairOutput.textContent} pasangan.${remaining}`;
  } else {
    const isDraw = scores[0] === scores[1];
    const winnerNumber = scores[0] > scores[1] ? 1 : 2;
    const winner = playerLabel(winnerNumber);
    winEyebrow.textContent = isDraw ? 'DRAW' : victoryLabel(winnerNumber);
    winTitle.textContent = isDraw ? 'Hasil seri!' : `${winner} menang!`;
    winSparkle.textContent = isDraw ? '↔' : '✦';
    winMessage.textContent = `Skor ${scores[0]} – ${scores[1]} · ${pairOutput.textContent} pasangan · ${formatTime(seconds)}.`;
  }
  winOverlay.hidden = false;
  document.querySelector('#playAgain').focus();
}

function newGame() {
  gameId += 1;
  clearPendingCardClick();
  window.clearInterval(timerId);
  timerId = null;
  firstCard = null;
  locked = true;
  moves = 0;
  matched = 0;
  seconds = 0;
  started = false;
  gameOver = false;
  computerThinking = false;
  inputBlockedUntil = 0;
  currentPlayer = 1;
  scores = [0, 0];
  playerTimes = gameMode === 'computer' ? [getTimeLimit(), getTimeLimit()] : [0, 0];
  computerMemory = new Map();
  restoreGameIntro();
  winOverlay.classList.remove('is-sequence-success');
  winOverlay.hidden = true;
  moveOutput.textContent = '00';
  timeOutput.textContent = '00:00';

  const pairCount = boardDifficulty === 'easy' ? 6 : boardDifficulty === 'hard' ? 12 : 8;
  const cards = shuffle(getSelectedDeck().slice(0, pairCount).flatMap((item, index) => [
    { ...item, id: `${index}-a` }, { ...item, id: `${index}-b` }
  ]));

  board.dataset.size = boardDifficulty;
  board.innerHTML = '';
  pairOutput.textContent = `0 / ${pairCount}`;
  updateTurnDisplay();
  const previewGame = gameId;

  cards.forEach((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'card is-flipped';
    button.dataset.name = item.name;
    button.dataset.cardId = item.id;
    button.setAttribute('aria-label', `Pratinjau kartu ${index + 1}: ${item.name}`);
    button.setAttribute('aria-pressed', 'true');
    const picture = item.src
      ? `<img class="card-image${item.pixelated ? ' pixelated-image' : ''}" src="${item.src}" alt=""${item.imageFilter ? ` style="filter:${item.imageFilter}"` : ''}>`
      : `<span class="card-emoji">${item.face}</span>`;
    button.innerHTML = `<span class="card-inner"><span class="card-face card-back" aria-hidden="true"></span><span class="card-face card-front" style="--tone:${item.tone}" aria-hidden="true">${picture}</span></span>`;
    button.addEventListener('click', handleCardClick);
    board.append(button);
  });

  window.setTimeout(() => {
    if (previewGame !== gameId) return;
    const previewCards = [...board.querySelectorAll('.card')];
    let previewFinished = false;
    let previewFallbackId = null;
    const finishPreview = () => {
      if (previewGame !== gameId || previewFinished) return;
      previewFinished = true;
      window.clearTimeout(previewFallbackId);
      locked = false;
      startTimer();
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      previewCards.forEach((card, index) => {
        card.classList.remove('is-flipped');
        card.setAttribute('aria-label', `Kartu ${index + 1}, tertutup`);
        card.setAttribute('aria-pressed', 'false');
      });
      finishPreview();
      return;
    }
    let pending = previewCards.length;
    previewFallbackId = window.setTimeout(finishPreview, 350);
    const onPreviewFlip = (event) => {
      if (event.propertyName !== 'transform') return;
      pending -= 1;
      if (pending === 0) finishPreview();
    };
    previewCards.forEach((card, index) => {
      card.querySelector('.card-inner').addEventListener('transitionend', onPreviewFlip, { once: true });
      card.classList.remove('is-flipped');
      card.setAttribute('aria-label', `Kartu ${index + 1}, tertutup`);
      card.setAttribute('aria-pressed', 'false');
    });
  }, 500);
}

restartButton.addEventListener('click', () => {
  if (gameMode === 'sequence') startSequenceGame(sequenceLevel);
  else newGame();
});
document.querySelector('#playAgain').addEventListener('click', () => {
  if (gameMode !== 'sequence') {
    newGame();
    return;
  }
  startSequenceGame(sequenceLevelPassed && sequenceLevel < 20 ? sequenceLevel + 1 : sequenceLevel);
});
document.querySelector('#resultMenu').addEventListener('click', returnToMenu);
aiDifficulty.addEventListener('change', updateMenuTip);
timeControl.addEventListener('change', updateMenuTip);

const loginForm = document.querySelector('#loginForm');
const nameInput = document.querySelector('#nameInput');
const passwordInput = document.querySelector('#passwordInput');
const loginError = document.querySelector('#loginError');
const startForm = document.querySelector('#startForm');
const startWelcomeName = document.querySelector('#startWelcomeName');
const startButtonLabel = document.querySelector('#startButtonLabel');

startForm.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#startPage').hidden = true;
  document.querySelector('#gameApp').hidden = false;
  document.querySelector('#mainMenu').hidden = false;
  document.querySelector('#setupPage').hidden = true;
  document.querySelector('#gameScreen').hidden = true;
  document.querySelector('.play-mode').focus();
});

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const enteredName = nameInput.value.trim();
  if (!enteredName || !passwordInput.value) {
    loginError.textContent = 'Isi nama dan password dulu ya.';
    return;
  }

  playerName = enteredName;
  startWelcomeName.textContent = playerName;
  startButtonLabel.textContent = 'Start';
  document.querySelector('#loginGate').hidden = true;
  document.querySelector('#startPage').hidden = false;
  passwordInput.value = '';
  document.querySelector('#startForm button').focus();
});
loginForm.addEventListener('input', () => {
  loginError.textContent = '';
});

const mainMenu = document.querySelector('#mainMenu');
const setupPage = document.querySelector('#setupPage');
const sequencePage = document.querySelector('#sequencePage');
const gameScreen = document.querySelector('#gameScreen');
const modeOptions = [...document.querySelectorAll('.mode-option')];
const gameModeOptions = [...document.querySelectorAll('.play-mode')];
const setupPreviewCount = document.querySelector('#setupPreviewCount');
const cardTheme = document.querySelector('#cardTheme');
const setupPreviewFaces = [...document.querySelectorAll('.setup-preview-board .preview-card-face')];

function getSelectedDeck() {
  return cardTheme?.value === 'pixelated' ? pixelatedDeck : imageDeck;
}

function clearGameModeSelection() {
  gameModeOptions.forEach((item) => {
    item.classList.remove('is-selected');
    item.setAttribute('aria-pressed', 'false');
  });
}

function showAppPage(page) {
  mainMenu.hidden = page !== 'menu';
  setupPage.hidden = page !== 'setup';
  sequencePage.hidden = page !== 'sequence';
  gameScreen.hidden = page !== 'game';
}

function updateSetupPreviewCount() {
  const cardCount = { easy: 12, normal: 16, hard: 24 }[boardDifficulty] || 16;
  setupPreviewCount.textContent = `${cardCount} KARTU`;
}

function updateSetupPreviewTheme() {
  const deck = getSelectedDeck();
  setupPreviewFaces.forEach((previewCard, index) => {
    const item = deck[Math.floor(index / 2) % deck.length];
    previewCard.replaceChildren();
    if (item.src) {
      const image = document.createElement('img');
      image.className = 'preview-theme-image';
      image.src = item.src;
      image.alt = '';
      if (item.imageFilter) image.style.filter = item.imageFilter;
      previewCard.append(image);
    } else {
      previewCard.textContent = item.face;
    }
  });
}

function updateSequenceLevelPreview() {
  const config = getSequenceConfig(sequenceSelectedLevel);
  sequenceSelectedLabel.textContent = String(config.level);
  sequenceMilestone.textContent = config.milestone;
  sequenceChallenge.textContent = config.challenge;
  sequenceLengthPreview.textContent = `${config.length} ketukan`;
  sequenceTempoPreview.textContent = config.interval >= 700 ? 'Santai' : config.interval >= 500 ? 'Cepat' : 'Sangat cepat';
  startSequenceButton.innerHTML = `Mulai Level ${config.level} <span aria-hidden="true">→</span>`;
}

function renderSequenceLevels() {
  const unlockedThrough = Math.min(20, sequenceHighestCompleted + 1);
  sequenceBestLabel.textContent = `Tertinggi ${sequenceHighestCompleted}/20 · Terbuka sampai ${unlockedThrough}/20`;
  sequenceGrid.innerHTML = '';
  for (let level = 1; level <= 20; level += 1) {
    const unlocked = level <= unlockedThrough;
    const complete = level <= sequenceHighestCompleted;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'sequence-level-button';
    button.classList.toggle('is-complete', complete);
    button.classList.toggle('is-selected', level === sequenceSelectedLevel);
    button.disabled = !unlocked;
    button.setAttribute('aria-pressed', String(level === sequenceSelectedLevel));
    button.setAttribute('aria-label', `Level ${level}, ${getSequenceConfig(level).milestone}${complete ? ', selesai' : unlocked ? ', terbuka' : ', terkunci'}`);
    button.innerHTML = `<span>${level}</span><small>${complete ? '✓' : unlocked ? '·' : '🔒'}</small>`;
    button.addEventListener('click', () => {
      sequenceSelectedLevel = level;
      sequenceGrid.querySelectorAll('.sequence-level-button').forEach((item) => {
        const selected = item === button;
        item.classList.toggle('is-selected', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      updateSequenceLevelPreview();
    });
    sequenceGrid.append(button);
  }
  updateSequenceLevelPreview();
}

function openSequencePage() {
  sequenceSelectedLevel = Math.min(sequenceHighestCompleted + 1, 20) || 1;
  renderSequenceLevels();
  showAppPage('sequence');
  sequenceGrid.querySelector('.is-selected')?.focus();
}

function updateSequenceHud() {
  const accuracy = sequenceInputCount
    ? Math.round((sequenceCorrectInputs / sequenceInputCount) * 100)
    : 100;
  sequenceAccuracyOutput.textContent = `${accuracy}%`;
  sequenceProgressOutput.textContent = `${sequenceInputIndex} / ${sequencePattern.length}`;
  moveOutput.textContent = String(sequenceScore);
}

async function playSequence(thisGame) {
  sequenceInputEnabled = false;
  sequenceStatus.textContent = 'Perhatikan urutannya...';
  const wait = (duration) => new Promise((resolve) => window.setTimeout(resolve, duration));
  await wait(550);
  for (const padIndex of sequencePattern) {
    if (thisGame !== gameId || gameOver) return;
    const pad = board.querySelector(`[data-sequence-index="${padIndex}"]`);
    if (!pad) return;
    pad.classList.add('is-sequence-active');
    await wait(getSequenceConfig(sequenceLevel).flash);
    pad.classList.remove('is-sequence-active');
    await wait(Math.max(70, getSequenceConfig(sequenceLevel).interval - getSequenceConfig(sequenceLevel).flash));
  }
  if (thisGame !== gameId || gameOver) return;
  sequenceInputEnabled = true;
  board.querySelectorAll('.sequence-pad').forEach((pad) => { pad.disabled = false; });
  sequenceStatus.textContent = 'Giliranmu. Ulangi urutannya.';
}

function updateSequenceIntro(level) {
  introEyebrow.textContent = `MEMORY SEQUENCE · LEVEL ${level}`;
  pageTitle.innerHTML = 'Perhatikan urutannya.<br><span>Ulangi dengan tepat.</span>';
  introCopy.textContent = 'Tonton kartu yang menyala, lalu tekan dengan urutan yang sama.';
}

function restoreGameIntro() {
  pageTitle.innerHTML = defaultIntro.title;
  introEyebrow.textContent = defaultIntro.eyebrow;
  introCopy.textContent = defaultIntro.copy;
  movesLabel.textContent = 'LANGKAH';
  restartButton.innerHTML = defaultRestartMarkup;
  backToMenuButton.textContent = defaultBackLabel;
  backToMenuButton.setAttribute('aria-label', defaultBackAriaLabel);
  playAgainButton.innerHTML = defaultPlayAgainMarkup;
  resultMenuButton.textContent = defaultResultMenuLabel;
  sequenceHud.hidden = true;
  gameFooter.hidden = false;
  board.classList.remove('sequence-board');
}

function startSequenceGame(level) {
  sequenceLevel = Math.min(20, Math.max(1, level));
  sequenceSelectedLevel = sequenceLevel;
  gameMode = 'sequence';
  gameId += 1;
  const thisGame = gameId;
  clearPendingCardClick();
  window.clearInterval(timerId);
  timerId = null;
  firstCard = null;
  locked = true;
  started = false;
  seconds = 0;
  moves = 0;
  matched = 0;
  gameOver = false;
  computerThinking = false;
  inputBlockedUntil = 0;
  sequenceInputEnabled = false;
  sequenceLevelPassed = false;
  sequenceInputIndex = 0;
  sequenceInputCount = 0;
  sequenceCorrectInputs = 0;
  sequenceScore = 0;
  const config = getSequenceConfig(sequenceLevel);
  sequencePattern = Array.from({ length: config.length }, () => Math.floor(Math.random() * Math.min(9, imageDeck.length)));
  winOverlay.hidden = true;
  winOverlay.classList.remove('is-sequence-success');
  winEyebrow.textContent = 'LEVEL CLEAR';
  winTitle.textContent = 'Semua ketemu.';
  winSparkle.textContent = '✳';
  winMessage.textContent = 'Kamu menyelesaikan permainan.';
  playAgainButton.innerHTML = defaultPlayAgainMarkup;
  resultMenuButton.textContent = defaultResultMenuLabel;
  updateSequenceIntro(sequenceLevel);
  movesLabel.textContent = 'SKOR';
  moveOutput.textContent = '0';
  timeOutput.textContent = '00:00';
  sequenceGameLevel.textContent = String(sequenceLevel);
  sequenceHud.hidden = false;
  sequenceStatus.textContent = 'Siap melihat urutannya...';
  sequenceProgressOutput.textContent = `0 / ${config.length}`;
  sequenceAccuracyOutput.textContent = '100%';
  gameFooter.hidden = true;
  turnStrip.hidden = true;
  board.classList.add('sequence-board');
  board.dataset.size = 'sequence';
  board.innerHTML = '';
  imageDeck.slice(0, 9).forEach((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'card sequence-pad';
    button.dataset.sequenceIndex = String(index);
    button.setAttribute('aria-label', `Pilihan ${item.name}`);
    button.setAttribute('aria-pressed', 'false');
    button.disabled = true;
    button.innerHTML = `<span class="sequence-pad-content">${item.face}</span>`;
    button.addEventListener('click', handleSequencePadClick);
    board.append(button);
  });
  backToMenuButton.textContent = '← Level';
  backToMenuButton.setAttribute('aria-label', 'Kembali ke daftar level');
  restartButton.innerHTML = 'Ulang level <span aria-hidden="true">↻</span>';
  showAppPage('game');
  void playSequence(thisGame);
}

function handleSequencePadClick(event) {
  if (gameOver || !sequenceInputEnabled) return;
  startTimer();
  const pad = event.currentTarget;
  const pickedIndex = Number(pad.dataset.sequenceIndex);
  sequenceInputCount += 1;
  pad.classList.add('is-sequence-active');
  window.setTimeout(() => pad.classList.remove('is-sequence-active'), 180);
  if (pickedIndex !== sequencePattern[sequenceInputIndex]) {
    updateSequenceHud();
    sequenceStatus.textContent = 'Urutannya belum tepat.';
    finishSequenceLevel(false);
    return;
  }
  sequenceInputIndex += 1;
  sequenceCorrectInputs += 1;
  sequenceScore += 100;
  updateSequenceHud();
  if (sequenceInputIndex === sequencePattern.length) {
    sequenceScore += sequenceLevel * 25;
    updateSequenceHud();
    finishSequenceLevel(true);
    return;
  }
  sequenceStatus.textContent = `Benar. Lanjutkan urutan ${sequenceInputIndex} dari ${sequencePattern.length}.`;
}

function finishSequenceLevel(passed) {
  window.clearInterval(timerId);
  timerId = null;
  gameOver = true;
  sequenceInputEnabled = false;
  sequenceLevelPassed = passed;
  board.querySelectorAll('.sequence-pad').forEach((pad) => { pad.disabled = true; });
  if (passed) {
    sequenceHighestCompleted = Math.max(sequenceHighestCompleted, sequenceLevel);
    saveSequenceProgress();
    sequenceSelectedLevel = Math.min(sequenceLevel + 1, 20);
    renderSequenceLevels();
    winOverlay.classList.add('is-sequence-success');
    winEyebrow.textContent = 'LEVEL CLEAR';
    winTitle.textContent = sequenceLevel === 20 ? 'Master Sequence!' : `Level ${sequenceLevel} selesai!`;
    winSparkle.textContent = '✦';
    winMessage.textContent = `Skor ${sequenceScore} · Akurasi ${sequenceAccuracyOutput.textContent} · ${sequencePattern.length} langkah. Level tertinggi: ${sequenceHighestCompleted}/20.`;
    playAgainButton.textContent = sequenceLevel < 20 ? `Lanjut Level ${sequenceLevel + 1} →` : 'Mainkan ulang';
  } else {
    winOverlay.classList.remove('is-sequence-success');
    winEyebrow.textContent = 'URUTAN TERLEWAT';
    winTitle.textContent = `Coba lagi, Level ${sequenceLevel}`;
    winSparkle.textContent = '↻';
    winMessage.textContent = `Skor ${sequenceScore} · Akurasi ${sequenceAccuracyOutput.textContent} · ${sequenceInputIndex} dari ${sequencePattern.length} langkah benar. Level tertinggi: ${sequenceHighestCompleted}/20.`;
    playAgainButton.textContent = 'Ulangi level';
  }
  resultMenuButton.textContent = 'Pilih level';
  winOverlay.hidden = false;
  playAgainButton.focus();
}

gameModeOptions.forEach((option) => {
  option.addEventListener('click', () => {
    gameMode = option.dataset.gameMode;
    gameModeOptions.forEach((item) => {
      const selected = item === option;
      item.classList.toggle('is-selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    if (gameMode === 'sequence') {
      openSequencePage();
      return;
    }
    const setupCopy = {
      solo: { label: 'SENDIRI', title: 'Main sendiri', description: 'Pilih jumlah kartu, lalu cari semua pasanganya.' },
      local: { label: 'DENGAN TEMAN', title: 'Bermain dengan teman', description: 'Pilih papan. Kalian akan bergilir di device yang sama.' },
      computer: { label: 'LAWAN BOT', title: 'Lawan bot', description: 'Atur papan, kemampuan bot, dan batas waktu permainan.' }
    }[gameMode];
    updateMenuTip();
    document.querySelector('#computerSettings').hidden = gameMode !== 'computer';
    document.querySelector('#setupModeLabel').textContent = setupCopy.label;
    document.querySelector('#setupTitle').textContent = setupCopy.title;
    document.querySelector('#setupDescription').textContent = setupCopy.description;
    showAppPage('setup');
    document.querySelector('#setupTitle').focus();
  });
});

modeOptions.forEach((option) => {
  option.addEventListener('click', () => {
    boardDifficulty = option.dataset.mode;
    updateMenuTip();
    updateSetupPreviewCount();
    modeOptions.forEach((item) => {
      const selected = item === option;
      item.classList.toggle('is-selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
  });
});

cardTheme.addEventListener('change', updateSetupPreviewTheme);
updateSetupPreviewTheme();

document.querySelector('#startGame').addEventListener('click', () => {
  newGame();
  showAppPage('game');
  document.querySelector('#board .card')?.focus();
});
startSequenceButton.addEventListener('click', () => startSequenceGame(sequenceSelectedLevel));
document.querySelector('#sequenceBack').addEventListener('click', () => {
  showAppPage('menu');
  clearGameModeSelection();
  document.querySelector('#menuTitle').focus();
});

function returnToMenu() {
  gameId += 1;
  clearPendingCardClick();
  window.clearInterval(timerId);
  timerId = null;
  winOverlay.hidden = true;
  winOverlay.classList.remove('is-sequence-success');
  if (gameMode === 'sequence') {
    gameOver = false;
    sequenceInputEnabled = false;
    renderSequenceLevels();
    showAppPage('sequence');
    sequenceGrid.querySelector('.is-selected')?.focus();
    return;
  }
  showAppPage('menu');
  modeOptions.forEach((item) => {
    const selected = item.dataset.mode === boardDifficulty;
    item.classList.toggle('is-selected', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  clearGameModeSelection();
  document.querySelector('#menuTitle').focus();
}
document.querySelector('#setupBack').addEventListener('click', () => {
  showAppPage('menu');
  clearGameModeSelection();
  document.querySelector('#menuTitle').focus();
});
document.querySelector('#backToMenu').addEventListener('click', returnToMenu);

const menuPreview = document.querySelector('#menuPlaceholder');
const menuPreviewCards = [...document.querySelectorAll('#menuPlaceholder .preview-card')];
const previewWait = (duration) => new Promise((resolve) => window.setTimeout(resolve, duration));

function setPreviewCard(index, { flipped = true, matched = false, mismatch = false } = {}) {
  const card = menuPreviewCards[index];
  if (!card) return;
  card.classList.toggle('is-preview-flipped', flipped);
  card.classList.toggle('is-preview-matched', matched);
  card.classList.toggle('preview-match-pop', matched);
  card.classList.toggle('is-preview-mismatch', mismatch);
}

async function playMenuPreview() {
  while (menuPreview?.isConnected) {
    if (document.hidden || menuPreview.hidden) {
      await previewWait(500);
      continue;
    }

    menuPreviewCards.forEach((_, index) => setPreviewCard(index, { flipped: false, matched: false, mismatch: false }));

    // A mismatched guess flips back before the successful pairs are shown.
    setPreviewCard(0);
    await previewWait(480);
    setPreviewCard(3);
    setPreviewCard(0, { mismatch: true });
    setPreviewCard(3, { mismatch: true });
    await previewWait(650);
    setPreviewCard(0, { flipped: false });
    setPreviewCard(3, { flipped: false });
    await previewWait(380);

    // Three matching pairs reveal one by one and stay visible until the loop resets.
    const previewMatch = async (first, second) => {
      setPreviewCard(first);
      await previewWait(190);
      setPreviewCard(second);
      await previewWait(260);
      setPreviewCard(first, { matched: true });
      setPreviewCard(second, { matched: true });
      await previewWait(650);
    };
    await previewMatch(5, 6);
    await previewMatch(8, 3);
    await previewMatch(11, 0);
    await previewWait(1550);
  }
}

playMenuPreview();
