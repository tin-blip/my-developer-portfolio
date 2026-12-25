import "./App.css";
import Navbar from "./components/Navbar";
import About from "./sections/About/About";
import Hero from "./sections/Hero/Hero";

function App() {
  return (
    <main className="app">
      <Navbar />
      <Hero />
      <About />
    </main>
  );
}

export default App;
