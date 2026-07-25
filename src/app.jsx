import { BrowserRouter, Routes, Route } from "react-router-dom";
import Lancer from "./pages/lancer/lancer";
import Gol from "./pages/gol/gol";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* rota padrão "/" que abre o Lancer */}
        <Route path="/" element={<Lancer />} />
        <Route path="/Lancer" element={<Lancer />} />
        <Route path="/Gol" element={<Gol />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
