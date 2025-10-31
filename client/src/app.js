import React, { useState } from "react";
import Chat from "./Chat";
import "./Chat.css";

function App() {
  const [username, setUsername] = useState("");
  const [joined, setJoined] = useState(false);

  return (
    <div className="app">
      {!joined ? (
        <div className="join-container">
          <h2>Join Chat Room</h2>
          <input
            type="text"
            placeholder="Enter your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button onClick={() => username && setJoined(true)}>Join</button>
        </div>
      ) : (
        <Chat username={username} />
      )}
    </div>
  );
}

export default App;
