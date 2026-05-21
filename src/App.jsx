
import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer"; 
import "./App.css";

function App() {
  return (
    
    <div className="bg-black min-h-screen text-white scroll-smooth flex flex-col justify-between">
      
      
      <Navbar />

      
      <main className="pt-28 space-y-24 w-full flex-grow">
        
        
        <section id="home" className="scroll-mt-28">
          <Home />
        </section>

        <section id="about" className="scroll-mt-28">
          <About />
        </section>

        <section id="education" className="scroll-mt-28">
          <Education />
        </section>

        <section id="skills" className="scroll-mt-28">
          <Skills />
        </section>

        <section id="contact" className="scroll-mt-28">
          <Contact />
        </section>

      </main>

      
      <Footer />
      
    </div>
  );
}

export default App;