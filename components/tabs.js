import { View, Text, Pressable, StyleSheet } from "react-native";

const opciones = ["Pomodoro", "Corto", "Largo"];

const Tabs = ({ seleccion, setSeleccion }) => {
  return (
    <View style={styles.contenedor}>
      {opciones.map((opcion, index) => {
        const esSeleccionado = seleccion === index;
        
        return (
          <Pressable
            key={index}
            onPress={() => setSeleccion(index)}
            style={({ pressed }) => [
              styles.boton,
              esSeleccionado && styles.botonActivo,
              pressed && styles.botonPresionado,
            ]}
          >
            <Text style={[
              styles.texto, 
              esSeleccionado && styles.textoActivo
            ]}>
              {opcion}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    backgroundColor: "#F0F0F0",
    borderRadius: 15,
    padding: 5,
  },
  boton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 12,
  },
  botonActivo: {
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  botonPresionado: {
    opacity: 0.7,
  },
  texto: {
    fontWeight: "600",
    color: "#999",
    fontSize: 14,
  },
  textoActivo: {
    color: "#6D5E75",
    fontWeight: "bold",
  },
});

export default Tabs;