import { useState } from "react";

export default function useGame() {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");

  const choices = ["rock", "paper", "scissors"];

  const play = (choice) => {
    const randomChoice = choices[Math.floor(Math.random() * choices.length)];
    setPlayerChoice(choice);
    setComputerChoice(randomChoice);
    setResult(getResult(choice, randomChoice));
  };

  const getResult = (player, computer) => {
    if (player === computer) return "Empate 🤝";
    if (
      (player === "rock" && computer === "scissors") ||
      (player === "paper" && computer === "rock") ||
      (player === "scissors" && computer === "paper")
    ) {
      return "¡Ganaste! 🎉";
    }
    return "Perdiste 😢";
  };

  return { playerChoice, computerChoice, result, play };
}
