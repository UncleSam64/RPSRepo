import { useState } from "react";
import { rpsGame } from "../utils/RPSUtils";

export default function useGame() {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);

  const play = (choice) => {
    const gameResult = rpsGame(choice);

    setPlayerChoice(gameResult.player);
    setComputerChoice(gameResult.master);
    setResult(gameResult.result);

    if (gameResult.result === "win") setPlayerScore(playerScore + 1);
    if (gameResult.result === "lose") setComputerScore(computerScore + 1);
  };

  return { playerChoice, computerChoice, result, play, playerScore, computerScore };
}
