"use client"
import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import { useQuote } from '../../../../app/_context/QuoteContext'

const Newsletter = () => {
  const { openQuote } = useQuote();
  return (
   <div className="w-full flex justify-center py-10">
  {/* PARENT */}
  <div
    className="w-full md:w-[950px] h-[100px] md:h-[180px] flex rounded-[30px] overflow-hidden"
    style={{
      boxShadow: "0px 9px 21px 0px rgba(58,155,65,0.68)",
    }}
  >
    {/* LEFT GREEN DIV (≈75%) */}
    <div className="flex-[3] bg-[#43b949] flex items-center px-6 md:mx-auto lg:pl-24">
      <h2 className="text-white text-center text-[15px] md:text-[33px] font-[700] leading-tight">
        <span className='text-[#232323]'>Ready to scale your digital presence?</span>

        <br className="" />
        <span className='text-center tracking-tight'>
          Hire the TechSolutionor team to <br />handle your project.
        </span>
        
      </h2>
    </div>

    {/* RIGHT BUTTON DIV (≈25%) */}
    <div 
    onClick={openQuote}
    className="flex-[1] bg-[#232323] flex items-center justify-center cursor-pointer">
  <button 
  
  className="text-white text-[12px] md:text-[20px] font-semibold flex items-center gap-3 group cursor-pointer">
    Hire Us
    <span className='bg-white rounded-full w-5 text-[14px] text-center flex items-center justify-center h-5 cursor-pointer'><FaArrowRight className="text-black" /></span>
  </button>
  
</div>
  </div>
</div>


  )
}

export default Newsletter
