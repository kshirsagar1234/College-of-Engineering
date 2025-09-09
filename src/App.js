import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Programs from "./components/Programs";
import CampusLife from "./components/CampusLife";
import Footer from "./components/Footer";
import Admissions from "./components/Admissions";
import About from "./components/About";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Programs />
      <Admissions />
      <CampusLife />
      <About />
      <Footer />
    </div>
  );
}

export default App;
