import React from "react";
import AppDevDots from "../../../../../Components/Images/webdevbannerdots.png";
import Image from "next/image";

const AppDevBanner = () => {
  return (
  <div className="w-full">
    
      {/* BLACK HEADER */}
      <div className="w-full px-5 pb-15 mt-10">
        <div className="mx-auto w-full h-[150px] bg-black flex items-center justify-center md:max-w-[1200px]  lg:max-w-[1140px]">
          <h1 className="text-white text-center text-[32px] font-bold"> APP DEVELOPMENT</h1>
        </div>
      </div>

      {/* GREEN OVERLAPPING CARD */}
      <div className="w-full px-5 -mt-[90px]">
        <div className="relative mx-auto w-full bg-green-600 rounded-[20px] shadow-xl py-20 text-center md:max-w-[500px] lg:max-w-[900px] overflow-hidden z-20">
          {/* FULL COVER BACKGROUND IMAGE */}
          <Image src={AppDevDots} alt="Web Dev Dots" fill className="absolute top-15 left-0 w-full h-full object-cover opacity-100" priority/>
          {/* CARD TEXT */}
          <h2 className="relative text-white text-4xl sm:text-[40px] md:text-[45px] font-bold leading-tight z-10"> GET OUR <br /> APP DEVELOPMENT <br /> SERVICE </h2>
        </div>

           {/* Banner Background Dots Image */}
        <div className="relative w-full h-[300px] mt-[-300]  overflow-hidden z-0">
          <Image
            src={AppDevDots} alt="App Devlopment Dots" fill className="object-cover opacity-50 w-full h-full" priority
          />
            {/* Reflect Dots Image */}
          <Image src={AppDevDots} alt="Dots Left" fill className="object-cover scale-x-[-1] opacity-70"/>
        </div>

      </div>

      
    </div>

  );
};

export default AppDevBanner;
