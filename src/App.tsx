import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Tendances from "./pages/Tendances";
import Recettes from "./pages/Recettes";
import "./styles/header.css";

const App: React.FC = () => {
  return (
    <Router>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Tendances" element={<Tendances />} />
          <Route path="/recettes" element={<Recettes />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
};

export default App;