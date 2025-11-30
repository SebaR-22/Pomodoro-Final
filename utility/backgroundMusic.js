import { Audio } from "expo-av";
import { useEffect, useRef } from "react";

const useBackgroundMusic = (isRunning) => {
  const soundRef = useRef(null);

  useEffect(() => {
    const manageMusic = async () => {
      try {
        if (isRunning) {
          if (!soundRef.current) {
            const { sound } = await Audio.Sound.createAsync(
              require("../assets/sound/background_music.mp3"),
              { shouldPlay: false, isLooping: true }
            );
            soundRef.current = sound;
          }

          const status = await soundRef.current.getStatusAsync();
          if (!status.isPlaying) {
            await soundRef.current.playAsync();
          }
        } else {
          if (soundRef.current) {
            const status = await soundRef.current.getStatusAsync();
            if (status.isPlaying) {
              await soundRef.current.pauseAsync();
            }
          }
        }
      } catch (error) {
        console.warn("Error managing background music:", error);
      }
    };

    manageMusic();

    return () => {
      if (soundRef.current) {
        soundRef.current.pauseAsync().catch(() => {});
      }
    };
  }, [isRunning]);

  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync().catch(() => {});
      }
    };
  }, []);
};

export default useBackgroundMusic;
