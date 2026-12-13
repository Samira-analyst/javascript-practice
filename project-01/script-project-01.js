'use strict';

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highScore = 0;
const displayMessage = (message) => {
    document.querySelector('.message').textContent = message;
};

document.querySelector('.check').addEventListener('click', () => {
    const guess = Number(document.querySelector('.guess').value);
    // console.log(guess, typeof guess);
    if (!guess) {
        displayMessage('No number!')
        // document.querySelector('.message').textContent = 'No number!'
    } else if (guess === secretNumber) {
        displayMessage('Correct Number!')
        // document.querySelector('.message').textContent = 'Correct Number!';
        document.querySelector('body').style.backgroundColor = '#60b347';
        document.querySelector('.number').style.width = '30rem';
        if (score > highScore) {
            highScore = score;
            document.querySelector('.highscore').textContent = highScore;
        }

    } else if (guess !== secretNumber) {
        if (score > 1) {
            // document.querySelector('.message').textContent = guess > secretNumber ? 'Too high!' : 'Too Low!';
            displayMessage(guess > secretNumber ? 'Too high!' : 'Too Low!');
            score -= 1;
            document.querySelector('.score').textContent = score;
        } else {
            displayMessage("You lose the game ")
            // document.querySelector('.message').textContent = "You lose the game "
        }

    }




    //     else if (guess > secretNumber) {
    //         if (score > 1) {
    //             document.querySelector('.message').textContent = 'Too high!';
    //             score -= 1;
    //             document.querySelector('.score').textContent = score;
    //         } else {
    //             document.querySelector('.message').textContent = "You lose the game "
    //         }
    //     } else if (guess < secretNumber) {
    //         document.querySelector('.message').textContent = 'Too Low!';
    //         score -= 1;
    //         document.querySelector('.score').textContent = score;
    //     }
});
document.querySelector('.again').addEventListener('click', function () {
    score = 20;
    secretNumber = Math.trunc(Math.random() * 20) + 1;
    displayMessage('Start guessing ..');
    // document.querySelector('.message').textContent = 'Start guessing ..';
    document.querySelector('.score').textContent = score;
    document.querySelector('.number').textContent = '?';
    document.querySelector('.guess').value = '';
    document.querySelector('body').style.backgroundColor = '#222';
    document.querySelector('.number').style.width = '15rem';



})
