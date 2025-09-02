const rpsGame = (player) => {
  const choices = ["rock", "paper", "scissors"];
  const master = choices[Math.floor(Math.random() * choices.length)];

  let result;
  if (player === master) {
    result = "tie";
  } else if (
    (player === "rock" && master === "scissors") ||
    (player === "paper" && master === "rock") ||
    (player === "scissors" && master === "paper")
  ) {
    result = "win";
  } else {
    result = "lose";
  }

  return { player, master, result };
};

module.exports = { rpsGame };
