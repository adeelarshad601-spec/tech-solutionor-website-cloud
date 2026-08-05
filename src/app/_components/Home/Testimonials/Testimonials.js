'use client'

import React, { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import { LiaStarSolid } from 'react-icons/lia'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import Logo from '../../../../Components/Images/Logo.png'
import Image from 'next/image'

const Testimonials = () => {
  const swiperRef = useRef(null)

  const reviews = [
    {
      name: 'DreamCatcherTV',
      initial: 'D',
      color: 'bg-[#f47413]',
      time: '10 days ago',
      review: 'We hired TechSolutionor to develop our eCommerce platform, and the outcome exceeded expectations. The website is fast, easy to manage, and optimized for conversions. We appreciate their professional approach.'
    },
    {
      name: 'Bellanoir',
      initial: 'B',
      color: 'bg-[#912d91]',
      time: '10 days ago',
      review: 'Very professional team. Our social media engagement improved noticeably after working with them.'
    },
    {
      name: 'Endless Data',
      initial: 'E',
      color: 'bg-[#2b6daa]',
      time: 'a year ago',
      review: 'good experience'
    },
    {
      name: 'Salam Bin Sultan',
      initial: 'S',
      color: 'bg-[#43b949]',
      time: '2 months ago',
      review: '"Our partnership with Techsolutionor has exceeded our expectations. Their innovative solutions and reliable support have been crucial in driving our branchs technology initiatives forward.gkjloirejgkfdmgjfgkdjeoirfewoajfdefjeif  igfjreifjgkfg ekrjioqerjfdnfkjkjfoewifj"'
    },
  ]

  return (
    <div className="py-0 bg-white">
      <div className="container mx-auto px-3 sm:px-5 md:px-20">
        <h1 className="text-center text-[24px] sm:text-[32px] md:text-[48px] font-bold mb-8 sm:mb-12 md:mb-16">
          Customer <span className="text-[#43b949]">Reviews</span>
        </h1>

        <div className="w-full max-w-[950px] flex flex-col md:flex-row gap-8 sm:gap-12 md:gap-15 items-center justify md:ml-30 ">
          {/* Sidebar */}
          <div className="w-full md:w-[300px] flex flex-col items-center md:items-start space-y-4 pt-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-gray-200 p-2 flex items-center justify-center">
                <Image src={Logo} alt="TechSolutionor" width={32} height={32} />
              </div>
              <div>
                <h3 className="text-[18px] font-bold text-black">Tech Solutionor</h3>
                <div className="flex items-center gap-2">
                  <span className="text-[16px] font-bold text-[#fbd033]">5.0</span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <LiaStarSolid key={i} className="text-[#fbd033] text-[18px]" />
                    ))}
                  </div>
                </div>
                <p className="text-[12px] text-gray-500">powered by <span className="font-bold">Google</span></p>
              </div>
            </div>

            <button className="flex items-center gap-2 bg-[#4285f4] text-white ml-13 px-3 py-2 rounded-full text-[14px] font-semibold hover:bg-blue-600 transition shadow-sm mt-4">
              review us on <FcGoogle />
            </button>
          </div>

          {/* Slider */}
          <div className="flex flex-wrap max-w-[750px] w-full relative group">
            {/* Custom Navigation */}
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="absolute left-[-20px] top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-gray-100 shadow-md flex items-center justify-center text-gray-400 hover:text-[#43b949] transition"
            >
              <FaChevronLeft size={16} />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="absolute -right-[20px] top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-gray-100 shadow-md flex items-center justify-center text-gray-400 hover:text-[#43b949] transition"
            >
              <FaChevronRight size={16} />
            </button>

            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              spaceBetween={20}
              slidesPerView={1}
              breakpoints={{
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
              }}
              pagination={{ clickable: true, el: '.custom-pagination' }}
              autoplay={{ delay: 5000 }}
              loop={true}
              className="pb-16"
            >
              {reviews.map((item, i) => (
                <SwiperSlide key={i}>
                  <div className="bg-white border border-gray-100 rounded-xl p-6 h-[320px] shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center text-white font-bold text-[18px]`}>
                          {item.initial}
                        </div>
                        <div>
                          <h4 className="text-[16px] font-bold text-black leading-tight">{item.name}</h4>
                          <p className="text-[12px] text-gray-400">{item.time}</p>
                        </div>
                      </div>
                      <FcGoogle className="text-gray-300" />
                    </div>

                    <div className="flex mb-3">
                      {[...Array(5)].map((_, idx) => (
                        <LiaStarSolid key={idx} className="text-[#fbd033] text-[18px]" />
                      ))}
                    </div>

                    <p className="text-gray-600 text-[14px] leading-[22px] overflow-hidden">
                      {item.review}
                    </p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Pagination Dots */}
            <div className="custom-pagination flex justify-center items-center md:ml-[270px] gap-2 mt-[10px]"></div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-pagination .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: gray;
          opacity: 1;
        }
        .custom-pagination .swiper-pagination-bullet-active {
          background: #f47413;
        }
      `}</style>
    </div>
  )
}

export default Testimonials
