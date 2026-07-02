import { useState, useEffect } from "react";
import logo from "../assets/logo.png";
import facebook from "../assets/DEV'S TESTING (14)/Facebook White Icon.png";
import twitter from "../assets/DEV'S TESTING (15)/Twitter White Icon.png";
import instagram from "../assets/DEV'S TESTING (16)/Instagram White Icon.png";
import youtube from "../assets/DEV'S TESTING (17)/Youtube White Icon.png";
import pinterest from "../assets/DEV'S TESTING (18)/Pinterest White Icon.png";
import { IoMdPlay } from "react-icons/io";

function Footer(){
  const [timeLeft, setTimeLeft] = useState("");

useEffect(() => {
  const targetDate = new Date("2026-12-31T23:59:59").getTime();

  const interval = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
      clearInterval(interval);
      setTimeLeft("TIME UP");
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor(
      (distance % (1000 * 60 * 60)) / (1000 * 60)
    );
    const seconds = Math.floor(
      (distance % (1000 * 60)) / 1000
    );

    setTimeLeft(
      `${String(days).padStart(2, "0")} DAYS : ${String(hours).padStart(2, "0")} HOURS : ${String(minutes).padStart(2, "0")} MIN : ${String(seconds).padStart(2, "0")} SEC`
    );
  }, 1000);

  return () => clearInterval(interval);
}, []);
  return (
    <footer className="bg-[#0B1736] text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid md:grid-cols-4 gap-10 items-start">

          {/* Logo */}
          <div>
            <img
              src={logo}
              alt="Ricoma Logo"
              className="w-[250px] h-auto"
            />
            <div className="flex gap-4 mt-8">
              <img src={facebook} alt="Facebook" className="w-6 h-6 cursor-pointer" />
              <img src={twitter} alt="Twitter" className="w-6 h-6 cursor-pointer" />
              <img src={instagram} alt="Instagram" className="w-6 h-6 cursor-pointer" />
              <img src={youtube} alt="YouTube" className="w-6 h-6 cursor-pointer" />
              <img src={pinterest} alt="Pinterest" className="w-6 h-6 cursor-pointer" />
            </div>
          </div>

          {/* Column 1 */}
          <div className="space-y-1 text-gray-300">
            <p className="text-white">Massa.</p>
            <p>Aliquet et.</p>
            <p>Donec.</p>
            <p>Neque nec feugiat.</p>
          </div>

          {/* Column 2 */}
          <div className="space-y-1 text-gray-300">
            <p className="text-white">Enim.</p>
            <p>Lorem.</p>
            <p>Ipsum.</p>
            <p>Donec.</p>
          </div>

          {/* Image */}
          <div className="mt-10 relative w-[260px] md:w-[300px]">
                     <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600"
              alt="footer"
              className="rounded-md w-full h-52 object-cover"
            />
          
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center text-white text-xl">
                        <IoMdPlay />
                      </div>
                    </div>
                  </div>

            <p className="text-xs text-gray-300 mt-4">
              Elementum lectus suspendisse ipsum.
            </p>

        </div>
      </div>

      {/* Yellow Bar */}
      <div className="bg-yellow-400 py-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="font-semibold text-black">
            NIBH TINCIDUNT.
          </p>

          <p className="font-bold text-black">
            {timeLeft}
          </p>

          <button className="bg-blue-500 text-white px-8 py-2 rounded-full">
            Lorem Ipsum
          </button>

        </div>
      </div>

    </footer >
  );
}

export default Footer;