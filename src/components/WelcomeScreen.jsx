
import "../styles/welcome.css";

function WelcomeScreen({ onStart }) {
  return (
    <main className="welcome-screen">
      <div className="welcome-content">
        <h1>Buon Natale! 🎄</h1>

        <p>Abbiamo preparato una sorpresa speciale per te...</p>

        <button onClick={onStart}>
          Scopri la sorpresa 🎁
        </button>
      </div>
    </main>
  );
}

export default WelcomeScreen;
