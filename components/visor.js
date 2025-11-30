import { Text, View, StyleSheet } from "react-native";

export default function Visor({ tiempo }) {
  const TiempoFormateado = `${Math.floor(tiempo / 60)
    .toString()
    .padStart(2, "0")}:${Math.floor(tiempo % 60)
    .toString()
    .padStart(2, "0")}`;

  return (
    <View style={styles.container}>
      <View style={styles.pantallaInterior}>
        <Text style={styles.textoReloj}>{TiempoFormateado}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    marginVertical: 25,
  },
  pantallaInterior: {
    backgroundColor: "#F3F0FA",
    paddingVertical: 20,
    paddingHorizontal: 40,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: "#E0D6EB",
    alignItems: "center",
  },
  textoReloj: {
    fontSize: 65,
    fontWeight: "bold",
    color: "#6D5E75",
    fontVariant: ["tabular-nums"], 
    letterSpacing: -2,
  },
});