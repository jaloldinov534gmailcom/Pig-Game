// buttons
const btnRoll = document.querySelector('.btn--roll')
const btnHold = document.querySelector('.btn--hold')
const btnNew = document.querySelector('.btn--new')
//dice image
const diceImg = document.querySelector('.dice')
diceImg.style.display = 'none';
// variabled
let currentScore = 0; 
let activePlayer = 0;
let scores = [0, 0];
let gamepleyr = true; 
const switchplayer = () => {
    currentScore = 0;
    document.getElementById(`current--${activePlayer}`).textContent = currentScore; 
    activePlayer = activePlayer === 0 ? 1 : 0;
    document.querySelector('.player--0').classList.toggle('player--active')
    document.querySelector('.player--1').classList.toggle('player--active')
} 
// roll dice button functinalitt
btnRoll.addEventListener('click', () => {
  if(gamepleyr) {
    diceImg.style.display = 'block';
    const randomDice = Math.trunc(Math.random() * 6 + 1) ;
    diceImg.src = `./dice-${randomDice}.png`
    if (randomDice !== 1) {
    currentScore += randomDice;
    document.getElementById(`current--${activePlayer}`).textContent = currentScore;    
    } else {
        switchplayer();
    }}
})
// hold button functinality
btnHold.addEventListener('click', () => {
 if(gamepleyr) { 
    scores[activePlayer] += currentScore;
    document.getElementById(`score--${activePlayer}`).textContent = scores[activePlayer];
    if (scores[activePlayer] >= 100) {
      document.querySelector(`.player--${activePlayer}`).classList.add('player--winner')
      gamepleyr = false
    }
    else{
        switchplayer();
    }
}
})
// new game button functinality
btnNew.addEventListener('click',() => {
    currentScore = 0; 
    activePlayer = 0;
    scores = [0, 0];
    gamepleyr = true;
    diceImg.style.display = 'none';
    document.getElementById(`current--0`).textContent = 0
    document.getElementById(`current--1`).textContent = 0
    document.getElementById(`score--0`).textContent = scores[activePlayer];
    document.getElementById(`score--1`).textContent = scores[activePlayer];
    document.querySelector(`.player--0`).classList.remove('player--winner')
    document.querySelector(`.player--1`).classList.remove('player--winner')
    document.querySelector('.player--0').classList.add('player--active')
    document.querySelector('.player--1').classList.remove('player--active')
})