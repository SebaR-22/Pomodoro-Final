import { View, Text, Pressable, StyleSheet } from "react-native";
import playsound from "../utility/playSound";

const Boton = ({ run, setRun }) => {
  const sonido = require("../assets/sound/click.mp3");

  const toggleRun = () => {
    playsound(sonido);
    setRun(!run);
  };

  return (
    <View style={styles.contenedor}>
      <Pressable
        onPress={toggleRun}
        style={({ pressed }) => [
          styles.botonBase,
          { backgroundColor: run ? "#FF9AA2" : "#B5EAD7" }, 
          pressed && styles.botonPresionado,
        ]}
      >
        <Text style={styles.texto}>
          {run ? "DETENER" : "INICIAR"}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    width: "100%",
    marginTop: 10,
  },
  botonBase: {
    width: "100%",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#fff",
    shadowColor: "#6D5E75",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 0,
    elevation: 6,
  },
  botonPresionado: {
    transform: [{ translateY: 6 }],
    shadowOffset: { width: 0, height: 0 },
    elevation: 0,
  },
  texto: {
    fontSize: 22,
    fontWeight: "900",
    color: "#fff",
    letterSpacing: 2,
    textTransform: "uppercase",
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 1,
  },
});

export default Boton;