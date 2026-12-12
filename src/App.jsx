
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Background from "./components/Background";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import "./styles/global.css";

function App() {
  return (
    <div className="app">
      <Background />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
    </div>
  );
}

export default App;
