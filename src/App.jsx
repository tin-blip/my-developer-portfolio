import "./App.css";
import Navbar from "./components/Navbar";
import About from "./sections/About/About";
import Experience from "./sections/Experience/Experience";
import Hero from "./sections/Hero/Hero";
import Projects from "./sections/Projects/Projects";
import Skills from "./sections/Skills/Skills";


function App() {
  return (
    <main className="app">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
    </main>
  );
}

export default App;
