import React from "react";
import SoftwareBannerImage from "../../../../../Components/Images/softwaredevbanner.webp";
import Image from "next/image";

const SoftwareDevBanner = () => {
  return (
    <div className="bg-[#2b2828] w-full font-sans">
      <div className="relative z-10 max-w-[1140px] mx-auto px-5 lg:pl-10 md:px-16 py-12 md:py-14 flex flex-col md:flex-row items-center md:items-start gap-10">
        <div className="w-full md:w-1/2 text-white mb-0">
          <h1
            className="font-bold tracking-wide leading-tight
              text-[36px]
              sm:text-[36px]
              md:text-[48px]
              lg:text-[60px]"
          >
            <span className="block">We Compose <br className="lg:hidden xl:block" />Software </span>
            {/* <span className="block">Software</span> */}
            <span className="block">Masterpieces</span>
          </h1>

          <p className="mt-5 max-w-[480px] text-sm sm:text-base mb-10 xl:pb-15">
            Digital agencies can vary in size and specialization. Some may focus on specific niches, such as healthcare or e-commerce, while others may offer a comprehensive.
          </p>

          <button className=" bg-[#41b349] text-white px-6 py-2 font-medium border border-[#41b349] transition duration-300 hover:bg-white hover:text-black">
            Get a Qoute
          </button>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end mb-5 ml-[10px] ">
          <Image
            src={SoftwareBannerImage}
            alt="Software Development Banner"
            width={600}
            height={520}
            className="
                w-full
                max-w-[180px]
                sm:max-w-[250px]
                md:max-w-[350px]
                object-contain
              "
          />
        </div>
      </div>
    </div>
  );
};

export default SoftwareDevBanner;
