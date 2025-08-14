let pic1 = document.getElementById("pic1"); 
let pic2 = document.getElementById("pic2");
let pic3 = document.getElementById("pic3"); 
let result = document.getElementById("result");
let userinput = document.getElementById("userinput");
let computerinput = document.getElementById("computerinput");

const play = (value) => {
    const pic = ["rock", "paper", "scissors"];

   let num = Math.floor(Math.random() * 3);

    console.log(`Computer chose: ${num}`);

    userinput.innerHTML = `User input: ${pic[value]}`;
    computerinput.innerHTML = `Computer input: ${pic[num]}`;

    if (value === num) {
        result.innerHTML = "Result: Draw";
        console.log("Draw");
    } else if (
        (value === 0 && num === 2) ||
        (value === 1 && num === 0) ||
        (value === 2 && num === 1)
    ) {
        result.innerHTML = "Result: User Wins";
        console.log("User wins");
    } else {
        result.innerHTML = "Result: Computer Wins";
        console.log("Computer wins");
    }
};


pic1.addEventListener('click', () => play(0)); 
pic2.addEventListener('click', () => play(1)); 
pic3.addEventListener('click', () => play(2)); 
