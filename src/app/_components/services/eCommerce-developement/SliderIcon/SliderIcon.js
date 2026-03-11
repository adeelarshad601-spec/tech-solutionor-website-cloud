"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

import WordpressIcon from "../../../../../Components/Images/wordpressIcon.png";
import Flutter from "../../../../../Components/Images/flutterIcon2.png";
import ReactIcon from "../../../../../Components/Images/reactIcon.png";
import Laravel from "../../../../../Components/Images/Laravalicon-1.png";
import JS from "../../../../../Components/Images/jsic.png";

const iconsList = [
  { img: Flutter, name: "Flutter" },
  { img: ReactIcon, name: "React" },
  { img: Laravel, name: "Laravel" },
  { img: WordpressIcon, name: "WordPress" },
  { img: JS, name: "JavaScript" },
];

const SliderIcon = () => {
  const [icons, setIcons] = useState(iconsList);
  const [activeIndex, setActiveIndex] = useState(0);
  const [fadeText, setFadeText] = useState(false);

  // Fade animation on page load
  useEffect(() => {
    setFadeText(true);
  }, []);

  // Function to move icons manually based on clicked dot
  const moveTo = (index) => {
    if (index === activeIndex) return; // Do nothing if same dot clicked
    const diff = (index - activeIndex + icons.length) % icons.length;

    setIcons((prev) => {
      const newArr = [...prev];
      for (let i = 0; i < diff; i++) {
        newArr.push(newArr.shift()); // Rotate icons array
      }
      return newArr;
    });

    setActiveIndex(index); // Update active dot
  };

  return (
    <div className="bg-[#bfbcbc] w-full -mb-19 mt-10 py-5 overflow-hidden">
      <div className="max-w-[1340px] mx-auto mt-5 px-5">

        {/* HEADING */}
        <p
          className={`text-[#41b349] text-[18px] transform transition-all duration-700 ${
            fadeText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          We are best
        </p>
        <h1
          className={`uppercase text-[25px] md:text-[40px] text-[#262323] font-bold mt-1 transform transition-all duration-700 delay-200 ${
            fadeText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          Technologies We Use
        </h1>

        {/* ICON SLIDER */}
        <div className="overflow-x-auto ml-5 mt-14">
          <div className="flex gap-10 md:gap-40 w-max">
            {icons.map((item, idx) => (
              <Image
                key={idx}
                src={item.img}
                alt={item.name}
                className="w-[60px] md:w-[80px] flex-shrink-0"
              />
            ))}
          </div>
        </div>

        {/* DOTS */}
        <div className="flex justify-center gap-3 mb-25 mt-5">
          {icons.map((_, idx) => (
            <button
              key={idx}
              onClick={() => moveTo(idx)}
              className={`w-1 h-1 rounded-full transition-all duration-300 ${
                activeIndex === idx ? "bg-[#181818] scale-150" : "bg-gray-400"
              }`}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default SliderIcon;
