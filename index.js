const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector(".status");
const restartBtn = document.querySelector(".restart");

let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = false;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

startGame();

function startGame(){
    cells.forEach(cell => cell.addEventListener("click", cellClicked));
    restartBtn.addEventListener("click", restartGame);
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
    running = true;
}

function cellClicked(){
    const index = this.dataset.index;

    if(options[index] !== "" || !running){
        return;
    }

    updateCell(this, index);
    checkWinner();
}

function updateCell(cell, index){
    options[index] = currentPlayer;
    cell.textContent = currentPlayer;
}

function changePlayer(){
    currentPlayer = (currentPlayer === "X") ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner(){
    let roundWon = false;

    for(let i=0; i<winPatterns.length; i++){
        const [a, b, c] = winPatterns[i];
        
        if(options[a] === "" || options[b] === "" || options[c] === ""){
            continue;
        }

        if(options[a] === options[b] && options[b] === options[c]){
            roundWon = true;
            break;
        }
    }

    if(roundWon){
        statusText.textContent = `Player ${currentPlayer} Wins! 🎉`;
        running = false;
    }
    else if(!options.includes("")){
        statusText.textContent = "Game Draw!";
        running = false;
    }
    else{
        changePlayer();
    }
}

function restartGame(){
    options = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
    cells.forEach(cell => cell.textContent = "");
    running = true;
}
