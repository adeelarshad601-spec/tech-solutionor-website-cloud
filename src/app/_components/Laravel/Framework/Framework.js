import React from 'react'
import LaravelIcon from '../../../../Components/Images/laravalicon.png'
import Image from 'next/image'

const JsFramework = () => {
    return (
        <div className='flex flex-col md:flex-row items-center justify-center md:h-[262px] mt-10'>
            <div className="left-image basis-[40%] flex items-center justify-center ">
                <Image src={LaravelIcon} alt="Laravel Icon" width={1000} height={1000} className='w-[200px] h-[200px] md:w-[262px] md:h-[262px]'/>
            </div>
            <div className="text-area basis-[60%] flex flex-col justify-between h-full py-5 px-5 gap-6 md:gap-0 md:px-0 md:pr-30">
                <h1 className='text-[20px] font-[700] leading-[24px]'>The Backbone of Modern Web Development</h1>
                <p className='text-[15px] leading-[28px] md:mt-5 text-justify'>JavaScript is a versatile and powerful programming language that drives the dynamic behavior of web pages. As the backbone of modern web development, JavaScript enables interactive features, responsive designs, and seamless user experiences across all devices.</p>
                <button className='text-[15px] font-[700] bg-[#41b349] w-[150px] h-[39px] text-white' style={{boxShadow: "0px 0px 10px 0px rgba(0, 0, 0, 0.5)"}}>Key Features</button>
            </div>

        </div>
    )
}

export default JsFramework
