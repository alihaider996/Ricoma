import machine1 from "../assets/machine1.png";
import machine2 from "../assets/machine2.png";
import machine3 from "../assets/machine3.png";
import vivamusIcon from "../assets/vivamus.jpg";
import acPotentieIcon from "../assets/ac-potentie.jpg";
import sedFeugiatIcon from "../assets/sed-feugiat.jpg";
import vitaeTortorIcon from "../assets/vitae-tortor.jpg";
import facebookLogo from "../assets/DEV'S TESTING (21)/header/hero/f_logo_RGB-Blue_1024.png";
import stars from "../assets/DEV'S TESTING (19)/hero/Group 5108.png";
import quoteIcon from "../assets/DEV'S TESTING (20)/hero/Group 5175.png";

function Services() {
  return (
    <section className="py-16 px-6 md:px-20">

      <h2 className="text-center text-6xl font-bold text-[#0B1736] leading-tight">
        Pellentesque Tortor
        <br />
        Aliquet Arcu Nunc.
      </h2>
      <div className="max-w-[1170px] mx-auto grid md:grid-cols-2 gap-[30px]">
        {/* Left Card */}
        <div className="w-full bg-white shadow-2xl">
          <div className="bg-[#0F5FCF] text-white w-full rounded-t-xl py-2 text-[34px] font-semibold leading-tight flex items-center justify-center text-center px-4 ">
            Lorem ipsum dolor sit amet, consectetur
          </div>
          <div className="w-full h-[321px] flex items-center justify-center bg-[#F5F5F5]">
            <img
              src={machine1}
              alt="machine"
              className="h-36 object-contain"
            />
          </div>

          <div className=" py-5 relative mx-6">
            {/*Review box 1 */}
            <div className="absolute w-full flex -top-16 bg-white shadow-md p-4">

              {/* Facebook Icon */}
              <img
                src={facebookLogo}
                alt="facebook"
                className=" w-4 h-4"
              />

              {/* Quote Icon */}
              <img
                src={quoteIcon}
                alt="quote"
                className="absolute top-0 right-0 w-10"
              />

              <div className="flex gap-4 pl-6">

                <img
                  src={vivamusIcon}
                  alt="Vivamus"
                  className="w-14 h-14 rounded-full object-cover"
                />

                <div>

                  <h4 className="font-bold text-black">
                    Vivamus.
                  </h4>

                  <p className="text-sm text-gray-600 mt-1">
                    Sed consectetur at sapien.
                  </p>

                  <img
                    src={stars}
                    alt="stars"
                    className="mt-3 w-24"
                  />

                </div>
              </div>
            </div>
            <div className="bg-white my-10 relative mt-12  shadow-md p-4">

              <img
                src={facebookLogo}
                alt="facebook"
                className="absolute top-3 left-3 w-4 h-4"
              />

              <img
                src={quoteIcon}
                alt="quote"
                className="absolute top-0 right-0 w-10"
              />

              <div className="flex gap-4 pl-6">

                <img
                  src={sedFeugiatIcon}
                  alt="Sed Feugiat"
                  className="w-14 h-14 rounded-full object-cover"
                />

                <div>

                  <h4 className="font-bold text-black">
                    Sed feugiat.
                  </h4>

                  <p className="text-sm text-gray-600 mt-1">
                    Amet lorem nec diam.
                  </p>

                  <img
                    src={stars}
                    alt="stars"
                    className="mt-3 w-24"
                  />

                </div>
              </div>
            </div>

            <p className="text-sm text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Consectetur auctor malesuada hendrerit nec, porttitor nunc
              tristique. Egestas eget fermentum at eget nunc et nisi eu lorem.
            </p>
            <button className="w-full mt-6 bg-orange-500 text-white py-3 font-semibold">
              DOLOR
            </button>
          </div>



        </div>
      
        {/* Right Card */}
        <div className="w-full bg-white shadow-2xl">
          <div className="bg-[#0F5FCF] text-white w-full rounded-t-xl py-2 text-[34px] font-semibold leading-tight flex items-center justify-center text-center px-4">
            Lorem ipsum dolor sit amet, consectetur
          </div>
          <div className="w-full h-[321px] flex items-center justify-center bg-[#F5F5F5]">
            <img
              src={machine1}
              alt="machine"
              className="h-28 object-contain"
            />

            <img
              src={machine2}
              alt="machine"
              className="h-28 object-contain"
            />

            <img
              src={machine3}
              alt="machine"
              className="h-28 object-contain"
            />
          </div>

          <div className="pt-16 space-y-4 relative mx-6">
            <div className="absolute w-full flex -top-16 bg-white shadow-md p-4">

              {/* Facebook Icon */}
              <img
                src={facebookLogo}
                alt="facebook"
                className="absolute top-3 left-3 w-4 h-4"
              />

              {/* Quote Icon */}
              <img
                src={quoteIcon}
                alt="quote"
                className="absolute top-0 right-0 w-10"
              />

              <div className="flex gap-4 pl-6">

                <img
                  src={acPotentieIcon}
                  alt="Ac potenti"
                  className="w-14 h-14 rounded-full object-cover"
                />

                <div>

                  <h4 className="font-bold text-black">
                    Ac potenti.
                  </h4>

                  <p className="text-sm text-gray-600 mt-1">
                    Consectetur porttitor nunc.
                  </p>

                  <img
                    src={stars}
                    alt="stars"
                    className="mt-3 w-24"
                  />

                </div>

              </div>

            </div>


            <div className="relative bg-white shadow-md p-4">

              {/* Facebook Icon */}
              <img
                src={facebookLogo}
                alt="facebook"
                className="absolute top-3 left-3 w-4 h-4"
              />

              {/* Quote Icon */}
              <img
                src={quoteIcon}
                alt="quote"
                className="absolute top-0 right-0 w-10"
              />

              <div className="flex gap-4 pl-6">

                <img
                  src={vitaeTortorIcon}
                  alt="Vitae Tortor"
                  className="w-14 h-14 rounded-full object-cover"
                />

                <div>

                  <h4 className="font-bold text-black">
                    Vitae tortor.
                  </h4>

                  <p className="text-sm text-gray-600 mt-1">
                    Lorem ipsum dolor sit amet.
                  </p>

                  <img
                    src={stars}
                    alt="stars"
                    className="mt-3 w-24"
                  />

                </div>

              </div>

            </div>
            <p className="text-sm text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Enim, ornare nulla sapien urna, mi quam tristique sapien.
              Eget condimentum enim aenean viverra lacus, gravida facilisis.
              Arcu.
            </p>

          </div>

          <button className="w-full mt-6 bg-orange-500 text-white py-3 font-semibold">
            CURSUS
          </button>

        </div>

      </div>

    </section>
  );
}

export default Services;