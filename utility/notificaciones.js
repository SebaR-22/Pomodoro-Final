import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import playSound from "./playSound";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const enviarNotificacion = async () => {
  try {
    if (Platform.OS !== "web") {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "✨ ¡Tiempo completado! ✨",
          body: "Has hecho un gran trabajo. Es hora de un merecido descanso 🌸",
          sound: true,
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger: null,
      });
    }
  } catch (error) {
    console.warn("No se pudo enviar notificación:", error);
  }

  try {
    await playSound(require("../assets/sound/alarma.mp3"));
  } catch (error) {
    console.warn("No se pudo reproducir sonido:", error);
  }
};