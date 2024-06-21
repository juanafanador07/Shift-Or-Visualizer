import React from "react";
import {
  Routes,
  Route,
  HashRouter,
} from "react-router-dom";
import Playground from "./pages/playground/Playground";
import Complexity from "./pages/complexity/Complexity";
import Algorithm from "./pages/algorithm/Algorithm";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  return (
    <HashRouter className>
      <Header />
      <main className="w-11/12 mx-auto max-w-screen-2xl">
        <Routes>
          <Route path="/" element={<Playground />} />
          <Route path="/complexity" element={<Complexity />} />
          <Route path="/algorithm" element={<Algorithm />} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  );
}