import React from "react";
import LaravelIcon from "../../../../Components/Images/laravalicon.png";
import Image from "next/image";
import AngularIcon from "../../../../Components/Images/angularicon.png";

const Framework = () => {
  return (
    <div className="flex flex-col max-w-[min(100%,1140px)] mx-auto h-auto min-h-auto md:flex-row items-center justify-center md:h-auto md:min-h-auto md:mt-10 mt-5 gap-4 md:gap-2">
      <div className="left-image basis-full md:basis-[40%] flex items-center justify-center ">
        <Image src={AngularIcon} alt="Angular Icon" width={1000} height={1000} className="w-[200px] sm:w-[200]   h-auto md:w-[230px] lg:w-[262px] pb-10"/>
      </div>
      <div className="text-area basis-full md:basis-[60%] flex flex-col py-5 px-5 gap-5 md:gap-8 text-[#262323] md:px-10 md:pr-10 tracking-wider scale-100">
        <h1 className="text-[20px] font-[700] leading-[30px] "> Building Dynamic, Robust Web Applications </h1>
        <p className="text-[16px] leading-[30px] max-w-[664px] text-justify text-[#6D6D6D]">
         AngularJS is a powerful JavaScript framework that simplifies the development of dynamic, client-side web applications. It helps developers build feature-rich, single-page applications with a modular structure and maintainable code. AngularJS provides a seamless experience for users by delivering fast, responsive, and highly interactive web applications.
        </p>
        <button className="text-[15px] font-[700] bg-[#41b349] w-[150px] h-[39px] text-white" style={{ boxShadow: "0px 0px 10px 0px rgba(0, 0, 0, 0.5)" }} > Key Features </button>
      </div>
    </div>
  );
};

export default Framework;
