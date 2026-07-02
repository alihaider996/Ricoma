import heroImage from "../assets/hero.jpg";
import Group5846 from "../assets/Group 5846.png";

import { IoMdPlay } from "react-icons/io";

function Hero() {
  return (<section className="bg-[#0057D9] text-white pt-[90px] pb-[120px] px-6 md:px-20 relative overflow-hidden">

    <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row justify-between items-start gap-12">

      {/* Left Side */}
      <div className="max-w-[500px]">

        <h1 className="text-[62px] leading-[68px] font-bold">
          Dui Augue Lectus
          <br />
          In Ut At Lorem
        </h1>

        <p className="mt-8 text-[14px] leading-6 text-gray-100">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem nec aenean leo pulvinar morbi pulvinar sagittis, hac massa. Vulputate bibendum et in mattis nec duis nec, magna. Nunc, mattis purus dolor risus commodo. Tempus molestie morbi ultrices nunc.<span className=" bg-yellow-400 text-black font-bold ml-1 px-1 py-1">
            Semper nam ridiculus duis bibendum risus,arcu.
          </span>
        </p>

        <div className="block mt-1">
          <span className="bg-yellow-400 text-black font-bold px-2">
            bibendum risus, arcu arcu.
          </span>
        </div>

        <p className="mt-8 text-[14px] leading-8 text-gray-100">
          Nulla ut elementum, nibh viverra pharetra eu. Aliquet sem condimentum posuere cursus quis risus. Mauris, auctor ridiculus blandit lacus. Porttitor diam a amet pharetra tellus, senectus augue. Id sed a quis morbi ac odio cursus metus sit. Sapien ut non eu non egestas non mauris. Elit, scelerisque mauris aenean justo.<span className=" bg-yellow-400 text-black font-bold ml-1 px-1 py-1">
            Porttitor diam a amet pharetra tellus, senectus augue. Id sed a quis morbi ac odio cursus metus sit. Sapien ut non eu non egestas non mauris. Elit, scelerisque mauris aenean justo.
          </span>
        </p>

        <div className="mt-10 relative w-[260px] md:w-[300px]">
          <img
            src={heroImage}
            alt="hero"
            className="w-full h-[180px] object-cover rounded-[20px]"
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center text-white text-xl">
              <IoMdPlay />
            </div>
          </div>
        </div>

      </div>

      {/* Form Side */}
      <div className="relative mt-19 w-full max-w-[420px]  lg:mx-0">
        <div className="flex">
          {/* Orange */}
          <div className="w-[280px] md:w-[280px] h-[100px] -mt-4 bg-[#FA6101] rounded-[20px] absolute right-0 z-30"></div>
          {/* Blue */}
          <div className=" w-[210px] md:w-[210px] h-[332px] bg-[#002045] rounded-[56px] absolute left-0 z-20 -top-14"></div>
          {/* Gray */}
          <div className="w-[70%] md:w-[248px] h-[332px] bg-[#DCE7F7] rounded-[58px] opacity-80 absolute z-10 right-0 -top-20 mr-2.5 mt-2"></div>
        </div>
        <div className="z-50 relative bg-white overflow-hidden shadow-2xl mt-[80px] md:mt-[60px] w-full max-w-[592px] min-h-[690px]">
          {/* <div className="h-5 bg-orange-500"></div> */}
          <div className="p-6">
            <h2 className="text-[#0B1736] text-2xl font-bold text-center mb-6">
              Dictumst dui egestas.
            </h2>

            <div className="grid grid-cols-2 gap-3">

              <input
                type="text"
                placeholder="First Name"
                className=" border rounded p-4 text-black text-sm"
              />

              <input
                type="text"
                placeholder="Last Name"
                className="border rounded p-4 text-black text-sm"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="border rounded p-4 text-black text-sm"
              />

              <input
                type="text"
                placeholder="Phone Number"
                className="border rounded p-4 text-black text-sm"
              />

            </div>

            <input
              type="text"
              placeholder="Country"
              className="border rounded p-4 text-black text-sm w-full mt-3"
            />

            <button className="w-full bg-orange-500 text-white py-4 font-bold mt-4">
              Et nibh lacus elit.
            </button>

            <div className="flex justify-center mt-6">
              <img
                src={Group5846}
                alt="Trust Badges"
                className="w-[280px] object-contain"
              />
            </div>

            <div className="bg-[#F5F5F5] mt-8 p-4 rounded-lg relative">

              <div className="absolute top-0 right-0 bg-orange-500 text-white w-10 h-10 flex items-center justify-center">
                ❞
              </div>

              <h4 className="text-black font-bold mb-2">
                Sit eu.
              </h4>

              <p className="text-gray-600 text-sm leading-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Porta venenatis, lobortis proin justo.
              </p>

              <div className="text-orange-500 mt-3">
                ★★★★★
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  </section>
  );
}

export default Hero;