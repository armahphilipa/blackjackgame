import { useState } from "react";
import table from "./assets/table.jpg";
import "./index.css";

function App() {
  const [player] = useState({ name: "Player", chips: 200 });
  const [cards, setCards] = useState([]);
  const [sum, setSum] = useState(0);
  const [hasBlackJack, setHasBlackJack] = useState(false);
  const [isAlive, setIsAlive] = useState(false);
  const [message, setMessage] = useState("Want to play a round?");
  const [gameOver, setGameOver] = useState(false);

  function getRandomCard() {
    let randomNumber = Math.floor(Math.random() * 13) + 1;
    if (randomNumber === 1) return 11;
    if (randomNumber >= 11) return 10;
    return randomNumber;
  }

  function renderGame(newCards, newSum) {
    setCards(newCards);
    setSum(newSum);

    if (newSum <= 20) {
      setMessage("Do you want to draw a new card? 🙂");
    } else if (newSum === 21) {
      setMessage("Wohoo! You've got Blackjack 🥳");
      setHasBlackJack(true);
      setGameOver(true);
    } else {
      setMessage("You're out of the game 🤧");
      setIsAlive(false);
      setGameOver(true);
    }
  }

  function newCard() {
    if (isAlive && !hasBlackJack) {
      let card = getRandomCard();
      const newCards = [...cards, card];
      const newSum = sum + card;
      renderGame(newCards, newSum);
    }
  }

  function startGame() {
    setIsAlive(true);
    setHasBlackJack(false);
    setGameOver(false);
    let firstCard = getRandomCard();
    let secondCard = getRandomCard();
    const newCards = [firstCard, secondCard];
    const newSum = firstCard + secondCard;
    renderGame(newCards, newSum);
  }

  function resetGame() {
    setCards([]);
    setSum(0);
    setMessage("Want to play a round?");
    setIsAlive(false);
    setHasBlackJack(false);
    setGameOver(false);
  }

  return (
    <div className="w-screen h-screen relative font-mono">
      {/* Background */}
      <img
        className="absolute w-screen h-full object-cover brightness-75"
        src={table}
        alt="casino table"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Game Container */}
      <div className="relative z-10 flex items-center justify-center h-full p-4">
        <div className="bg-green-900/70 rounded-2xl shadow-2xl p-6 sm:p-10 w-full max-w-sm sm:max-w-md text-center border-4 border-yellow-600">
          <h1 className="text-3xl sm:text-4xl font-bold text-yellow-400 mb-6 drop-shadow-md">
            Blackjack
          </h1>

          {/* Message */}
          <p className="text-base sm:text-lg text-white mb-4">{message}</p>

          {/* Cards */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-4">
            {cards.length > 0 ? (
              cards.map((card, index) => (
                <div
                  key={index}
                  className="w-12 h-18 sm:w-16 sm:h-24 bg-white rounded-lg shadow-lg flex items-center justify-center text-xl sm:text-2xl font-bold text-black border-2 border-gray-300"
                >
                  {card}
                </div>
              ))
            ) : (
              <p className="text-gray-300 italic">No cards yet</p>
            )}
          </div>

          {/* Sum */}
          <p className="text-lg sm:text-xl text-white mb-6">Sum: {sum}</p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-6">
            {!isAlive && !gameOver && (
              <button
                onClick={startGame}
                className="bg-yellow-500 text-green-900 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-yellow-400 transition w-full sm:w-auto"
              >
                START GAME
              </button>
            )}
            {isAlive && !hasBlackJack && (
              <button
                onClick={newCard}
                className="bg-yellow-500 text-green-900 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-yellow-400 transition w-full sm:w-auto"
              >
                NEW CARD
              </button>
            )}
            {gameOver && (
              <button
                onClick={resetGame}
                className="bg-red-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-red-400 transition w-full sm:w-auto"
              >
                RESET
              </button>
            )}
          </div>

          {/* Player Info */}
          <p className="text-yellow-400 text-base sm:text-lg font-semibold">
            {player.name}: ${player.chips}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
