import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { FBXLoader } from "three/addons/loaders/FBXLoader.js";
import { MindARThree } from "mind-ar/dist/mindar-image-three.prod.js";

import "../styles/ar.css";

function ARExperience({ onBack }) {
  const containerRef = useRef(null);
  const [status, setStatus] = useState("Avvio della fotocamera...");

  useEffect(() => {
    if (!containerRef.current) return;

    let mindarThree;
    let active = true;
    let mixer;
    const clock = new THREE.Clock();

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

        if (!active) {
          mindarThree.stop();
          return;
        }

        const { renderer, scene, camera } = mindarThree;

        scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 1.5));

        new FBXLoader().load(
          "/assets/models/bestia3D.fbx",
          (model) => {
            if (!active) return;

            // il biglietto e' largo 1 unita': ridimensiona il modello di conseguenza
            const size = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3());
            model.scale.multiplyScalar(0.8 / Math.max(size.x, size.y, size.z));
            anchor.group.add(model);

            if (model.animations.length > 0) {
              mixer = new THREE.AnimationMixer(model);
              mixer.clipAction(model.animations[0]).play();
            } else {
              console.warn("Il file FBX non contiene animazioni");
            }
          },
          undefined,
          (error) => console.error("Errore nel caricamento del modello:", error)
        );

        renderer.setAnimationLoop(() => {
          mixer?.update(clock.getDelta());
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