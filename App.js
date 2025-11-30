import { StatusBar } from "expo-status-bar";
import {
  SafeAreaView,
  StyleSheet,
  View,
  Platform,
  Animated,
  Dimensions,
  Modal,
  TextInput,
  TouchableOpacity,
  Text,
} from "react-native";
import React, { useState, useEffect, useRef } from "react";
import * as Notifications from "expo-notifications";

import Titulo from "./components/titulo";
import Visor from "./components/visor";
import Boton from "./components/boton";
import Tabs from "./components/tabs";

import { enviarNotificacion } from "./utility/notificaciones";
import useBackgroundMusic from "./utility/backgroundMusic";

const COLORES = {
  POMODORO: "#FF9AA2",
  DESCANSO_CORTO: "#B5EAD7",
  DESCANSO_LARGO: "#C7CEEA",
  FONDO_BASE: "#FFF7F0",
  TEXTO: "#6D5E75",
};

const TIEMPOS_DEFAULT = {
  0: 25 * 60,
  1: 5 * 60,
  2: 15 * 60,
};

export default function App() {
  const [tiempo, setTiempo] = useState(TIEMPOS_DEFAULT[0]);
  const [seleccion, setSeleccion] = useState(0);
  const [run, setRun] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [tiemposCustom, setTiemposCustom] = useState({ ...TIEMPOS_DEFAULT });

  const animacionColor = useRef(new Animated.Value(0)).current;
  
  useBackgroundMusic(run);

  const solicitarPermisosNotificaciones = async () => {
    const { status } = await Notifications.getPermissionsAsync();
    if (status !== "granted") {
      const { status: newStatus } = await Notifications.requestPermissionsAsync();
      if (newStatus !== "granted") return;
    }
    if (Platform.OS === "ios") {
      await Notifications.setNotificationCategoryAsync("default", []);
    }
  };

  useEffect(() => {
    solicitarPermisosNotificaciones();
  }, []);

  useEffect(() => {
    let interval = null;
    if (run && tiempo > 0) {
      interval = setInterval(() => {
        setTiempo((prevTiempo) => prevTiempo - 1);
      }, 1000);
    } else if (tiempo <= 0 && run) {
      setRun(false);
      enviarNotificacion();
      setTiempo(tiemposCustom[seleccion]);
    }
    return () => clearInterval(interval);
  }, [run, tiempo, seleccion, tiemposCustom]);

  useEffect(() => {
    setRun(false);
    setTiempo(tiemposCustom[seleccion]);

    Animated.timing(animacionColor, {
      toValue: seleccion,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [seleccion, tiemposCustom]);

  const backgroundColor = animacionColor.interpolate({
    inputRange: [0, 1, 2],
    outputRange: [COLORES.POMODORO, COLORES.DESCANSO_CORTO, COLORES.DESCANSO_LARGO],
  });

  const abrirModalDuracion = () => {
    setInputValue(Math.floor(tiemposCustom[seleccion] / 60).toString());
    setModalVisible(true);
  };

  const guardarDuracion = () => {
    const minutos = parseInt(inputValue) || 1;
    const nuevosTiempos = { ...tiemposCustom };
    nuevosTiempos[seleccion] = minutos * 60;
    setTiemposCustom(nuevosTiempos);
    setTiempo(nuevosTiempos[seleccion]);
    setModalVisible(false);
    setInputValue("");
  };

  return (
    <Animated.View style={[styles.container, { backgroundColor }]}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="auto" />
        
        <View style={styles.card}>
          <Titulo titulo="Pomodoro" colorTexto={COLORES.TEXTO} />
          
          <View style={styles.separador} />
          
          <Tabs 
            seleccion={seleccion} 
            setSeleccion={setSeleccion} 
            colorActivo={COLORES.TEXTO}
          />

          <Visor tiempo={tiempo} colorTexto={COLORES.TEXTO} />
          
          <TouchableOpacity 
            onPress={abrirModalDuracion}
            style={styles.botonDuracion}
          >
            <Text style={styles.textoDuracion}>
              Editar duración
            </Text>
          </TouchableOpacity>
          
          <Boton 
            run={run} 
            setRun={setRun} 
            colorFondo={backgroundColor}
            colorTexto={COLORES.TEXTO}
          />
        </View>

        <View style={styles.footer}>
          <Animated.Text style={[styles.footerText, { color: COLORES.TEXTO }]}>
            Pomodoro Timer
          </Animated.Text>
        </View>

        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Duración en minutos</Text>
              
              <TextInput
                style={styles.modalInput}
                placeholder="Minutos"
                keyboardType="number-pad"
                value={inputValue}
                onChangeText={setInputValue}
              />
              
              <View style={styles.modalButtons}>
                <TouchableOpacity 
                  onPress={() => setModalVisible(false)}
                  style={[styles.modalButton, styles.cancelButton]}
                >
                  <Text style={styles.buttonText}>Cancelar</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  onPress={guardarDuracion}
                  style={[styles.modalButton, styles.saveButton]}
                >
                  <Text style={styles.buttonText}>Guardar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

      </SafeAreaView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? 35 : 0,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    width: "90%",
    backgroundColor: "#FFF",
    borderRadius: 30,
    padding: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 0,
    elevation: 8,
    borderWidth: 3,
    borderColor: "#00000010",
  },
  separador: {
    height: 2,
    width: "100%",
    backgroundColor: "#F0F0F0",
    marginVertical: 15,
    borderRadius: 1,
  },
  botonDuracion: {
    width: "80%",
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginVertical: 10,
    borderRadius: 12,
    backgroundColor: "#F0F0F0",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E0D6EB",
  },
  textoDuracion: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6D5E75",
  },
  footer: {
    marginTop: 40,
    opacity: 0.7,
  },
  footerText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 25,
    width: "80%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#6D5E75",
    marginBottom: 15,
  },
  modalInput: {
    width: "100%",
    borderWidth: 2,
    borderColor: "#E0D6EB",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    color: "#6D5E75",
    marginBottom: 20,
    textAlign: "center",
  },
  modalButtons: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-around",
  },
  modalButton: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 12,
    minWidth: 100,
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "#B5EAD7",
  },
  saveButton: {
    backgroundColor: "#FF9AA2",
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FFF",
  },
});