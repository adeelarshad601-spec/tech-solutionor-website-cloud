import React from "react";
import Eclipse from "../../../../../Components/Images/webdeveclipse.png";
import WebDevDots from "../../../../../Components/Images/webdevbannerdots.png";
import WebDevImage from "../../../../../Components/Images/webdevbannerpic.png";
import Image from "next/image";
const WebDevBanner = () => {
  return (
    <div className="relative w-full bg-[#41b349] overflow-hidden mt-5">
  <div className="absolute inset-0 z-0 pointer-events-none">
    <Image
      src={WebDevDots}
      alt="Web Dev Dots"
      fill
      className="object-cover opacity-100"
    />
  </div>
  <div className="relative z-10 max-w-[1140px] mx-auto px-5 lg:pl-10 md:px-16 py-12 md:py-20 flex flex-col md:flex-row items-center md:items-start gap-10">
    <div className="w-full md:w-1/2 text-white">
      <h1 className="font-bold tracking-wide leading-tight
        text-[28px]
        sm:text-[36px]
        md:text-[48px]
        lg:text-[56px]">

        <span className="block">WEB</span>
        <span className="block">DEVELOPM<br className="hidden md:block lg:hidden" />ENT</span>
        <span className="block">SERVICES</span>

      </h1>

      <p className="mt-5 max-w-[480px] text-sm sm:text-base">
        Build a robust foundation that enhances engagement and supercharges
        your digital marketing.
      </p>
    </div>

    {/* Right Image */}
    <div className="w-full md:w-1/2 flex justify-center md:justify-end xl:-mb-30">
      <Image
        src={WebDevImage}
        alt="Web Dev Image"
        width={600}
        height={520}
        className="
          w-full
          max-w-[280px]
          sm:max-w-[350px]
          md:max-w-[450px]
          lg:max-w-[520px]
          object-contain
        "
      />
    </div>
  </div>

  {/* Eclipse */}
  <div className="absolute -left-7 bottom-5 z-50">
    <Image
      src={Eclipse}
      alt="Eclipse"
      width={600}
      height={600}
      className="w-[250px] md:w-[450px]"
    />
  </div>

</div>

  );
};

export default WebDevBanner;
