// import orangeBanner from "../assets/orangeBanner.png";
import { useState } from "react";
import machine1 from "../assets/machine1.png";
import machine2 from "../assets/machine2.png";
import machine3 from "../assets/machine3.png";


function Products() {
  const [showCart, setShowCart] = useState(false);

  const products = [
    {
      id: 1,
      image: machine1,
      title: "EM-1010",
      price: "$5999",
      oldPrice: "$7500",
    },
    {
      id: 2,
      image: machine2,
      title: "TC-1501",
      price: "$7999",
      oldPrice: "$9500",
    },
    {
      id: 3,
      image: machine3,
      title: "MT-1501",
      price: "$8999",
      oldPrice: "$10500",
    },
  ];

  return (
    <>
      <section className="py-20 px-6 md:px-20 bg-white">
        <h2 className="text-center text-5xl font-bold text-[#0B1736] mb-4">
          Dui Augue Lectus
        </h2>

        <p className="text-center text-gray-500 mb-12">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Massa leo nec ultrices sit risus nisi non fermentum morbi. Tristique.
        </p>

        <div className="relative">
          {/* <img
            src={orangeBanner}
            alt="Orange Background"
            className="absolute bottom-0 left-0 w-full h-[330px] object-cover"
          /> */}

           <div className="absolute top-40 left-0 w-full h-[430px] overflow-hidden rounded-tl-[140px] bg-gradient-to-r from-[#F97316] via-[#FF8A1D] to-[#FFA726]">
            <div className="absolute -left-40 top-10 w-[450px] h-[450px] rounded-full border border-orange-300 opacity-30"></div>

            <div className="absolute -left-20 top-20 w-[350px] h-[350px] rounded-full border border-orange-300 opacity-20"></div>

            <div className="absolute -right-40 -top-10 w-[450px] h-[450px] rounded-full border border-orange-300 opacity-30"></div>

            <div className="absolute -right-20 top-20 w-[350px] h-[350px] rounded-full border border-orange-300 opacity-20"></div>
          </div> 
          <div className="relative z-10  grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 ">
            {products.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-2xl overflow-hidden"
              >
                <div className="bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-72 object-contain"
                  />
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-2xl text-[#0B1736]">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm mt-2">
                    Commercial Embroidery Machine
                  </p>

                  <div className="flex gap-2 mt-4">
                    <div className="w-4 h-4 rounded-full bg-purple-800"></div>
                    <div className="w-4 h-4 rounded-full bg-green-600"></div>
                    <div className="w-4 h-4 rounded-full bg-red-900"></div>
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <span className="font-bold text-3xl text-[#0B1736]">
                      {item.price}
                    </span>

                    <span className="text-gray-400 line-through">
                      {item.oldPrice}
                    </span>
                  </div>

                  <button
                    onClick={() => setShowCart(true)}
                    className="mt-5 w-full bg-orange-500 text-white py-3 rounded-lg"
                  >
                    ORDER
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {showCart && (
        <>
          <div
            className="fixed inset-0 bg-black/30 z-40"
            onClick={() => setShowCart(false)}
          ></div>

          <div className="fixed inset-0 flex items-center justify-center z-50">
            <div className="bg-white w-[420px] rounded-md shadow-2xl p-5">
              <div className="flex justify-between items-center mb-5">
                <h2 className="font-bold text-lg">Your cart</h2>

                <button
                  onClick={() => setShowCart(false)}
                  className="text-gray-400"
                >
                  ×
                </button>
              </div>

              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <img
                    src={machine1}
                    alt=""
                    className="w-14 h-14 object-contain"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold text-sm">EM-1010</h3>
                    <p className="text-xs text-gray-500">
                      Commercial Embroidery Machine
                    </p>
                  </div>

                  <span className="font-semibold">$5999</span>
                </div>

                <div className="border-t"></div>

                <div className="flex items-center gap-4">
                  <img
                    src={machine3}
                    alt=""
                    className="w-14 h-14 object-contain"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold text-sm">MT-1501</h3>
                    <p className="text-xs text-gray-500">
                      Commercial Embroidery Machine
                    </p>
                  </div>

                  <span className="font-semibold">$8999</span>
                </div>

                <div className="border-t pt-4 flex justify-between font-semibold">
                  <span>Order total</span>
                  <span>$14998</span>
                </div>

                <button className="w-full bg-blue-600 text-white py-3 rounded">
                  Checkout →
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default Products;