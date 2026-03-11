import React from 'react'
import GraphicsBanner from '../../../../../Components/Images/Graphicbanner.png'
import CircleImage from '../../../../../Components/Images/colorcircle.png'
import Image from 'next/image'

const GraphicBanner = () => {
  return (
    <div>
      <div className="bg-[#262323b3] w-full font-sans">
  <div className="relative z-10 max-w-[1140px] mx-auto px-5 lg:pl-10 md:px-10 py-8 md:py-10 flex flex-col md:flex-row items-center md:items-start gap-10">
    
    {/* Text Section */}
    <div className="w-full md:w-1/2 text-white mb-0 text-center md:text-left">
      <h2 className="font-bold tracking-wide leading-tight text-[36px] md:text-[40px]">
        <span className="block">Design Services for </span>
        <span className="text-[#41b349] block">Ambitious Brands</span>
      </h2>

      <p className="mt-5 max-w-[480px] text-sm sm:text-base mb-4 xl:pb-15 mx-auto md:mx-0">
        Empowering ambitious brands with innovative design services, we craft unique visual identities that stand out. Let us help your brand make a lasting impression.
      </p>

      <button className="uppercase bg-[#41b349] text-white px-6 py-2 font-medium border border-[#41b349] transition duration-300 hover:bg-white hover:text-black">
        Get Started
      </button>
    </div>

    {/* Images Section */}
    <div className="w-full  md:max-w-[200] md:ml-30 md:-mb-5 relative hidden md:flex justify-center md:justify-end">
      
      {/* Color Circle as background */}
      <Image
        src={CircleImage}
        alt="Decorative Circle"
        className="absolute top-0 left-0 w-[500px]  object-contain z-0"
      />

      {/* Graphics Banner on top */}
      <Image
        src={GraphicsBanner}
        alt="Software Development Banner"
        className="relative w-full max-w-[180px] mt-5 md:h-full object-contain z-10"
      />
    </div>
    
  </div>
</div>
    </div>
  )
}

export default GraphicBanner
