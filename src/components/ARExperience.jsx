import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { FBXLoader } from "three/addons/loaders/FBXLoader.js";
import { MindARThree } from "mind-ar/dist/mindar-image-three.prod.js";

import "../styles/ar.css";

function ARExperience({ onBack }) {
  const containerRef = useRef(null);
  const [status, setStatus] = useState("Avvio della fotocamera...");
  const [modelStatus, setModelStatus] = useState("Carico il modello...");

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

            // il modello e' alto circa 180 unita', il biglietto e' largo 1
            model.scale.setScalar(0.0045);
            // lo fa stare in piedi, uscendo dal biglietto
            model.rotation.x = Math.PI / 2;

          model.traverse((child) => {
            if (!child.isMesh) return;
            child.frustumCulled = false;

            const materials = [child.material].flat().map((m) => {
              if (m.map) m.map.encoding = THREE.sRGBEncoding;

              // volto: nessuna luce, si vede la foto com'è
              if (m.name.endsWith("001")) {
                return new THREE.MeshBasicMaterial({
                  name: m.name,
                  map: m.map,
                  polygonOffset: true,
                  polygonOffsetFactor: -10,
                  polygonOffsetUnits: -10,
                });
              }

              m.alphaMap = null;
              m.transparent = false;
              m.needsUpdate = true;
              return m;
            });

            child.material = Array.isArray(child.material) ? materials : materials[0];
          });

            anchor.group.add(model);

            if (model.animations.length > 0) {
              mixer = new THREE.AnimationMixer(model);
              mixer.clipAction(model.animations[0]).play();
            }

            setModelStatus("Modello caricato ✅");
          },
          (event) => {
            if (active) {
              setModelStatus(`Carico il modello: ${(event.loaded / 1e6).toFixed(1)} MB`);
            }
          },
          (error) => {
            console.error("Errore nel caricamento del modello:", error);
            if (active) setModelStatus(`Errore modello: ${error.message}`);
          }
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