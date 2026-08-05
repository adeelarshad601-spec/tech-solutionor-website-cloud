"use client"
import React, { useRef, useEffect, useState } from 'react'
import Comma from '../../../../Components/Images/comma.png'
import Eclipse from '../../../../Components/Images/eclipse.png'
import GoodServicess from '../../../../Components/Images/goodservices.png'
import Image from 'next/image'
import { CiUser } from "react-icons/ci";
import Value from '../../../../Components/Images/value.png'
import Mission from '../../../../Components/Images/mission.png'
import Goal from '../../../../Components/Images/goal.png'


const GoodServices = () => {
    const [inView, setInView] = useState(false);
    const barRef = useRef(null);

    const goodservices = [
        {Image: Value,title: 'Our Values', list:['Awareness','Automation','Growth','Success','Achievement','Ease of Access']},
        {Image: Mission,title: 'Mission', list:['Trust','Responsible','Professionalism','Satisfaction','24/7 Support','Customization']},
        {Image: Goal,title: 'Goals', list:['Cooperation','Quick Services','Fast in serve','Honesty','Efficiency','Truthfulness']},
    ]

    useEffect(() => {
        const handleScroll = () => {
            if (!barRef.current) return;
            const rect = barRef.current.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                setInView(true);
            }
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className='mt-8 sm:mt-12 md:mt-15'>
            <div className="goodservices-top px-3 sm:px-5 md:pl-6 flex flex-col md:flex-row items-center md:items-start justify-between scale-100 md:scale-105">
                <div className="comma md:mt-10 hidden sm:block">
                    <Image src={Comma} alt="img" width={800} height={800} className='w-[80px] h-[60px] sm:w-[100px] sm:h-[80px] md:w-[120px] md:h-[102px] md:ml-10' />
                </div>
                <div className="info w-full md:w-[1150px] ">
                    <h1 className='text-center text-[24px] sm:text-[32px] md:text-[45px] tracking-wide font-[600] font-bold text-[#43b44a] leading-[32px] sm:leading-[42px] md:leading-[55px] '>You Can Rely on Us for <br />
                        <span className='text-black  md:mt-3'>High-Quality Digital & IT Services</span>
                    </h1>
                    <p className='text-justify text-black text-[12px] sm:text-[16px] md:text-[18px] font-[500] leading-[20px] sm:leading-[24px] md:leading-[28px] mt-3 sm:mt-5 '>TECHSOLUTIONOR was founded to address the growing demand for <span className='font-bold '>expert IT advisory, web development, and digital solutions</span> for businesses worldwide. Our mission is to help companies improve efficiency, maximize productivity, and achieve sustainable growth through <span className="font-bold">cutting-edge technology and data-driven strategies.</span></p>
                    <p className='text-justify text-black text-[12px] sm:text-[15px] md:text-[17px] font-[500] leading-[20px] sm:leading-[22px] md:leading-[25px] mt-3 sm:mt-5'>We believe in long-term partnerships, not one-time projects. By understanding your business challenges, goals, and market, especially within the <span className='font-bold'>UAE and global landscape,</span> we deliver customized solutions that drive real results. Partner with TECHSOLUTIONOR to innovate, scale, and stay ahead in a competitive digital world.</p>
                </div>
                <div className="eclipse md:block hidden mr-5">
                    <Image src={Eclipse} alt="img" width={800} height={800} className='w-[40px] h-[40px] md:w-[118px] md:h-[298px] ' />
                </div>
            </div>
            <div className="goodservices-med flex flex-col md:flex-row items-start md:items-center px-5 md:px-10 justify-between md:-mt-10 gap-8 mx-15">
                <div className="goodservices-med-left w-full md:w-[50%]">
                    <h1 className="text-[28px] font-bold mb-3">Service Experience</h1>
                    <div className="w-full max-w-[700px]">
                        <div className="relative w-full h-[21px] bg-gray-200 rounded overflow-hidden">
                            <div
                                ref={barRef}
                                className="absolute left-0 top-0 h-full bg-[#43b44a] rounded transition-all duration-1000 flex items-center justify-end"
                                style={{
                                    width: inView ? "90%" : "0%",
                                }}
                            >
                                <span className="text-white font-bold pr-4 text-[16px]">{inView && "90%"}</span>
                            </div>
                        </div>
                    </div>
                    <div className="get-in-touch md:mx-4 flex flex-col sm:flex-row items-start sm:items-center justify-between mt-5 md:mt-10 gap-4">
                        <div className="left">
                            <h1 className="text-[35px]  font-[700] mb-0">Get In Touch</h1>
                            <p className="text-[15px] text-black font-normal">90% Client Satisfaction</p>
                        </div>
                        <button className="flex items-center gap-2 bg-[#232323] hover:bg-[#333] text-white font-semibold mr-14 px-6 py-3 rounded transition-all duration-200 -mt-4  text-[14px]">
                            <CiUser size={18} />
                            Get a Quote
                        </button>
                    </div>
                </div>
                <div className="goodservices-med-right w-full md:w-auto md:flex justify-center  hidden">
                    <Image src={GoodServicess} alt="img" width={800} height={400} className='w-[220px] h-[220px] md:w-[450px] md:h-[450px] -mt-0' />
                </div>
            </div>
            <div className="good-services-bottom  mx-20">
                <div className="cards flex items-start justify-around gap-5 md:gap-38  mt-0 mb-10 px-5 md:px-10">
                    {goodservices.map((item, i)=>(
                        <div
                            key={i}
                            className={`card  flex md:pr-2 flex-col items-start gap-0 w-[200px] md:w-[350px] h-[300px] pt-5 pb-5 md:m-0
                                ${i < 2 ? "md:border-r-1 md:border-[#d9d9d9]" : ""}
                                `}
                        >
                            <Image src={item.Image} alt="img" width={800} height={800} className='w-[35px] h-[35px] md:w-[35px] md:h-[35px] '/>
                            <h1 className='text-[16px] md:text-[25px] font-[700] text-center mt-5 w-full bg-[#d9d9d9] text-black'>{item.title}</h1>
                            <ul className='list-disc text-[14px] md:text-[20px] leading-[25px] font-light text-left mt-3 px-3 md:px-5'>
                                {item.list.map((listItem, index) => (
                                    <li key={index} className='mb-1 text-black font-semibold text-[12px] md:text-[18px]'>{listItem}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default GoodServices
// export default GoodServices
