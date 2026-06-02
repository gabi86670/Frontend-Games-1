import { useEffect, useState } from "react"

const CARD_OPTIONS = [
  "🩰",
  "🕶",
  "😃",
  "👳‍♀️",
  "👑",
  "🍓",
  "🎳",
  "🌉",
  "🩰",
  "🕶",
  "😃",
  "👳‍♀️",
  "👑",
  "🍓",
  "🎳",
  "🌉"
];

type Card = {
  value: string;
  flipped: boolean;
  matched: boolean;
};

function Memory () {
  const [cards, setCards] = useState<Card[]>([]);
  const [first, setFirst] = useState<number | null>(null);
  const [second, setSecond] = useState<number | null>(null);
  const [turns, setTurns] = useState(0);

  // on initial open, shuffly cards
  useEffect(() => {
    const shuffled = shuffleCards([...CARD_OPTIONS]).map(v => ({
      value: v,
      flipped: false,
      matched: false
    }));
    setCards(shuffled);
  }, []);

  const handleClick = (i: number) => {
    if (cards[i].flipped || cards[i].matched) return;

    // just clicked first card
    // flip it
    if (first === null) {
      setFirst(i);
      setCards(prev => {
        const newCards = [...prev];
        newCards[i].flipped = true;
        return newCards;
      });
      return;
    }

    // first has been selected, now just selected second
    if (second === null) {
      setSecond(i);
      setCards(prev => {
        const newCards = [...prev];
        newCards[i].flipped = true;
        return newCards;
      });
    }
    setTurns(t => t + 1); // increment for every pair chosen
  };

  useEffect(() => {
    if (first === null || second === null) return;

    const timeout = setTimeout(() => {
      setCards(prev => {
        const newCards = [...prev];
        if (newCards[first].value === newCards[second].value) {
          newCards[first].matched = true;
          newCards[second].matched = true;
        } else {
          newCards[first].flipped = false;
          newCards[second].flipped = false;
        }
        return newCards;
      });

      setFirst(null);
      setSecond(null);
    }, 1000);
    return () => clearTimeout(timeout);
  }, [first, second]);

  useEffect(() => {
    if (cards.length > 0 && cards.every(c => c.matched)) {
      alert('Correct!');
      const wins = Number(localStorage.getItem("wins") || 0);
      localStorage.setItem("wins", String(wins + 1));
      handleReset();
    }
  }, [cards]);

  const handleReset = () => {
    const shuffled = shuffleCards([...CARD_OPTIONS]).map(v => ({
      value: v,
      flipped: false,
      matched: false
    }));
    setCards(shuffled);
    setTurns(0);
    setFirst(null);
    setSecond(null);
  };

  const shuffleCards = (cards: string[]) => {
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    return cards;
  };

  return (
    <div className="memory">
      <h1> Memory </h1>

      <div className="gridMem">
        {cards.map((cell, i) => (
          <div key={i} className="cell" onClick={() => handleClick(i)}>
            {cell.flipped || cell.matched ? cell.value : "?"}
          </div>  
      ))}
      </div>

      <button onClick={handleReset}>Reset</button>
    </div>
  )
}

export default Memory