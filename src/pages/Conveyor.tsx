import { useState, useEffect  } from "react";

function Conveyor() {
  const [board, setBoard] = useState(Array(6).fill(null));
  const [score, setScore] = useState(0);
  
  // SHIFTING EVERY SEC
  useEffect(() => {
    const interval = setInterval(() => {
      setBoard(prev => {
        const newItem = Math.random() < 0.5 ? "GOOD" : "BAD";  // generate random num if less than .5 then good
        return [newItem, ...prev.slice(0, 5)]; // new item and next 5 items
      });
    }, 1000); //every sec
  }, []);

  useEffect(() => {
    if (score === 10) {
      alert("Correct!");

      const wins = Number(localStorage.getItem('wins')) || 0;
      localStorage.setItem('wins', String(wins + 1));

      handleReset();
    }
  }, [score]);

  // on space, trigger click on center box
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        handleClick(2);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [board]);
  
  const handleClick = async (i: number) => {
    if (board[i] === 'BAD') {
      alert("Failed");
      handleReset();
    } else if (board[i] === 'GOOD') {
      const newBoard = [...board]; // if clicked, remove from board
      newBoard[i] = null;
      setBoard(newBoard);
      setScore(score + 1);
    }
  };

  const handleReset = () => {
    setScore(0);
    setBoard(Array(6).fill(null));
  };


  return (
    <div className="conveyorCont">
      <h2>Conveyor</h2>
      <h3>Score: {score}</h3>
      <button onClick={handleReset}>Reset</button>

      <div className="conveyor">
        {board.map((cell, i) => (
          <div key={i} className="cell" onClick={() => handleClick(i)}>
            {cell}
          </div>  
      ))}
      </div>
    </div>
  )
}

export default Conveyor