import { useEffect, useState } from "react";

function Dashboard () {
  // const wins = Number(localStorage.getItem('wins')) || 0;

  const [wins, setWins] = useState(0);

  // useEffect to load inital val
  useEffect(() => {
    const stored = localStorage.getItem('wins');

    if (stored === null) {
      handleReset();
    } else {
      setWins(Number(stored));
    }
  }, []);

  const handleReset = async () => {
    const res = await fetch('https://cgi.cse.unsw.edu.au/~cs6080/raw/data/info.json');
    const data = await res.json();

    setWins(data.score);

    localStorage.setItem('wins', data.score);
  };
  
  return (
    <>
      <h1 style={{color: "red", fontSize: "2em" }}>Welcome to the Games Hub</h1>
      <h2>Games won: {wins}</h2>

      <button onClick={handleReset}>Reset</button>
    </>
  )
}

export default Dashboard