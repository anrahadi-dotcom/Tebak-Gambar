// Dummy gambar sementara. Ganti emoji ini dengan URL gambar milikmu nanti.
const imageDeck = [
  { face: '🍋', tone: '#f9f4d9', name: 'lemon' }, { face: '🍓', tone: '#f8e7e4', name: 'stroberi' },
  { face: '🍊', tone: '#f9eadb', name: 'jeruk' }, { face: '🍇', tone: '#eee8f4', name: 'anggur' },
  { face: '🍐', tone: '#edf2de', name: 'pir' }, { face: '🍒', tone: '#f4e5e4', name: 'ceri' },
  { face: '🥝', tone: '#e8f0df', name: 'kiwi' }, { face: '🍉', tone: '#f7e9e3', name: 'semangka' },
  { face: '🍍', tone: '#f4efd9', name: 'nanas' }, { face: '🥥', tone: '#eee9e0', name: 'kelapa' },
  { face: '🫐', tone: '#e8eaf4', name: 'blueberry' }, { face: '🍑', tone: '#f7e8dd', name: 'persik' }
];

const board = document.querySelector('#board');
const moveOutput = document.querySelector('#moves');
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
    if (gameMode !== 'solo') {
      if (gameMode === 'computer') {
        playerTimes[currentPlayer - 1] = Math.max(0, playerTimes[currentPlayer - 1] - 1);
        if (playerTimes[currentPlayer - 1] === 0) {
          timeOutput.textContent = formatTime(seconds);
          updateTurnDisplay();
          window.clearInterval(timerId);
          finishGame(currentPlayer);
          return;
        }
      } else {
        playerTimes[currentPlayer - 1] += 1;
      }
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
  return gameMode === 'computer' ? 'Komputer' : 'Pemain 2';
}

function updateTurnDisplay() {
  if (gameMode === 'solo') {
    turnStrip.hidden = true;
    return;
  }
  turnStrip.hidden = false;
  turnLabel.textContent = computerThinking && gameMode === 'computer' && currentPlayer === 2
    ? 'Komputer sedang memilih kartu...'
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
  winOverlay.hidden = true;
  moveOutput.textContent = '00';
  timeOutput.textContent = '00:00';

  const pairCount = boardDifficulty === 'easy' ? 6 : boardDifficulty === 'hard' ? 12 : 8;
  const cards = shuffle(imageDeck.slice(0, pairCount).flatMap((item, index) => [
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
      ? `<img class="card-image" src="${item.src}" alt="">`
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

document.querySelector('#restart').addEventListener('click', newGame);
document.querySelector('#playAgain').addEventListener('click', newGame);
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
const gameScreen = document.querySelector('#gameScreen');
const modeOptions = [...document.querySelectorAll('.mode-option')];
const gameModeOptions = [...document.querySelectorAll('.play-mode')];
const setupPreviewCount = document.querySelector('#setupPreviewCount');

function clearGameModeSelection() {
  gameModeOptions.forEach((item) => {
    item.classList.remove('is-selected');
    item.setAttribute('aria-pressed', 'false');
  });
}

function showAppPage(page) {
  mainMenu.hidden = page !== 'menu';
  setupPage.hidden = page !== 'setup';
  gameScreen.hidden = page !== 'game';
}

function updateSetupPreviewCount() {
  const cardCount = { easy: 12, normal: 16, hard: 24 }[boardDifficulty] || 16;
  setupPreviewCount.textContent = `${cardCount} KARTU`;
}

gameModeOptions.forEach((option) => {
  option.addEventListener('click', () => {
    gameMode = option.dataset.gameMode;
    const setupCopy = {
      solo: { label: 'SENDIRI', title: 'Main sendiri', description: 'Pilih jumlah kartu, lalu cari semua pasanganya.' },
      local: { label: 'DENGAN TEMAN', title: 'Bermain dengan teman', description: 'Pilih papan. Kalian akan bergilir di device yang sama.' },
      computer: { label: 'LAWAN BOT', title: 'Lawan komputer', description: 'Atur papan, kemampuan bot, dan batas waktu permainan.' }
    }[gameMode];
    updateMenuTip();
    document.querySelector('#computerSettings').hidden = gameMode !== 'computer';
    document.querySelector('#setupModeLabel').textContent = setupCopy.label;
    document.querySelector('#setupTitle').textContent = setupCopy.title;
    document.querySelector('#setupDescription').textContent = setupCopy.description;
    gameModeOptions.forEach((item) => {
      const selected = item === option;
      item.classList.toggle('is-selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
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

document.querySelector('#startGame').addEventListener('click', () => {
  newGame();
  showAppPage('game');
  document.querySelector('#board .card')?.focus();
});

function returnToMenu() {
  gameId += 1;
  clearPendingCardClick();
  window.clearInterval(timerId);
  timerId = null;
  winOverlay.hidden = true;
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
