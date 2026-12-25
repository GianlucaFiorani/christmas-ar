
import { useEffect, useRef, useState } from "react";
import { MindARThree } from "mind-ar/dist/mindar-image-three.prod.js";

import "../styles/ar.css";

function ARExperience({ onBack }) {
  const containerRef = useRef(null);
  const [status, setStatus] = useState("Avvio della fotocamera...");

  useEffect(() => {
    if (!containerRef.current) return;

    let mindarThree;
    let active = true;

    const startAR = async () => {
      try {
        mindarThree = new MindARThree({
          container: containerRef.current,
          imageTargetSrc: "/assets/markers/christmas-card.mind",
          maxTrack: 1,
        });

        const anchor = mindarThree.addAnchor(0);

        anchor.onTargetFound = () => {
          if (active) setStatus("Biglietto riconosciuto! 🎄");
        };

        anchor.onTargetLost = () => {
          if (active) setStatus("Inquadra il tuo biglietto natalizio...");
        };

        await mindarThree.start();

        const video = containerRef.current.querySelector("video");

console.log("Video trovato:", video);
console.log("Video pronto:", video?.readyState);
console.log("Video in pausa:", video?.paused);
console.log("Dimensioni video:", video?.videoWidth, video?.videoHeight);

        if (!active) {
          mindarThree.stop();
          return;
        }

        const { renderer, scene, camera } = mindarThree;

        renderer.setAnimationLoop(() => {
          renderer.render(scene, camera);
        });

        setStatus("Inquadra il tuo biglietto natalizio...");
      } catch (error) {
        console.error("Errore durante l'avvio di MindAR:", error);
        if (active) {
          setStatus("Impossibile avviare la fotocamera. Controlla i permessi.");
        }
      }
    };

    startAR();

    return () => {
      active = false;

      if (mindarThree) {
        mindarThree.renderer?.setAnimationLoop(null);
        mindarThree.stop();
      }
    };
  }, []);

  return (
    <div className="ar-screen">
      <div ref={containerRef} className="ar-container" />

      <div className="ar-overlay">
        <h2>La magia del Natale ✨</h2>

        <p>{status}</p>

        <button onClick={onBack}>Torna indietro</button>
      </div>
    </div>
  );
}

export default ARExperience;
