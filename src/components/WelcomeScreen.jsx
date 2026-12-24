import "../styles/welcome.css";

function WelcomeScreen({ cameraReady, cameraError, onEnableCamera, onStart }) {
  return (
    <main className="welcome-screen">
      <div className="welcome-content">
        <h1>Buon Natale! 🎄</h1>

        <p>Abbiamo preparato una sorpresa speciale per te...</p>

        {!cameraReady && <button onClick={onEnableCamera}>Abilita fotocamera 📷</button>}

        {cameraReady && (
          <>
            <p>Fotocamera abilitata! 🎉</p>

            <button onClick={onStart}>Scopri la sorpresa 🎁</button>
          </>
        )}

        {cameraError && <p className="camera-error">{cameraError}</p>}
      </div>
    </main>
  );
}

export default WelcomeScreen;
