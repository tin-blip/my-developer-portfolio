import "./App.css";
import Navbar from "./components/Navbar";
import About from "./sections/About/About";
import Hero from "./sections/Hero/Hero";
import Skills from "./sections/Skills/Skills";

function App() {
  return (
    <main className="app">
      <Navbar />
      <Hero />
      <About />
      <Skills />
    </main>
  );
}

export default App;
