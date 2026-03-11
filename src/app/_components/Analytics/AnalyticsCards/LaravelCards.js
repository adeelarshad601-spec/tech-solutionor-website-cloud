import React from 'react'

const AngularCards = () => {
    const cards = [
        { title: "Real-Timing Data Tracking", desc: "Google Analytics offers real-time tracking of visitor activity, allowing businesses to monitor website performance instantly." },
        { title: "Audience Insights", desc: "Provides detailed demographic, geographic, and behavioral data about your audience to better understand their needs and preferences." },
        { title: "Conversion Tracking", desc: "Helps track key metrics such as conversions, goals, and e-commerce transactions to measure success and ROI." },
        { title: "Custom Reporting", desc: "Allows businesses to create customizable reports that highlight the metrics most relevant to their specific goals." },
    ]
    const cards2 = [
        {title: "Data-Driven Decisions", desc: "With Google Analytics, businesses can make informed decisions based on comprehensive data and insights, improving marketing strategies and user experiences."},
        {title: "Integration with Google Ads", desc: "Seamless integration with Google Ads allows businesses to measure campaign performance and improve ad targeting."},
        {title: "Free and Scalable", desc: "AngularJS excels at creating single-page applications, providing smooth user experiences with fast transitions and minimal page reloads."},
    ]
    return (
        <div className='font-nunito w-full h-auto  flex flex-col items-center justify-center gap-5 md:gap-5 '>
            <div className='w-full bg-[#181818] md:h-[305px] flex flex-col md:flex-row items-center justify-center gap-5 md:gap-2 py-5 md:py-0 md:justify-center px-5 md:px-20 mt-0' >
                {cards.map((card, idx) => (
                    <div key={idx} className={`card w-full md:w-[277.5px]  md:h-[225px] p-5 flex flex-col items-center justify-start  text-white bg-black`} style={{ boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.5)' }}>
                        <h1 className='font-sans text-[20px] font-[700] mb-5 text-center'>{card.title}</h1>
                        <p className='font-sans text-[16px] font-[400] leading-[28.125px] text-center'>{card.desc}</p>
                    </div>
                ))}
            </div>
            <div className="buttondiv">
                <button className='w-[141.5px] h-[39px] bg-[#41b349] text-[15px] font-[700] text-white'>Advantages</button>
            </div>
            <div className='w-full  flex flex-col md:flex-row items-stretch justify-center gap-5 md:gap-2 md:justify-center px-5 md:px-20' >
                {cards2.map((card, idx) => (
                    <div key={idx} className={`card w-full md:w-[374px] h md:h-[219px] p-5 flex flex-col items-center justify-start  `} style={{ boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.5)' }}>
                        <h1 className='text-[19px] font-[600] mb-5 text-center'>{card.title}</h1>
                        <p className='text-[15px] font-[400] leading-[28px] text-center'>{card.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default AngularCards
