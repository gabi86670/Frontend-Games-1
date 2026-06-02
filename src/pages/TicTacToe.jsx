import { useState } from "react";

const WIN_CONDITIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],

  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],

  [0, 4, 8],
  [2, 4, 6]
]

function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [playerX, setPlayerX] = useState(true);
  const [winner, setWinner] = useState(null);

  const handleClick = async (i) => {
    const newBoard = [...board];
    if (newBoard[i] !== null || winner) return; // prevent overwrite

    newBoard[i] = playerX ? 'X' : 'O';

    const res = checkWin(newBoard);


    setBoard(newBoard);
    setWinner(res);
    if (res === "X" || res === "O") {
      alert(`Winner: ${res}`);
      const wins = Number(localStorage.getItem('wins')) || 0;
      localStorage.setItem('wins', wins + 1);
      handleReset();
    }

    if (res === "DRAW!") {
      alert("Draw");
      handleReset();
    }
    if (!res) {
      setPlayerX(!playerX);
    }
  };

  const checkWin = (board) => {
    for (let combo of WIN_CONDITIONS) {
      const [a,b, c] = combo;

      if (board[a] && (board[a] === board[b]) && (board[b] === board[c])) {
        return board[a]; 
      }
    }
    const draw = board.every(item => item !== null);
    if (draw) {
      return 'DRAW!';
    }
    return null;
  };

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setPlayerX(true);
    setWinner(null);
  };

  return (
    <div className="tictacClass">
      <h1>TicTacToe</h1>
      <h2>Curr Player: {playerX ? 'Player X' : 'Player O'}</h2>
      
      {!winner && <br></br>}

      {winner && (
        <h2 style={{color:"#FF0000" }}>{winner} wins!!</h2>
      )}

      <button onClick={handleReset}>Reset</button>
      <div className="tictac">
        {board.map((cell, i) => (
          <div key={i} className="cell" onClick={() => handleClick(i)}>
            {cell}
          </div>  
      ))}
      </div>
    </div>
  );
}

export default TicTacToe