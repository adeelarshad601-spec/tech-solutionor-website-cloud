import React from "react";
import Eclipse from "../../../../../Components/Images/eclipse3.png";
import ManImage from "../../../../../Components/Images/appdev.png";
import Image from "next/image";

const TransformingIdeas = () => {
  return (
    <div className="relative overflow-hidden">
    <div className="relative w-full bg-[#41b349] h-[245px] mt-40 sm:mb-[80px] md:mb-[60px] overflow-visible z-20">
      {/* CONTENT WRAPPER */}
      <div className="relative max-w-[1140px] mx-auto px-5 md:px-10 h-full flex items-center">
        <div className="w-full flex flex-col md:flex-row items-center md:items-center justify-between gap-8">
          {/* LEFT IMAGE */}
          <div className="relative w-full md:w-1/2 flex justify-center md:justify-start">
            <Image src={ManImage} alt="App Development" width={520} height={520}
              className=" relative -top-7 max-w-[260px] object-contain "/>
          </div>

          {/* RIGHT TEXT */}
          <div className="relative w-full md:w-1/2 sm:text-black md:text-white text-center md:text-left">
            <h1 className=" uppercase font-bold leading-tight tracking-wide sm:text-[26px] md:text-[33px] text-center ">
              <span className="block">transforming ideas into</span>
              <span className="block">powerful mobile</span>
              <span className="block">applications</span>
            </h1>
          </div>
        </div>
      </div>
         
    </div>
    <div className="relative z-10 flex justify-center mt-30 md:mt-10">
  <p className="max-w-[900px] text-sm sm:text-base sm:text-justify  md:text-left px-5 ml-10 md:mx-[60px]">
    At Tech Solutionor we specialize in creating innovation and high performance mobile applications tailored to your business needs. Our experienced team of developers is adept at building apps for both IOS and Android platforms, ensuring a seamless and engaging use experience.
  </p>
</div>

    <div className="absolute right-30 lg:right-70 bottom-[0] overflow-hidden z-0">
          <Image
            src={Eclipse}
            alt="Eclipse"
            width={200}
            height={200}
            className="opacity-90 hidden md:block"
          />
        </div>
    </div>
  );
};

export default TransformingIdeas;
