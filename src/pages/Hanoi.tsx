import { useState } from "react";

function Hanoi () {
  const [rods, setRods] = useState<number[][]>([
    [3, 2, 1], // left most rod
    [],
    []
  ]);
  const [selectedRod, setSelectedRod] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);

  // select rod and move disk
  const handleClick = (to: number) => {
    // select rod

    // if theres no selected rod we cant select an empty rod
    if (selectedRod === null) {
      if (rods[to].length === 0) return; // cant pick empty rod
        setSelectedRod(to);
        return;
    }

    // move disk
    const from = selectedRod;
    
    const newRods = rods.map(r => [...r]);
    const disk = newRods[from].pop(); // take off disk from selectedRod
    if (disk === undefined) return; // if no disk taken return

    // for the destination rod (to), get index of top disk
    const targetTop = newRods[to][newRods[to].length - 1];
    // cant place disk on a smaller disk
    if (targetTop !== undefined && targetTop < disk) {
      setSelectedRod(null);
      return;
    }

    newRods[to].push(disk);
    setRods(newRods);
    setSelectedRod(null);
    setMoves(m => {
      const newMoves = m + 1;
      // win condition
      if (newRods[2].length === 3) {
        alert(`Solved in ${moves + 1} moves`);
        const wins = Number(localStorage.getItem("wins") || 0);
        localStorage.setItem("wins", String(wins + 1));

        handleReset();
      }
      return newMoves;
    }); 

  };

  const handleReset = () => {
    setRods([[3, 2, 1], [], []]);
    setSelectedRod(null);
    setMoves(0);
  };


  return (
    <div className="hanoi">
      <h1> Hanoi </h1>
      <p>Moves: {moves}</p>
      <button onClick={handleReset}>Reset</button>
      
      <div className="towers">
        {rods.map((rod, i) => (
          <div
            key={i}
            className="rod"
            onClick={() => handleClick(i)}
          >
            {rod.map((disk, j) => (
              <div
                key={j}
                className="disk"
                style={{width: disk * 40 + 40}}
              >
              </div>
            ))}
          </div>
        ))}
     
      </div>
    </div>
  )
}

export default Hanoi