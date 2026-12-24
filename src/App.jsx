import { useState } from "react";

import WelcomeScreen from "./components/WelcomeScreen";
import ARExperience from "./components/ARExperience";

function App() {
  const [screen, setScreen] = useState("welcome");
  const [cameraStream, setCameraStream] = useState(null);
  const [cameraError, setCameraError] = useState("");

  const enableCamera = async () => {
    try {
      setCameraError("");

      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Fotocamera non supportata. Utilizza HTTPS o localhost.");
      }

      let stream;

      try {
        // Prima proviamo la fotocamera posteriore
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: "environment" },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });
      } catch (firstError) {
        console.warn("Fotocamera posteriore non disponibile, provo quella predefinita:", firstError);

        // Fallback: qualsiasi fotocamera disponibile
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
      }

      setCameraStream(stream);
    } catch (error) {
      console.error("Errore fotocamera:", error);

      setCameraError(
        error.name === "NotAllowedError"
          ? "Permesso fotocamera negato. Controlla le impostazioni del browser."
          : error.name === "NotReadableError"
            ? "Fotocamera occupata o impossibile da avviare. Chiudi altre applicazioni che la utilizzano."
            : error.message,
      );
    }
  };

  const stopCamera = () => {
    cameraStream?.getTracks().forEach((track) => track.stop());
    setCameraStream(null);
  };

  const startAR = () => {
    if (!cameraStream) return;
    setScreen("ar");
  };

  const backToWelcome = () => {
    stopCamera();
    setScreen("welcome");
  };

  return (
    <>
      {screen === "welcome" && <WelcomeScreen cameraReady={!!cameraStream} cameraError={cameraError} onEnableCamera={enableCamera} onStart={startAR} />}

      {screen === "ar" && <ARExperience cameraStream={cameraStream} onBack={backToWelcome} />}
    </>
  );
}

export default App;
