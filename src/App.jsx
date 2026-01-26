import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

import Home from "./pages/Home";
import Population from "./pages/Population";
import Gender from "./pages/Gender";
import Education from "./pages/Education";
import Water from "./pages/Water";
import Food from "./pages/Food";
import Weather from "./pages/Weather";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/population" element={<Population />} />
        <Route path="/gender" element={<Gender />} />
        <Route path="/education" element={<Education />} />
        <Route path="/water" element={<Water />} />
        <Route path="/food" element={<Food />} />
        <Route path="/weather" element={<Weather />} />
      </Routes>
    </BrowserRouter>
  );
}