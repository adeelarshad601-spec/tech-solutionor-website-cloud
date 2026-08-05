import React from 'react'
import Link from 'next/link'
// logo
import Swift from '../../../../Components/Images/swift2.png'
import Reactjs from '../../../../Components/Images/react2.png'
import JavaScript from '../../../../Components/Images/JavaScript.png'
import PHP from '../../../../Components/Images/php-1-1.png'
import Laravel from '../../../../Components/Images/Laravel.png'
import Python from '../../../../Components/Images/py2.png'
import Techbg from '../../../../Components/Images/techbg.png'

// background images 
import RectBg1 from '../../../../Components/Images/reactangle1.png'
import RectBg2 from '../../../../Components/Images/reactangle2.png'
import RectBg3 from '../../../../Components/Images/JavaScript-bg.png'
import RectBg4 from '../../../../Components/Images/php-bg.png'
import RectBg5 from '../../../../Components/Images/Laravel-bg.png'
import RectBg6 from '../../../../Components/Images/reactangle6.png'
import Techcard from '../../../../Components/Images/techcards.png'
import { FaArrowRightLong } from "react-icons/fa6";
import Image from 'next/image'

const Technology = () => {
    const techs = [
        { RectBg: RectBg5, bg: Techbg, Image: Laravel, title: 'Laravel', desc: 'Laravel is a powerful PHP framework for building secure and scalable web applications. Our Laravel development services create custom backend systems, enterprise platforms, and high-performance web solutions with clean architecture.' },
        { RectBg: RectBg3, bg: Techbg, Image: JavaScript, title: 'JavaScript', desc: 'JavaScript powers dynamic and interactive web experiences. Our JavaScript development services build responsive websites, scalable web applications, and custom frontend solutions optimized for performance and user engagement.' },
        { RectBg: RectBg2, bg: Techbg, Image: Reactjs, title: 'React', desc: 'React is a leading JavaScript library for building fast, interactive user interfaces. Our React development services deliver scalable single-page applications (SPAs), custom web apps, and enterprise frontend solutions optimized for performance and maintainability.' },
        { RectBg: RectBg6, bg: Techbg, Image: Python, title: 'Python', desc: 'Python is a versatile programming language ideal for web development and advanced technologies. Our Python development services deliver scalable backend systems, AI solutions, automation tools, and high-performance web applications.' },
        { RectBg: RectBg1, bg: Techbg, Image: Swift, title: 'Swift', desc: 'Swift is a powerful programming language for building high-performance Apple applications. Our Swift development services help businesses create secure, scalable apps for iOS, macOS, watchOS, and tvOS with seamless user experience and optimized performance.' },
        { RectBg: RectBg4, bg: Techbg, Image: PHP, title: 'PHP', desc: 'PHP is a reliable server-side scripting language for dynamic web applications. Our PHP development services deliver secure, scalable, and custom backend solutions tailored to business requirements.' },
        

    ]
    return (
        <div>
            <div className="tech-top ">
                <div className="textpart bg-[#262323] w-full h-auto py-6 sm:py-8 md:h-[107px] md:py-0 flex items-center justify-center">
                    <h1 className='text-white text-[28px] sm:text-[40px] md:text-[48px] font-[700] text-center'>Technology</h1>
                </div>
                <div className="subtext flex items-center justify-center w-full mt-4 sm:mt-5 md:mt-0 md:py-10 px-3 sm:px-4 md:px-0">
                    <p className='text-justify w-full sm:w-auto md:w-[892px] text-[13px] sm:text-[14px] md:text-[15px] leading-[18px] sm:leading-[20px]'>We leverage modern web and software development technologies to create high-performance digital solutions tailored to your business goals. Our technology-first approach ensures that every project is not only scalable, supporting long-term growth, but also secure, protecting critical data and systems. By optimizing for speed, performance, and user experience, we deliver seamless solutions that engage users and drive results. From dynamic front-end interfaces to robust back-end systems, we follow industry best practices and use proven frameworks to deliver future-ready web and application solutions trusted by businesses globally and across the UAE.</p>
                </div>
            </div>
            <div className="tect-bottom flex flex-col items-center justify-center ">
                <div className="cards z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-3 sm:gap-x-5 gap-y-5 sm:gap-y-8 md:gap-y-10 justify-center place-items-center max-w-[1100px] mx-auto px-3 sm:px-5 py-5 sm:py-10">
                    {techs.map((item, i) => (
                        <div className="card w-full sm:w-[280px] md:w-[330px] min-h-[300px] sm:min-h-[320px] md:min-h-[330px] relative rounded-[29px] 
                        transition-all duration-300 ease-in hover:scale-105 hover:shadow-2xl cursor-pointer shadow-lg hover:shadow-3xl
                        " style={{boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.5)'}} key={i}>
                            <div className="images-top">
                                <Image src={item.RectBg} alt='Cardbg' width={1000} height={1000} />
                                <Image src={Techcard} alt='Cardbg' className='w-[330px] absolute border h-[130px] top-5 -left-2 z-10' width={1000} height={100} />
                            </div>
                            <div className="bottom-data flex flex-col items-center text-center px-3 sm:px-4 md:px-5 pb-3 sm:pb-4 md:pb-5">
                                <Image src={item.Image} alt='Cardbg' width={117} height={117} className='-mt-16 sm:-mt-20 md:-mt-20 -mb-3 md:-mb-5 w-[90px] h-[90px] sm:w-[100px] sm:h-[100px] md:w-[117px] md:h-[117px] z-20' />
                                <h1 className='text-[18px] sm:text-[22px] md:text-[25px] font-[600] mt-2 md:mt-3'>{item.title}</h1>
                                <p className='text-[12px] sm:text-[13px] md:text-[14px] leading-[18px] sm:leading-[20px] md:leading-[22.5px]'>{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <Link
                 href='/technologies'>
                <div className="explore-more ">
                    <button className=' gap-2 bg-black text-white h-[40px] w-[160px] flex items-center justify-center text-[15px] font-[500] hover:bg-[#41b349] transition duration-300 ease-in-out cursor-pointer'>Explore More <FaArrowRightLong className='mt-1'/></button>
                </div>
                </Link>
            </div>
        </div>
    )
}

export default Technology
