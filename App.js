import React, { useState } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <nav className="navbar">
        <h1 className="logo">MySite</h1>

        <div className="nav-content">
          <p className="para">
            {isLoggedIn
              ? "Welcome back, User 😊"
              : "Please sign in to continue"}
          </p>

          {isLoggedIn ? (
            <button onClick={() => setIsLoggedIn(false)}>
              Sign Out
            </button>
          ) : (
            <button onClick={() => setIsLoggedIn(true)}>
              Sign In
            </button>
          )}
        </div>
      </nav>

      <div className="main">
        <h2>Home Page</h2>
        <p>This is a simple React Navbar with login feature.</p>
      </div>
    </div>
  );
}

export default App;