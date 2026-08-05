"use client"
import React, { useCallback } from 'react'
import Particles from "react-tsparticles";
import { loadLinksPreset } from "tsparticles-preset-links";
import BannerImage from '../../../../Components/Images/homebanner.png'
import Image from 'next/image';
import Link from 'next/link';

const HomeBanner = () => {
  // Load the links preset for particles
  const particlesInit = useCallback(async (engine) => {
    await loadLinksPreset(engine);
  }, []);

  return (
    <div className="relative overflow-hidden ">
      {/* Green Particles Background */}
      <div className="absolute inset-0 h-[40vh] md:h-[100vh] w-full z-[-1] pointer-events-none">
        <Particles
          id="tsparticles"
          className="w-full h-full"
          init={particlesInit}
          options={{
            preset: "links",
            background: { color: "#fff" },
            fullScreen: { enable: false },
            particles: {
              color: { value: "#41B349" },
              links: {
                color: "#41B349",
                enable: true,
                opacity: 0.5,
                width: 1.5,
                distance: 160,
              },
              move: {
                enable: true,
                speed: 2.0,
                direction: "none",
                outModes: { default: "out" },
                random: false,
                straight: false,
                attract: { enable: false }
              },
              number: {
                value: 80,
                density: { enable: true, area: 600 }
              },
              opacity: {
                value: 0.5,
                random: false
              },
              shape: { type: "circle" },
              size: {
                value: 3,
                random: true
              }
            },
            interactivity: {
              events: {
                onHover: { enable: true, mode: "repulse" },
                onClick: { enable: false }
              },
              modes: {
                repulse: { distance: 2000, duration: 1.2 } // large distance and duration for strong effect
              }
            }
          }}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 top-6 items-center h-auto md:h-[100vh] px-3 sm:px-5 md:px-15 bg-transparent py-8 md:py-0">
        {/* Left Side Text */}
        <div className="space-y-3 sm:space-y-4 md:space-y-8">
          <h1 className="text-[24px] sm:text-[42px] md:text-[74px] font-[650] text-black leading-tight md:text-start">
          Custom Web <span className='hidden sm:inline md:bg-[#D9D9D9] md:rounded-[20px] md:px-2 '>Development</span> & SEO<br className='block md:hidden'/> Services to Grow <br className='hidden md:flex'/>Your Business
          </h1>
          <p className="text-[#262323] hidden md:block text-[13px] md:text-[22px] text-center max-w-[700px] leading-[20px]">
            Serving businesses worldwide with tailored digital solutions, with a <br />strong focus on delivering high-impact results for companies across <br className=''/>the UAE.
          </p>
          <p className='md:block text-[#6d6d6d] text-[13px] md:text-[18px] max-w-xl leading-[20px]'>  </p>
          <div className="hidden md:flex flex-col items-center h-[71px] w-[200px] md:w-[300px] sm:flex-row justify-between  mt-8 bg-[#262323] py-[10px] px-3.5 rounded-[40px]">
            <Link href="/claim-your-free-seo-audit">
              <button
                // onClick={openQuote}
                className=" text-white bg-[#41b349] px-6 h-[40px] rounded-full text-[14px] font-semibold transition hover:text-black hover:bg-white"
              >
                Claim Your Free SEO Audit
              </button></Link>
            {/* <hr className='hidden md:block w-[1px] mr-30 h-[40px] bg-white text-white'/>
            <button className="bg-[#41B349] text-white w-[125] h-[40px] rounded-full text-[15px] font-semibold transition hover:text-black hover:bg-white">
              Get A Quote
            </button> */}
          </div>

          <div className="flex md:hidden flex-row items-center  h-auto w-full sm:w-auto sm:flex-row justify-between  mt-8 bg-[#262323] py-2 px-2 sm:py-[10px] sm:px-3 rounded-[40px]">
            <button className=" text-white bg-[#41b349] w-auto px-3 sm:px-4 h-[30px] sm:h-[35px] rounded-full text-[9px] sm:text-[11px] font-semibold transition  hover:text-black hover:bg-white">
              Get POS
            </button>
            <hr className='hidden md:block w-[1px] h-[40px] bg-white text-white'/>
            <button className="bg-[#41B349] text-white w-auto px-3 sm:px-4 h-[30px] sm:h-[35px] rounded-full text-[9px] sm:text-[11px] font-semibold transition hover:text-black hover:bg-white">
              Get A Quote
            </button>
          </div>
        </div>

        {/* Right Side Image with Green Background */}
        <div className="flex justify-center items-center relative h-[250px] sm:h-[350px] md:min-h-[500px] md:mt-0 mt-8">
          <div className="absolute right-10 sm:right-20 top-0 h-[200px] w-[150px] sm:h-[350px] sm:w-[250px] md:h-[650px] md:w-[75%] bg-[#41B349]" style={{borderRadius: "0px 0px 50% 50%"}}></div>
          <Image
            src={BannerImage}
            alt="Illustration"
            className="relative z-10 w-[150px] h-[150px] sm:w-[280px] sm:h-[280px] md:w-[460px] md:h-[500px]"
          />
        </div>
      </div>
    </div>
  )
}

export default HomeBanner

