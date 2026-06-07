/* eslint-disable */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/projects";
import Contact from "./components/ContactPage"


import "./App.css";


function App() {
  return (
    <div>
      <Navbar />
      <Hero/>
      <Skills />
       <Projects />
        <Contact />
     
    </div>
  );
}

export default App;
