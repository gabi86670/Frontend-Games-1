import { useState } from "react";

function HigherLower() {
  const [guess, setGuess] = useState(0);
  const [numGuess, setNumGuess] = useState(0);
  const [num, setNum] = useState(() => Math.floor(Math.random() * 101) + 1);
  const [won, setWon] = useState(false);
  const [feedback, setFeedback] = useState("");

  const logic = () => {
    if (guess < num) {
      setFeedback("Too low");
      setNumGuess(numGuess + 1);
      return;
    }

    if (guess > num) {
      setFeedback("Too high");
      setNumGuess(numGuess + 1);
      return;
    }

    if (guess === num) {
      alert(`Correct in ${numGuess + 1} guesses`);
      setNum(Math.floor(Math.random() * 101) + 1);
      setGuess(0);
      setWon(true);
      // const wins = Number(localStorage.getItem('wins')) || 0;
      // localStorage.setItem('wins', wins + 1);
      return;
    }
  };

  const handleReset = () => {
    setGuess(0);
    setNumGuess(0);
    setNum(Math.floor(Math.random() * 101) + 1);
  };

  return (
    <div className="higherCont">
      <h1>HigherLower</h1>

      Guess a number: <input type="text" value={guess} disabled={won} onChange={e => setGuess(Number(e.target.value))} />
      <button type="submit" onClick={logic}>Submit</button>
      <p>{feedback}</p>

      <button onClick={handleReset}>Reset</button>
    </div>
  )
}

export default HigherLower