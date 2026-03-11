import React from "react";
import GreenDot from "../../../../../Components/Images/greenpoint.png";
import Point from "../../../../../Components/Images/points.png";
import Image from "next/image";

const OurProces = () => {
  return (
    <div>
      <div className="w-full bg-white py-12 md:py-20 relative">
        {/* ================= TOP 3 DIVS ================= */}
        <div className="hidden max-w-5xl mx-auto md:grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-16 ">
          {/* LEFT COLUMN */}
          <div className="flex flex-col justify-center items-start ml-15 text-left">
            <h1 className="text-green-600 text-[20px] font-bold mb-2">
              IOS DEVELOPMENT
            </h1>
            <p className="text-sm text-gray-500">Swift, Objective-C, Xcode</p>
          </div>

          {/* CENTER COLUMN */}
          <div className="flex flex-col justify-center items-center">
            <Image
              src={Point} // <-- yahan apni image ka path lagao
              alt="Center Illustration"
              width={1000}
              height={1000}
              className="w-[250px] h-[250px]" // size adjust kar sakte ho
            />
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col justify-center items-start mb-5 text-left">
            <h3 className="text-green-600 text-[20px] font-bold mb-2">
              ANDROID DEVELOPMENT
            </h3>
            <p className="text-sm text-gray-500">
              Java, Kotlin, Android Studio
            </p>

            <div className="mt-30">
              <h3 className="text-green-600 text-[20px] font-bold">CROSS-PLATFORM</h3>
              <p className="text-sm text-gray-500 mt-1">
                React Native, Flutter, Xamarin
              </p>
            </div>
          </div>
        </div>

        {/* ================= CENTER HEADING ================= */}
        <h2 className="text-center text-2xl md:text-3xl font-bold mb-14">
          OUR PROCESS
        </h2>

        {/* ================= CARDS ================= */}
        <div className="w-full h-auto max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 px-4 relative">
          {/* ================= DECORATIVE BACKGROUND IMAGE ================= */}
          <div
            className="hidden md:block absolute -top-50 left-0 w-50 h-full z-0"
            style={{
              backgroundImage: `url(${GreenDot.src})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "contain",
              backgroundPosition: "left top",
            }}
          ></div>

          {/* ================= CARD 1 ================= */}
          <div className="max-w-[500px] bg-white shadow-xl/20 z-10 p-6">
            <h4 className="font-semibold text-lg">Consultation</h4>
            <hr className="my-3" />
            <ul className="list-disc pl-5 text-sm md:text-base text-gray-600 space-y-2">
              <li>Understand business goals</li>
              <li>Identify target audience</li>
            </ul>
          </div>

          {/* ================= CARD 2 ================= */}
          <div className="bg-white shadow-xl/20 z-10 p-6">
            <h4 className="font-semibold text-lg">Planning</h4>
            <hr className="my-3" />
            <ul className="list-disc pl-5 text-sm md:text-base text-gray-600 space-y-2">
              <li>Create project roadmap</li>
              <li>Define scope & timeline</li>
            </ul>
          </div>

          {/* CARD 3 */}
          <div className="bg-white shadow-xl/20 z-10 p-6">
            <h4 className="font-semibold text-lg">Design</h4>
            <hr className="my-3" />
            <ul className="list-disc pl-5 text-sm md:text-base text-gray-600 space-y-2">
              <li>Wireframes & UI design</li>
              <li>User-friendly layouts</li>
            </ul>
          </div>

          {/* CARD 4 */}
          <div className="bg-white shadow-xl/20 z-10 p-6">
            <h4 className="font-semibold text-lg">Development</h4>
            <hr className="my-3" />
            <ul className="list-disc pl-5 text-sm md:text-base text-gray-600 space-y-2">
              <li>Latest technologies</li>
              <li>Clean & scalable code</li>
            </ul>
          </div>

          {/* CARD 5 */}
          <div className="bg-white shadow-xl/20 z-10 p-6">
            <h4 className="font-semibold text-lg">Testing</h4>
            <hr className="my-3" />
            <ul className="list-disc pl-5 text-sm md:text-base text-gray-600 space-y-2">
              <li>Conduct thorough testing to ensure app quality.</li>
              <li>Fix any issues and optimize performance.</li>
            </ul>
          </div>

          {/* CARD 6 */}
          <div className="bg-white shadow-xl/20 z-10 p-6">
            <h4 className="font-semibold text-lg">Support</h4>
            <hr className="my-3" />
            <ul className="list-disc pl-5 text-sm md:text-base text-gray-600 space-y-2">
              <li>Provide ongoing maintenance and updates.</li>
              <li>Offer technical support and troubleshooting.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurProces;
