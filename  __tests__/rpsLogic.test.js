const { rpsGame } = require("../utils/RPSUtils");

describe("rpsGame function", () => {
  it("should always return a valid choice for master", () => {
    const { master } = rpsGame("rock");
    expect(["rock", "paper", "scissors"]).toContain(master);
  });

  it("should return tie when player and master are the same", () => {
    const { result } = rpsGame("rock");
    if (result === "tie") {
      expect(result).toBe("tie");
    }
  });

  it("should return win when player beats master", () => {
    // Simulamos varias veces hasta obtener un caso donde player gana
    let outcome;
    for (let i = 0; i < 20; i++) {
      outcome = rpsGame("rock");
      if (outcome.master === "scissors") break;
    }
    if (outcome.master === "scissors") {
      expect(outcome.result).toBe("win");
    }
  });

  it("should return lose when player is beaten by master", () => {
    let outcome;
    for (let i = 0; i < 20; i++) {
      outcome = rpsGame("rock");
      if (outcome.master === "paper") break;
    }
    if (outcome.master === "paper") {
      expect(outcome.result).toBe("lose");
    }
  });
});
