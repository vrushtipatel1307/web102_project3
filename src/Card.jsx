import { useState } from "react";
import "./Card.css";

const difficultyColors = {
  easy: "#7dcc9a",
  medium: "#f0c040",
  hard: "#e07060",
};

function Card({ card }) {
  const [isFlipped, setIsFlipped] = useState(false);

  function handleClick() {
    setIsFlipped(!isFlipped);
  }

  const backgroundColor = difficultyColors[card.difficulty];

  return (
    <div className="card" onClick={handleClick} style={{ backgroundColor }}>
      <p className="difficulty-label">{card.difficulty}</p>
      {isFlipped ? (
        <div className="card-content">
          {card.image && <img src={card.image} alt={card.answer} className="card-image" />}
          <p className="answer-name">{card.answer}</p>
        </div>
      ) : (
        <p>{card.question}</p>
      )}
    </div>
  );
}

export default Card;