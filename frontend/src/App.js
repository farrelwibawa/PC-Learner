import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ComponentsList from "./pages/ComponentsList";
import ComponentDetail from "./pages/ComponentDetail";
import Quiz from "./pages/Quiz";
import Experiment from "./pages/Experiment";
import About from "./pages/About";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/components" element={<ComponentsList />} />
          <Route path="/components/:id" element={<ComponentDetail />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/experiment" element={<Experiment />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
