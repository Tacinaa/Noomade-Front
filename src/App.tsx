import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Tendances from "./pages/Tendances";
import Recettes from "./pages/Recettes";
import "./styles/header.css";
import "./styles/app.css"; 
const App: React.FC = () => {
  return (
    <Router>
      <div className="page-container">
        <Header />

        <main className="content-wrap">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tendances" element={<Tendances />} />
            <Route path="/alimentaire" element={<Recettes />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;