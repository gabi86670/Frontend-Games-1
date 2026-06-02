import { useEffect, useState } from "react";

function Snake () {
  // board is an arr where each elem is either string or null
  const [board, setBoard] = useState<(string | null)[]>(Array(100).fill(null));
  const [dir, setDir] = useState("");
  const [snake, setSnake] = useState<number[]>([0]);
  

  const handleReset = () => {
    const emptyBoard = Array(100).fill(null);
    setSnake([0]);
    setDir("");
    setBoard(generateFood(emptyBoard));
  };

  const generateFood = (board: (string | null)[]) => {
    const empty: number[] = [];

    for (let i = 0; i < board.length; i++) {
      if (board[i] === null) {
        empty.push(i);
      }
    }

    if (empty.length === 0) return board;

    const randomIndex = empty[Math.floor(Math.random() * empty.length)];

    const newBoard = [...board];
    newBoard[randomIndex] = "🍕";

    return newBoard;
  };
  // food randomly appears on an empty cell
  useEffect(() => {
    setBoard(prev => generateFood(prev));
  }, []);


  const moveSnake = () => {
  // ▣
    if (!dir) return; 
    setSnake(prev => {
      const head = prev[0];
      const next = getNextMovement(head);

      if (next < 0 || next >= 100) {
        alert("Failed");
        handleReset();
        return prev; // reset
      }
      
      // left/right wrap bug - left/right bounds of grid
      if (dir === "LEFT" && head % 10 === 0) {
        alert("Failed");
        handleReset();
        return prev;
      }
      
      if (dir === "RIGHT" && head % 10 === 9) {
        alert("Failed");
        handleReset();
        return prev;
      }

      // ❌ self collision
      if (prev.includes(next)) {
        alert("Failed");
        handleReset();
        return prev;
      }

      // normal move
      const newSnake = [next, ...prev];

      if (board[next] === "🍕") {
        setBoard(prevBoard => generateFood(
          prevBoard.map((cell, i) => i === next ? null : cell)
        ));
      } else {
        newSnake.pop();
      }

      if (newSnake.length === 10) {
        alert("Congrats!");

        const wins = Number(localStorage.getItem('wins')) || 0;
        localStorage.setItem("wins", String(wins + 1));

        handleReset();
        return prev;
      }
      return newSnake;
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setDir(prev => {
        if (e.key === "ArrowUp" && prev !== "DOWN") return "UP";
        if (e.key === "ArrowDown" && prev !== "UP") return "DOWN";
        if (e.key === "ArrowLeft" && prev !== "RIGHT") return "LEFT";
        if (e.key === "ArrowRight" && prev !== "LEFT") return "RIGHT";
        return prev;
      });
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // this tells it where to move (ie up a row or col)
  const getNextMovement = (head: number) => {
    if (dir === "UP") return head - 10;
    if (dir === "DOWN") return head + 10;
    if (dir === "LEFT") return head - 1;
    if (dir === "RIGHT") return head + 1;
    return head;
  }

  // snake moves every 500ms
  useEffect(() => {
    const interval = setInterval(() => {
      moveSnake();
    }, 500);
    return () => clearInterval(interval);
  }, [dir])


  return (
    <div className="snake-container">
      <h1> Snake </h1>
      <button onClick={handleReset}>Reset</button>

      <div className="snake">
          {board.map((_, i) => {
            let content = null;
            if (snake.includes(i)) content = "▣";
            else if (board[i] === "🍕") content = "🍕";
            return (
              <div key={i} className="cell">
                {content}
              </div>
            )
          })}
        </div>
    </div>
  )
}
	
export default Snake