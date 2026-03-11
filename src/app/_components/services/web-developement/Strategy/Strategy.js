import React from 'react'
import StrategyImage from '../../../../../Components/Images/webdevstra.png'
import Image from 'next/image'
import GreePart from '../../../../../Components/Images/stragreen.png'

const Strategy = () => {
  return (
    <div className="relative w-full bg-white -mt-10">
  <div
    className="
      max-w-[1585px]
      mx-auto
      px-6 md:px-15
      py-14 md:py-5
      flex flex-col md:flex-row
      items-start md:items-center
      gap-0
    "
  >
    <div className="w-full md:w-1/2 flex flex-col gap-5 md:gap-8">
      <h1 className="text-[20px] sm:text-[24px] md:text-[40px]  font-bold leading-tight">
        IS IT TIME FOR A NEW 
        WEB DEVELOPMENT STRATEGY
      </h1>

      <p className="text-[15px] leading-relaxed text-justify max-w-[752px]">
        In the past, your approach to web design and development might have been to address issues as they arose, stitching together solutions without a comprehensive strategy. However, a piecemeal approach can lead to unfocused websites that struggle to gain momentum or generate significant results. Without a cohesive strategy, your web presence can become disjointed, failing to effectively communicate your brand’s message or meets the needs of your audience.
      </p>
    </div>
    <div className="hidden md:flex w-full md:w-1/2 justify-center md:justify-end relative -right-30">
      <Image
        src={StrategyImage}
        alt="Strategy"
        width={400}
        height={400}
        className="w-full max-w-[350px] object-contain"
      />
    </div>

  </div>
  <div className="absolute left-0 -bottom-30">
    <Image
      src={GreePart}
      alt="Green Shape"
      width={200}
      height={150}
      className="w-[100px] md:w-[160px]"
    />
  </div>

</div>

  )
}

export default Strategy
