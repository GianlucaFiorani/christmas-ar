import { useEffect, useRef } from "react";

import "../styles/ar.css";

function ARExperience({ cameraStream, onBack }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!videoRef.current || !cameraStream) return;

    videoRef.current.srcObject = cameraStream;

    videoRef.current.play().catch(console.error);

    return () => {
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, [cameraStream]);

  return (
    <div className="ar-screen">
      <video ref={videoRef} autoPlay playsInline muted className="ar-video" />

      <div className="ar-overlay">
        <h2>La magia del Natale ✨</h2>

        <p>Inquadra il tuo biglietto natalizio...</p>

        <button onClick={onBack}>Torna indietro</button>
      </div>
    </div>
  );
}

export default ARExperience;
