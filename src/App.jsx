import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import Playground from "./pages/playground/Playground";
import Complexity from "./pages/complexity/Complexity";
import Algorithm from "./pages/algorithm/Algorithm";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  return (
    <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Playground/>} />
          <Route path="/complexity" element={<Complexity/>} />
          <Route path="/algorithm" element={<Algorithm/>} />
        </Routes>
        <Footer />
    </BrowserRouter>
  );
}