import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Tendances from "./pages/Tendances";
import Recettes from "./pages/Recettes";
import "./styles/header.css";
import "./styles/app.css"; 
import FicheRecette from "./pages/FicheRecette";
import ScrollToTop from "./components/ScrollToTop";

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="page-container">
        <Header />

        <main className="content-wrap">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/articles" element={<Tendances />} />
            <Route path="/alimentaire" element={<Recettes />} />
            <Route path="/recette/:id" element={<FicheRecette/>} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;