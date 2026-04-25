import React from "react";
import Dashboard from "./components/Dashboard";
import "./styles/App.css";

function App() {
  return (
    <div className="app-root">
      <header className="header">
        <div className="container">
          <h1>Productivity MVP</h1>
          <p>Moving from raw metrics to better understanding and action.</p>
        </div>
      </header>
      
      <main>
        <Dashboard />
      </main>
      
      <footer style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
        <p>&copy; 2024 Developer Productivity Analytics</p>
      </footer>
    </div>
  );
}

export default App;
