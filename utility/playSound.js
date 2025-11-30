import { Audio } from "expo-av";

const playSound = async (archivoSonido) => {
  try {
    const { sound } = await Audio.Sound.createAsync(archivoSonido);

    sound.setOnPlaybackStatusUpdate(async (status) => {
      if (status.didJustFinish) {
        await sound.unloadAsync();
      }
    });

    await sound.playAsync();
    
  } catch (error) {
    console.warn("Error al reproducir el sonido:", error);
  }
};

export default playSound;