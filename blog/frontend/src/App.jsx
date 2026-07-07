import React, { useState } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import "./App.css";

export default function App() {
  const [token, setToken] = useState(null);

  return (
    <div className="App">
      <h1>Blog Website</h1>
      {!token ? (
        <>
          <Register />
          <Login setToken={setToken} />
        </>
      ) : (
        <Dashboard token={token} />
      )}
    </div>
  );
}
