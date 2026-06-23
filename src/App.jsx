import { useState } from "react";
import Card from "./Card";
import lionImage from "./assets/image.png";
import zebraImage from "./assets/zebra.webp";
import sharkImage from "./assets/Shark.webp";
import chameleonImage from "./assets/Chameleon.webp";
import owlImage from "./assets/owl.webp";
import slothImage from "./assets/Sloth.webp";
import axolotlImage from "./assets/Axolotl.webp";
import narwhalImage from "./assets/Narwhal.webp";
import honeyBadgerImage from "./assets/Honey Badger.webp";
import komodoImage from "./assets/KamadoDragon.webp";
import "./App.css";

const cards = [
  { question: "I am known as the \"King of the Jungle,\" I live in a group called a pride, and the males have a large, majestic mane.", answer: "Lion", difficulty: "easy", image: lionImage },
  { question: "I am a black-and-white striped mammal native to the African savannas, and no two of us have the exact same stripe pattern.", answer: "Zebra", difficulty: "easy", image: zebraImage },
  { question: "I am an apex predator of the ocean. I have multiple rows of sharp teeth, no bones (only cartilage), and a dorsal fin that makes people nervous.", answer: "Shark", difficulty: "medium", image: sharkImage },
  { question: "I am a lizard famous for my ability to change color, my independent 360-degree eyes, and my lightning-fast, sticky tongue used to catch bugs.", answer: "Chameleon", difficulty: "medium", image: chameleonImage },
  { question: "I am a nocturnal bird of prey known for my silent flight, exceptional hearing, and the ability to rotate my head up to 270 degrees.", answer: "Owl", difficulty: "medium", image: owlImage },
  { question: "I spend most of my life hanging upside down in the rainforest canopy. I move so slowly that algae actually grows on my fur, helping me camouflage.", answer: "Sloth", difficulty: "hard", image: slothImage },
  { question: "I am a critically endangered Mexican amphibian known as the \"water monster.\" Unlike other salamanders, I never outgrow my larval stage and can regenerate entire lost limbs.", answer: "Axolotl", difficulty: "hard", image: axolotlImage },
  { question: "Often called the \"unicorn of the sea,\" I am an Arctic whale, and males possess a large, spiraled tusk which is actually an elongated tooth.", answer: "Narwhal", difficulty: "hard", image: narwhalImage },
  { question: "I am a small, fearless carnivore listed in the Guinness Book of World Records as the world's most fearless creature. I can survive venomous snake bites and have incredibly thick, loose skin.", answer: "Honey Badger", difficulty: "hard", image: honeyBadgerImage },
  { question: "I am the largest living species of lizard on Earth. Native to Indonesian islands, I have a venomous bite and a keen sense of smell that uses my yellow, forked tongue.", answer: "Komodo Dragon", difficulty: "hard", image: komodoImage },
];

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const title = "Guess the animals";
const description = "Test your general animal knowledge with these 10 cards!";

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState(null);

  function handleNext() {
    setCurrentIndex(currentIndex + 1);
    setGuess("");
    setFeedback(null);
  }

  function handlePrev() {
    setCurrentIndex(currentIndex - 1);
    setGuess("");
    setFeedback(null);
  }

  function handleSubmitGuess() {
    const correct = cards[currentIndex].answer.toLowerCase();
    if (guess.trim().toLowerCase() === correct) {
      setFeedback("correct");
    } else {
      setFeedback("incorrect");
    }
  }

  return (
    <div className="app">
      <h1>{title}</h1>
      <p>{description}</p>
      <p>Number of cards: {cards.length}</p>

      <Card card={cards[currentIndex]} key={currentIndex} />

      <div className="guess-area">
        <label>Guess the answer here:</label>
        <input
          type="text"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          placeholder="Type your guess..."
          className={feedback ? `input-${feedback}` : ""}
        />
        <button className="submit-button" onClick={handleSubmitGuess}>Submit Guess</button>
      </div>

      {feedback && (
        <p className={`feedback-text ${feedback}`}>
          {feedback === "correct" ? "✅ Correct!" : "❌ Incorrect, try again!"}
        </p>
      )}

      <div className="nav-buttons">
        <button
          className="nav-button"
          onClick={handlePrev}
          disabled={currentIndex === 0}
        >
          ←
        </button>
        <button
          className="nav-button"
          onClick={handleNext}
          disabled={currentIndex === cards.length - 1}
        >
          →
        </button>
      </div>
    </div>
  );
}

export default App;