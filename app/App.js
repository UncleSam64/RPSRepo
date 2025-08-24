import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import hookRPS from "../hooks/hookRPS";
import { choices } from "../scripts/constants";

export default function App() {
  const { playerChoice, computerChoice, result, play } = hookRPS();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✊🤚✌️ Piedra, Papel o Tijeras</Text>

      <View style={styles.choices}>
        {choices.map((c) => (
          <TouchableOpacity
            key={c.name}
            style={styles.button}
            onPress={() => play(c.name)}
          >
            <Text style={styles.choice}>{c.emoji}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.text}>Jugador: {playerChoice || "❓"}</Text>
      <Text style={styles.text}>Computadora: {computerChoice || "❓"}</Text>
      <Text style={styles.result}>{result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  choices: { flexDirection: "row", marginBottom: 20 },
  button: { margin: 10, padding: 20, backgroundColor: "#eee", borderRadius: 10 },
  choice: { fontSize: 30 },
  text: { fontSize: 18, marginVertical: 5 },
  result: { fontSize: 22, fontWeight: "bold", marginTop: 20 },
});
