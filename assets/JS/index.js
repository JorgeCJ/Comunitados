import phrases from './phrasesData/index.js';

function showRandomPhrases() {
  const index = Math.floor(Math.random() * phrases.length);
  document.getElementById('phrases').innerText = phrases[index];
}

window.onload = showRandomPhrases;