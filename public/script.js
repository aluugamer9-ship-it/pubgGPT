const playerInput = document.getElementById('playerName');
const searchBtn = document.getElementById('searchBtn');
const loadingEl = document.getElementById('loading');
const playerCard = document.getElementById('playerCard');
const statsGrid = document.getElementById('statsGrid');
const playerNameLabel = document.getElementById('playerNameLabel');
const kdValue = document.getElementById('kdValue');
const winsValue = document.getElementById('winsValue');
const matchesValue = document.getElementById('matchesValue');

const showLoading = (visible) => {
  loadingEl.classList.toggle('hidden', !visible);
  if (visible) {
    playerCard.classList.add('hidden');
    statsGrid.classList.add('hidden');
  }
};

const showStats = (data) => {
  playerNameLabel.textContent = data.name || 'Unknown';
  kdValue.textContent = data.kd || 'N/A';
  winsValue.textContent = data.wins ?? '0';
  matchesValue.textContent = data.matches ?? '0';

  playerCard.classList.remove('hidden');
  statsGrid.classList.remove('hidden');
  playerCard.classList.add('visible');
  statsGrid.classList.add('visible');
};

const showError = (message) => {
  playerCard.classList.add('hidden');
  statsGrid.classList.add('hidden');
  const existing = document.querySelector('.error-box');
  if (existing) existing.remove();

  const errorBox = document.createElement('div');
  errorBox.className = 'error-box';
  errorBox.textContent = message;
  statsGrid.parentNode.insertBefore(errorBox, statsGrid);

  setTimeout(() => {
    errorBox.remove();
  }, 4000);
};

const fetchPlayer = async () => {
  const name = playerInput.value.trim();
  if (!name) return alert('Please enter a player name.');

  showLoading(true);
  try {
    const response = await fetch(`/api/player?name=${encodeURIComponent(name)}`);
    const data = await response.json();
    showLoading(false);

    if (data.error) {
      showError(`Error: ${data.error}`);
      return;
    }

    showStats(data);
  } catch (error) {
    showLoading(false);
    showError('Unable to fetch stats. Try again later.');
  }
};

searchBtn.addEventListener('click', fetchPlayer);
playerInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') fetchPlayer();
});