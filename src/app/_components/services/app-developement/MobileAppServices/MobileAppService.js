import React from "react";
import ServiceImage from "../../../../../Components/Images/servicesapp.png";
import Image from "next/image";

const MobileAppService = () => {
  return (
    <div className="relative w-full bg-white mt-10 flex justify-center items-center">
      <div
        className="
          max-w-[1140px]
          mx-auto
          px-6 md:px-10
          py-10 md:py-5
          flex flex-col md:flex-row
          items-start md:items-center
          gap-5
        "
      >
        <div className="w-full md:w-1/2 flex flex-col gap-5 md:gap-8">
          <h1 className="uppercase text-[#41b349] text-[20px] sm:text-[24px] md:text-[40px]  font-bold leading-tight">
            our mobile app <br />
            development services
          </h1>

          <p className="text-[15px] leading-relaxed text-justify max-w-[800px]">
            Mobile App Development Services, create design and deploy
            applications for IOS and Android Platforms. They ensure a seamless
            user experience through comprehensive coding, testing and
            maintenance.
          </p>
        </div>
        <div className="md:flex w-full md:w-1/2 mt-[43px] flex md:relative md:mb-20 justify-center md:justify-end relative md:right-[120px]">
          <Image
            src={ServiceImage}
            alt="Mobile App Services"
            width={200}
            height={200}
            className="w-full max-w-[180px] object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default MobileAppService;
