import './style.css';

const boardElement = document.getElementById('board');
const playerTurn = document.getElementById('status')
const resetButton = document.getElementById('resetBtn')

let board = ["","","","","","","","",""];
let currentPlayer = "1";
let isGameActive = false;
const wins_possible = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];


boardElement.addEventListener('click', (event) =>{
  console.log("code is executed");
  const clickedCell = event.target;

  const cellIndex = parseInt(clickedCell.id.replace('cell-', ''));
  const targetCell = document.getElementById(clickedCell.id);

  if(board[cellIndex] != "")
  {
    return;
  }
  else{
    if(currentPlayer == "1"){
      board[cellIndex] = "X";
      targetCell.textContent = 'X';
      currentPlayer = "2";
      changePlayerTurn('2');
      checkWinner();
    }
    else
    {
      board[cellIndex] = "O";
      targetCell.textContent = 'O';
      currentPlayer = "1"
      changePlayerTurn('1');
      checkWinner();
    }
  }

});

function changePlayerTurn (changeTo){
  if(changeTo == '2')
  {
    playerTurn.textContent = 'Turn: Player 2';
  }
  else
  {
    playerTurn.textContent = 'Turn: Player 1';
  }
}

resetButton.addEventListener('click', () => {

  for(let i=0; i<9; i++){
    const targetCell = document.getElementById('cell-' + i);
    board[i] = "";
    targetCell.textContent = "";

    if (playerTurn.textContent == 'Turn: Player 2' || 'It is a Draw!'){
    playerTurn.textContent = 'Turn: Player 1';
    }
  }
})

function checkWinner() {
  for(let i=0;i<8;i++)
  {
    const currentCheck = wins_possible[i];
    const indexA = currentCheck[0]; 
    const indexB = currentCheck[1]; 
    const indexC = currentCheck[2];

    const cellA = board[indexA];
    const cellB = board[indexB];
    const cellC = board[indexC];

    if (cellA !== "" && cellA === cellB && cellA === cellC) {
      let winner;
      if(currentPlayer == '1'){winner ='2';}

      else{winner = '1';}

      playerTurn.textContent = `Winner: Player ${winner}`;

      return; 
    }
  }

  if (!board.includes("")) {
    playerTurn.textContent = "It is a Draw!";
  }
}
