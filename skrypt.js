let playerScore = 0;
let cpuScore = 0;

const targetScore = 100;
const playerDiceImg = document.getElementById('player-dice');
const cpuDiceImg = document.getElementById('cpu-dice');
const btnRoll = document.getElementById('btn-roll');
const playerLogScore = document.getElementById('player-score');
const cpuLogScore = document.getElementById('cpu-score');
const playerProgress = document.getElementById('player-progress');
const cpuProgress = document.getElementById('cpu-progress');
const msgContainer = document.getElementById('komunikat');
const winOverlay = document.getElementById('win-overlay');
const winTitle = document.getElementById('win-title');
const winDesc = document.getElementById('win-desc');

function rzucKostkami() {
  btnRoll.disabled = true;
  msgContainer.textContent = 'Losowanie...';

  playerDiceImg.classList.add('rolling');
  cpuDiceImg.classList.add('rolling');

  const duration = 1000;
  const intervalTime = 60;
  let elapsed = 0;

  const rollInterval = setInterval(() => {
    const tempPlayerRoll = Math.floor(Math.random() * 6) + 1;
    const tempCpuRoll = Math.floor(Math.random() * 6) + 1;

    playerDiceImg.src = tempPlayerRoll + '.png';
    cpuDiceImg.src = tempCpuRoll + '.png';

    elapsed += intervalTime;

    if (elapsed >= duration) {
      clearInterval(rollInterval);
      zakonczRzut();
    }
  }, intervalTime);
}

function zakonczRzut() {
  const playerRoll = Math.floor(Math.random() * 6) + 1;
  const cpuRoll = Math.floor(Math.random() * 6) + 1;

  playerDiceImg.src = playerRoll + '.png';
  cpuDiceImg.src = cpuRoll + '.png';

  playerDiceImg.classList.remove('rolling');
  cpuDiceImg.classList.remove('rolling');

  playerScore += playerRoll;
  cpuScore += cpuRoll;

  const playerPercent = Math.min((playerScore / targetScore) * 100, 100);
  const cpuPercent = Math.min((cpuScore / targetScore) * 100, 100);

  playerLogScore.textContent = playerScore;
  cpuLogScore.textContent = cpuScore;
  playerProgress.style.width = `${playerPercent}%`;
  cpuProgress.style.width = `${cpuPercent}%`;

  let roundMsg = `Gracz: ${playerRoll}. Komputer: ${cpuRoll}.`;
  if (playerRoll > cpuRoll) {
    roundMsg += ' Wygrałeś rundę.';
  } else if (playerRoll < cpuRoll) {
    roundMsg += ' Komputer wygrał rundę.';
  } else {
    roundMsg += ' Remis.';
  }
  msgContainer.textContent = roundMsg;

  if (playerScore >= targetScore || cpuScore >= targetScore) {
    setTimeout(() => {
      pokazEkranKoncowy();
    }, 600);
  } else {
    btnRoll.disabled = false;
  }
}

function pokazEkranKoncowy() {
  winOverlay.classList.add('active');

  if (playerScore >= targetScore && cpuScore >= targetScore) {
    if (playerScore > cpuScore) {
      winTitle.textContent = 'Wygrałeś';
      winTitle.className = 'modal-title winner-player';
      winDesc.textContent = `Wynik: ${playerScore} do ${cpuScore}`;
    } else if (cpuScore > playerScore) {
      winTitle.textContent = 'Komputer wygrał';
      winTitle.className = 'modal-title winner-cpu';
      winDesc.textContent = `Wynik: ${cpuScore} do ${playerScore}`;
    } else {
      winTitle.textContent = 'Remis';
      winTitle.className = 'modal-title winner-draw';
      winDesc.textContent = `Wynik: ${playerScore} do ${cpuScore}`;
    }
  } else if (playerScore >= targetScore) {
    winTitle.textContent = 'Wygrałeś';
    winTitle.className = 'modal-title winner-player';
    winDesc.textContent = `Wynik: ${playerScore} do ${cpuScore}`;
  } else {
    winTitle.textContent = 'Komputer wygrał';
    winTitle.className = 'modal-title winner-cpu';
    winDesc.textContent = `Wynik: ${cpuScore} do ${playerScore}`;
  }
}

function zresetujGre() {
  playerScore = 0;
  cpuScore = 0;

  playerLogScore.textContent = '0';
  cpuLogScore.textContent = '0';
  playerProgress.style.width = '0%';
  cpuProgress.style.width = '0%';
  playerDiceImg.src = '1.png';
  cpuDiceImg.src = '1.png';

  msgContainer.textContent = 'Cel: 100 punktów';
  winOverlay.classList.remove('active');
  btnRoll.disabled = false;
}