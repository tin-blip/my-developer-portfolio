import "./App.css";

function App() {
  return (
    <main className="app">
      <div className="container">
        <p className="section-label">My Portfolio</p>

        <h1 className="section-title">
          Building something <span className="text-accent">amazing.</span>
        </h1>

        <p style={{ color: "var(--text-secondary)" }}>
          Welcome to my developer portfolio.
        </p>
      </div>
    </main>
  );
}

export default App;
