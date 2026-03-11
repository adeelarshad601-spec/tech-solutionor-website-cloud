import React from 'react'
import LaravelIcon from '../../../../Components/Images/angularicon.png'
import Image from 'next/image'
import GoogleAds from '@/src/app/technologies/google-ads/page'
import AnalyticsPage from '@/src/app/technologies/analytics/page'
import analyticsicon from "@/src/Components/Images/analytics-icon.webp"

const AngularFramework = () => {
    return (
        
    <div className="w-full h-auto flex flex-col md:flex-row items-center justify-center max-w-[1140px] md:h-[281.594px] mt-11 mx-auto pb-5">
        <div className="left-image basis-[40%] flex items-center justify-center w-[436px] h-[261px] mb-2 pb-5">
            <Image src={analyticsicon} alt="Analytics Icon" width={800} height={800} className="w-[130px] h-[130px] md:w-[300px] md:h-[240px] ml-20 mt-2 object-contain"/></div>
        <div className="font-sans font-normal  w-full md:w-[684px] md:h-[281.594px] ml-0 md:ml-16 basis-[60%] flex flex-col justify-between p-[10px] gap-2 md:gap-0 text-[#262323] tracking-[0.5px] box-border">
            <h1 className="text-[20px] font-[700] leading-[30px]">Understanding Your Audience</h1>
            <p className="text-[16px] leading-[30px] md:mt-2 tracking-[0.5px] text-justify md:w-[644px] md:h-[112.5px]">Google Analytics empowers businesses to make data-driven decisions by offering in-depth insights into user behavior and website performance. By understanding your audience, you can enhance user experience, boost engagement, and drive business growth.</p>
            <button className=" text-[15px] font-[700] bg-[#41b349] w-[150px] h-[39px] text-white" style={{ boxShadow: "0px 0px 10px 0px rgba(0, 0, 0, 0.5)"}}>Key Features</button>
        </div>
    </div>     
)
}
export default AngularFramework
