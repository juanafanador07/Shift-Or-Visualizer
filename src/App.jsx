import React, { useEffect, useState } from "react";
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
  const [appTheme, setAppTheme] = useState("light");

  useEffect(() => {
    let theme = localStorage.getItem("theme");
    if (!theme) {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        theme = "dark";
      } else {
        theme = "light";
      }

      localStorage.setItem("theme", theme); 
    }

    setAppTheme(theme);
  }, [])

  return (
    <HashRouter className>
      <div className={`${appTheme} transition dark:bg-zinc-950 dark:text-zinc-100 text-slate-950 bg-slate-100 flex flex-col justify-between min-h-screen`}>
        <Header />
        <main className="w-11/12 mx-auto max-w-screen-2xl">
          <Routes>
            <Route path="/" element={<Playground />} />
            <Route path="/complexity" element={<Complexity />} />
            <Route path="/algorithm" element={<Algorithm />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}