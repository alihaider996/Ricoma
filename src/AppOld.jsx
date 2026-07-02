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
      {/* <Navbar /> */}
      {/* <Hero /> */}

      {/* Stats Card */}
      {/* <div className="relative -top-24 z-30">
        <div className="mx-20 bg-white rounded-xl shadow-2xl -top-40">
          <div className="flex justify-between w-full text-center">
            <div className="py-8 flex justify-center gap-x-10 w-full border-r my-10 border-[#EEEFF2]">
              <img
                src={support}
                alt="support"
                className="w-10 mb-3 object-contain"
              />
              <div className="text-start" >
                <h3 className="text-[25px] font-bold text-[#0B1736]">
                  24/7
                </h3>
                <p className="text-xs text-[20px] text-gray-500 mt-2">
                  LOREM IPSUM
                </p>
              </div>
            </div>

            <div className="py-8 flex justify-center gap-x-10 w-full border-r my-10 border-gray-200 ">
              <img
                src={factory}
                alt="factory"
                className="w-10 mb-3 object-contain"
              />
              <div className="text-start">
                <h3 className="text-4xl font-bold text-[#0B1736]">
                  30+
                </h3>

                <p className="text-[20px] text-gray-500 mt-2">
                  LOREM IPSUM
                </p>
              </div>
            </div>

            <div className="py-8 flex justify-center gap-x-10 w-full border-r my-10 border-gray-200">
              <img
                src={quality}
                alt="quality"
                className="w-10 h-10 mb-3 object-contain"
              />
              <div className="text-start">
                <h3 className="text-4xl font-bold text-[#0B1736]">
                  50+
                </h3>

                <p className="text-[20px] text-gray-500 mt-2">
                  LOREM IPSUM
                </p>
              </div>
            </div>

          </div>

        </div>
      </div> */}

      {/* <Services />
      <Products />
      <Footer /> */}

      {/* <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
  );
}

export default App;
