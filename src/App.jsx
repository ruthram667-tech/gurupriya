import React, { useState, useRef } from 'react';
import Login from './pages/Login';
import StoryJourney from './pages/StoryJourney';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const audioRef = useRef(null);

  const handleLogin = () => {
    setIsAuthenticated(true);
    // Start background music once authenticated
    if (audioRef.current) {
      audioRef.current.volume = 0.15; // Much softer background music
      audioRef.current.play().catch(e => console.log("Audio play prevented by browser", e));
    }
  };

  return (
    <div className="app-container">
      {/* Persistent Background Music */}
      <audio ref={audioRef} src="/velayudham_rathathin.mp3" loop />
      
      {!isAuthenticated ? (
        <Login onLogin={handleLogin} />
      ) : (
        <StoryJourney />
      )}
    </div>
  );
}

export default App;
