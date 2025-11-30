import { View, Text, StyleSheet } from "react-native";

const Titulo = ({ titulo }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>{titulo}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
    alignItems: "center",
  },
  texto: {
    color: "#6D5E75", // Púrpura grisáceo (Vintage)
    fontSize: 28,
    fontWeight: "800", // Extra bold
    letterSpacing: 1, // Espaciado entre letras para elegancia
    textTransform: "uppercase",
  },
});

export default Titulo;