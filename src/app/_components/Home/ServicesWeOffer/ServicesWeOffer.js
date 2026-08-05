import Image from 'next/image'
import React from 'react'
import Link from 'next/link'
import Seo from '../../../../Components/Images/seoservice.png'
import Social from '../../../../Components/Images/socialservice.png'
import Content from '../../../../Components/Images/contentservice.png'
import App from '../../../../Components/Images/appservice.png'
import Graphics from '../../../../Components/Images/graphicsservice.png'
import Web from '../../../../Components/Images/webservice.png'
import ServiceBg from '../../../../Components/Images/servicesbg.png'

import { FaArrowRightLong } from "react-icons/fa6";

const ServicesWeOffer = () => {
    const services = [
        {Image: Seo, title: "Search Engine Optimization", link: "/services/seo"},
        {Image: Social, title: "Social Media Marketing", link: "/services/social-media"},
        {Image: Content, title: "Content Writing & Marketing", link: "/services/content-writing"},
        {Image: App, title: "App Development", link: "/services/app-development"},
        {Image: Graphics, title: "Graphics Designing", link: "/services/graphics-designing"},
        {Image: Web, title: "Web Development", link: "/services/web-development"}
    ]
    
    return (
        <div>
            <div className="uppertext px-3 sm:px-5 md:px-0 w-full md:w-[798px] flex flex-col items-center justify-center  mx-auto my-5 sm:my-10 gap-3 sm:gap-5">
                <h1 className='text-[#262323] font-montserrat text-[28px] sm:text-[38px] md:text-[45px] font-bold flex items-center flex-col w-full justify-center gap-2 sm:gap-0'>
                    Services <br />
                    <span className='text-[24px] sm:text-[32px] md:text-[45px] font-bold bg-[#41B349] border border-[#41B349] rounded-[1px] shadow-[0px_5px_10px_0px_rgba(65,179,73,0.55)] text-white w-auto sm:w-[260px] px-4 sm:px-0 h-auto sm:h-[70px] flex items-center justify-center'>
                        We Offer
                    </span>
                </h1>
                <p className='text-justify text-[12px] sm:text-[14px] md:text-[15px] font-[500] text-[#262323] leading-[20px] sm:leading-[24px] md:leading-[28px]'>
                    We deliver <span className='font-bold'>innovative digital and IT solutions</span> tailored to your business needs, helping you improve efficiency, scale operations, and accelerate growth. Our services combine<span className='font-bold'> advanced technologies, strategic execution, and dedicated customer support </span>to ensure measurable results for businesses worldwide, with a strong focus on the UAE market.
                </p>
            </div>

            <div className="lowercards relative">
                <div className="bg-image absolute -z-10">
                    <Image alt='Service' src={ServiceBg} width={650} height={600}/>
                </div>

                <div className="cards z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-3 sm:gap-x-5 gap-y-5 sm:gap-y-8 md:gap-y-10 justify-center place-items-center max-w-[1100px] mx-auto px-3 sm:px-5 md:px-0 ">
                    {services.map((item, i)=>(
                        <Link key={i} href={item.link}>
                            <div className='service-cards rounded-[20px] flex flex-col w-full sm:w-[280px] md:w-[320px] h-[280px] sm:h-[300px] md:h-[320px] items-center justify-center bg-white gap-3 sm:gap-4 md:gap-5 
                            transition-all  duration-300 ease-in hover:scale-105 hover:shadow-2xl cursor-pointer shadow-lg hover:shadow-3xl'>   
                                <Image alt='service-image' src={item.Image} width={62} height={62} className='w-[48px] h-[48px] sm:w-[55px] sm:h-[55px] md:w-[62px] md:h-[62px]'/>
                                <h1 className='text-[#41b349] text-[18px] sm:text-[22px] md:text-[25px] font-[700] text-center leading-[22px] sm:leading-[26px] md:leading-[30px] px-2'>
                                    {item.title}
                                </h1>
                            </div>
                        </Link>
                    ))}
                </div>
                <Link
                 href='/services'>
                <div className="explore-more mt-10 flex justify-center ">
                    <button className=' gap-2 bg-black text-white h-[40px] w-[160px] flex items-center justify-center text-[15px] font-[500] hover:bg-[#41b349] transition duration-300 ease-in-out cursor-pointer'>Explore More <FaArrowRightLong className='mt-1'/></button>
                </div>
                </Link>
            </div>
        </div>
    )
}

export default ServicesWeOffer