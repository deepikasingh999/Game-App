let currentmoletile;
let currplanttile;
let score = 0;
let gameover = false;
let moleInterval;
let plantInterval;

let btn = document.getElementById('btn');   // Start
let btn2 = document.getElementById('btn2'); // Restart
let btn3 = document.getElementById('btn3'); // Stop

alert("Click on Start Button to Begin");

function getrandomtile() {
    let num = Math.floor(Math.random() * 9);
    return num.toString();
}

function selecttile() {
    if (gameover) return;

    if (this === currentmoletile) {
        score += 10;
        document.getElementById('score').innerText = score.toString();
    } else if (this === currplanttile) {
        document.getElementById('score').innerText = "Game is Over " + score.toString();
        gameover = true;
        clearInterval(moleInterval);
        clearInterval(plantInterval);
    }
}

function setmole() {
    if (gameover) return;

    if (currentmoletile) {
        currentmoletile.innerHTML = "";
    }

    let mole = document.createElement("img");
    mole.src = "monty-mole.png";

    let num = getrandomtile();
    if (currplanttile && currplanttile.id === num) return;

    currentmoletile = document.getElementById(num);
    currentmoletile.appendChild(mole);
}

function setplant() {
    if (gameover) return;

    if (currplanttile) {
        currplanttile.innerHTML = "";
    }

    let plant = document.createElement("img");
    plant.src = "piranha-plant.png";
    plant.style.width = "100%";

    let num = getrandomtile();
    if (currentmoletile && currentmoletile.id === num) return;

    currplanttile = document.getElementById(num);
    currplanttile.appendChild(plant);
}

function setgame() {
    // Clear board
    document.getElementById('board').innerHTML = "";

    // Reset tiles
    currentmoletile = null;
    currplanttile = null;

    // Create tiles
    for (let i = 0; i < 9; i++) {
        let title = document.createElement('div');
        title.id = i.toString();
        title.addEventListener('click', selecttile);
        document.getElementById('board').appendChild(title);
    }

    // Clear old intervals
    clearInterval(moleInterval);
    clearInterval(plantInterval);

    // Start new intervals and store their IDs
    moleInterval = setInterval(setmole, 1000);
    plantInterval = setInterval(setplant, 2000);
}

// Start button
btn.addEventListener('click', () => {
    score = 0;
    document.getElementById('score').innerText = score.toString();
    gameover = false;
    setgame();
});

// Restart button
btn2.addEventListener('click', () => {
    // score = 0;
    // document.getElementById('score').innerText = score.toString();
    gameover = false;
    setgame();
});

// Stop button
btn3.addEventListener('click', () => {
    gameover = true;
    clearInterval(moleInterval);
    clearInterval(plantInterval);
});

