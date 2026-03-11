import React from 'react'

const B2B = () => {

  const Services = [
    {
      title: 'Custom E-commerce Solutions',
      desc: 'We create tailored e-commerce platforms that address the unique needs of your business, including advanced product catalogs, personalized pricing, and custom workflows.'
    },
    {
      title: 'Wholesale and Bulk Order Management',
      desc: 'Our solutions streamline the management of large-volume purchases with features like tiered pricing, bulk ordering, and automated order processing.'
    },
    {
      title: 'Business to Business Marketplaces',
      desc: 'Our solutions streamline the management of large-volume purchases with features like tiered pricing, bulk ordering, and automated order processing.'
    },
    {
      title: 'Enterprise Resource Planning Integration',
      desc: 'Integrating your e-commerce platform with ERP systems for efficient management of inventory, orders, and customer data.'
    },
    {
      title: 'Advanced Analytics and Reporting',
      desc: 'Providing comprehensive analytics and reporting tools to help you make informed business decisions and optimize your operations.'
    },
    {
      title: 'Secure Payment Gateways',
      desc: 'Implementing secure and reliable payment solutions that support various payment methods and currencies for international transactions.'
    },
  ];

  return (
    <section className="w-full py-12">
      
      {/* HEADING */}
      <h1 className="text-center text-[24px] md:text-[35px] text-[#262323] font-[700] tracking-wide">
        B2B E-commerce Services
      </h1>

      {/* CARDS SECTION */}
      <div className="bg-[#181818] mt-10 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3  gap-2 max-w-[1140px] mx-auto px-5">

          {Services.map((item, idx) => (
            <div
              key={idx}
              className="bg-black p-5 text-center "
              style={{ boxShadow: '0 0 10px rgba(0,0,0,0.4)' }}
            >
              <h2 className="text-[18px] font-semibold mb-3 text-white">
                {item.title}
              </h2>

              <p className="text-[#CFCFCF] text-[16px] leading-[26px]">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default B2B;

