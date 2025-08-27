import React from "react";

const HeroSection = () => {
  return (
    <section className="w-full bg-gray-50 py-12 ">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 px-6">
        
        {/* Left content */}
        <div className="flex flex-col justify-center gap-6">
          <div className="bg-gray-100 p-6 rounded-2xl">
            <h1 className="text-4xl md:text-5xl font-bold">
              FOR <br /> EVERYONE BUT <br /> NOT ANYONE
            </h1>
            <p className="mt-4 text-gray-600">
              We establish personal relationships with our boutiques, to make
              sure each is vetted for a stress-free shopping experience.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="bg-gray-200 p-4 rounded-xl text-center font-semibold">
              #RIP STOP
            </div>
            <div className="bg-gray-200 p-4 rounded-xl text-center font-semibold">
              #INSULATED
            </div>
          </div>
        </div>

        {/* Right image */}
        <div className="relative rounded-2xl overflow-hidden">
            <div className="flex">
                <img
                src="https://i.pinimg.com/736x/cf/96/d2/cf96d20fbbe9ae0d17f3ef3543a55d5b.jpg" // replace with your real image
                alt="Hero"
                className="w-[50%]  object-cover"
            />
                <img
                src="https://i.pinimg.com/736x/77/22/ef/7722ef87b135757d8349014943812e55.jpg" // replace with your real image
                alt="Hero"
                className="w-[50%]  object-cover"
            />
            </div>

          {/* Overlay buttons */}
          <div className="absolute bottom-6 left-6 flex gap-4">
            <button className="bg-white text-gray-800 font-semibold px-4 py-2 rounded-full hover:bg-gray-100 transition">
              LEARN MORE
            </button>
            <a
              href="/contact"
              className="bg-white text-gray-800 font-semibold px-4 py-2 rounded-full hover:bg-gray-100 transition inline-block"
            >
              CONTACT US
            </a>

          </div>
          {/* Small overlay circle */}
          <div className="absolute top-6 right-6 bg-white bg-opacity-80 text-gray-800 font-semibold px-4 py-2 rounded-full cursor-pointer hover:bg-opacity-100 transition">
            SHOP NOW
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
