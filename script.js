const API_URL = "https://rickandmortyapi.com/api/character/";

function getRnMCharacter(characterId) {
  return new Promise((resolve, reject) => {
    if (characterId === 0) {
      reject(new Error("Character ID cannot be 0."));
      return;
    }

    const url = `${API_URL}${characterId}`;

    fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        resolve(data);
      })
      .catch(error => {
        reject(error);
      });
  });
}


let minutes = 0;
let seconds = 0;
const timerElement = document.getElementById('timerDisplay');

function startTimer() {
    setInterval(() => {
    seconds++;
    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }

    const formattedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`;
        
    timerElement.textContent = `${minutes}:${formattedSeconds}`;
    }, 1000);
}

startTimer();