import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import useGame from "../hooks/useGame";
import { choices } from "../scripts/constants";

export default function App() {
  const { playerChoice, computerChoice, result, play, playerScore, computerScore } = useGame();

  const playerObj = choices.find(c => c.name === playerChoice);
  const computerObj = choices.find(c => c.name === computerChoice);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Piedra, Papel o Tijeras</Text>

      <View style={styles.choices}>
        {choices.map((c) => (
          <TouchableOpacity key={c.name} style={styles.button} onPress={() => play(c.name)}>
            <Image source={c.image} style={styles.choiceImage} />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.resultContainer}>
        <Text style={styles.text}>Jugador:</Text>
        {playerObj ? <Image source={playerObj.image} style={styles.choiceImage} /> : <Text></Text>}
        <Text style={styles.text}>Computadora:</Text>
        {computerObj ? <Image source={computerObj.image} style={styles.choiceImage} /> : <Text></Text>}
      </View>

      <Text style={styles.result}>{result}</Text>
      <Text style={styles.text}>Puntuación Jugador: {playerScore}</Text>
      <Text style={styles.text}>Puntuación Computadora: {computerScore}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  choices: { flexDirection: "row", marginBottom: 20 },
  button: { margin: 10, padding: 10, backgroundColor: "#eee", borderRadius: 10 },
  choiceImage: { width: 60, height: 60 },
  text: { fontSize: 18, marginVertical: 5 },
  result: { fontSize: 22, fontWeight: "bold", marginTop: 20 },
  resultContainer: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
});
