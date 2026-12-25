
import { useState } from "react";

import WelcomeScreen from "./components/WelcomeScreen";
import ARExperience from "./components/ARExperience";

function App() {
  const [screen, setScreen] = useState("welcome");

  const startAR = () => {
    setScreen("ar");
  };

  const backToWelcome = () => {
    setScreen("welcome");
  };

  return (
    <>
      {screen === "welcome" && (
        <WelcomeScreen onStart={startAR} />
      )}

      {screen === "ar" && (
        <ARExperience onBack={backToWelcome} />
      )}
    </>
  );
}

export default App;
