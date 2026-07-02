// import Navbar from "./Commpnents/navbar";
// import Hero from "./Commpnents/hero";
// import Services from "./Commpnents/services";
// import Footer from "./Commpnents/footer";
// import Products from "./Commpnents/Products";
// import support from "./assets/support.png";
// import factory from "./assets/factory.png";
// import quality from "./assets/quality.png";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";

function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
        </Routes  >
      </BrowserRouter>
  );
}

export default App;
