import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import { FaShoppingCart } from "react-icons/fa";

function Navbar() {
  return (
    <header className="w-full h-[66px] bg-[#002045]">
      <div className="max-w-[1200px] mx-auto h-full px-8 flex items-center justify-between">

        {/* Logo */}
        <img
          src={logo}
          alt="logo"
          className="w-[90px] object-contain"
        />

        {/* Menu */}
        <ul className="flex items-center gap-16 text-[11px] font-medium uppercase text-white">

          <li className="cursor-pointer text-orange-400">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-orange-400" : "text-white"
              }
            >
              Home
            </NavLink>
          </li>

          <li className="cursor-pointer">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                isActive ? "text-orange-400" : "text-white"
              }
            >
              Products
            </NavLink>
          </li>

          <li className="cursor-pointer">
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "text-orange-400" : "text-white"
              }
            >
              About
            </NavLink>
          </li>

        </ul>

        {/* Cart */}
        <div className="relative">
          <FaShoppingCart className="text-white text-lg" />

          <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-blue-500 text-[9px] flex items-center justify-center">
            2
          </div>
        </div>

      </div>
    </header>
  );
}

export default Navbar;