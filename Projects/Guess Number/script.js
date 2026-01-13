const randomNum = parseInt(Math.random() * 100 + 1);
let elementtaker = document.querySelector('.startandover');

const takeinput = document.querySelector('#guessinput')
const submitbutton = document.querySelector('#btn')
const printmsg = document.querySelector('.loworhigh');
const previousGuess = document.querySelector(".lasttext");
const remaining = document.querySelector('.remaining');
let newel = document.createElement('p');
let preguess = [];
let numberguess = 1;

let playgame = true;
if (true) {
    submitbutton.addEventListener('click', function (e) {
        e.preventDefault();
        const takeninput = parseInt(takeinput.value);
        console.log(takeninput);
        validationguess(takeninput);
    })
}

function validationguess(validguess) {
    if (isNaN(validguess) || validguess < 1) {
        alert('enter a valid number');
    }
    else if (validguess > 100) {
        alert('enter a number that is less than 100');
    }
    else {
        preguess.push(validguess)
        if (numberguess === 10) {
            displayGuess(validguess);
            displayMessage(`the game is over random number was ${randomNum}`)
            end();
        }
        else {
            displayGuess(validguess);
            checkGuess(validguess);
        }
    }
}


function checkGuess(guess) {
    if (guess === randomNum) {
        displayMessage(`You Won The Game`);
    }
    else if (guess < randomNum) {
        displayMessage(`guess was Tooo low`)
    }
    else if (guess > randomNum) {
        displayMessage(`guess was Tooo high`);
    }


}

function displayGuess(guess) {
    takeinput.value = ""
    previousGuess.innerHTML += `${guess} `
    numberguess++;
    remaining.innerHTML = `${11 - numberguess}`;

}

function displayMessage(message) {
    printmsg.innerHTML = `<h3> ${message} </h3>`;
}

function end() {
    takeinput.value = "";
    takeinput.setAttribute('disabled', '')
    newel.classList.add('button');
    console.log(newel)
    newel.innerHTML = `<h2 id="button" > Start New Game</h2>`
    elementtaker.appendChild(newel)
    playgame = false;
    start();
}
function start() {

    const newgame = document.querySelector('#button');
    newgame.addEventListener('click', function () {
    randomNum = parseInt(Math.random() * 100 + 1);
    preguess = [];
    numberguess = 1;
    previousGuess.innerHTML = '';
    remaining.innerHTML = `${11 - numberguess}`;
    takeinput.removeAttribute('disabled');
    elementtaker.removeChild(newel);

    playgame = true;

    })
}

