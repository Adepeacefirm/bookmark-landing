import React, { useContext, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Download from "./components/Download";
import FAQ from "./components/FAQ";
import Stay from "./components/Stay";
import Footer from "./components/Footer";
import AppContextProvider, { AppContext } from "./context/AppContext";
import SelectedFeature from "./components/SelectedFeature";

const App = () => {
  return (
    <div>
      <AppContextProvider>
        <Navbar />
        <Hero />
        <Features />
        <SelectedFeature />
        <Download />
        <FAQ />
        <Stay />
        <Footer />
      </AppContextProvider>
    </div>
  );
};

export default App;
