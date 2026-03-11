import React from 'react'

const ECommerceServices = () => {
  const Services = [
    { title: 'Custom eCommerce Solutions', desc: 'We create tailored eCommerce platforms designed to meet your unique business needs, ensuring a customized solution that enhances user experience, streamlines operations, and drives growth.' },
    { title: 'Platform Selection and Integration', desc: 'Platform Selection and Integration involves choosing the right e-commerce platform (e.g., Shopify, WooCommerce, Magento) based on your needs and budget.' },
    { title: 'Payment Gateway Integration', desc: 'We provide secure and seamless payment processing solutions, integrating multiple gateways to ensure smooth transactions and protect customer data, enhancing trust and reliability.' },
    { title: 'Shopping Cart Development', desc: 'Shopping Cart Development involves creating user-friendly carts with easy product addition, secure payment options, and streamlined navigation to enhance the checkout process and reduce cart abandonment.' },
    { title: 'SEO and Marketing', desc: 'SEO and Marketing involves optimizing your e-commerce site for search engines and integrating marketing strategies to drive traffic, increase visibility, and boost sales.' },
    { title: 'Maintenance and Support', desc: 'Maintenance and Support ensures your e-commerce site runs smoothly through regular updates, security checks, and technical assistance, providing a seamless user experience and minimizing downtime.' },
  ];

  return (
    <div className="w-full mt-10 px-5">
      <h1 className="text-[25px] md:text-[35px] text-center font-bold">
        Our eCommerce <br /> Development Services
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1140px] mx-auto mt-10">
        {Services.map((service, idx) => {
  const columnIndex = idx % 3;
  const isOddColumn = columnIndex === 0 || columnIndex === 2;

  return (
    <div
      key={idx}
      className={`
        rounded-[20px] p-6 text-center transition
        ${isOddColumn
          ? 'bg-[#40B348] text-white'
          : 'border-2 border-[#40B348] bg-white'}
      `}
      style={{ boxShadow: '0px 0px 10px rgba(0,0,0,0.15)' }}
    >
      <h2 className={`text-[20px] font-semibold mb-4 ${isOddColumn ? 'text-white' : 'text-[#40B348]'}`}>
        {service.title}
      </h2>

      <p className={`text-[16px] leading-[27px] ${isOddColumn ? 'text-white/90' : 'text-[#6D6D6D]'}`}>
        {service.desc}
      </p>
    </div>
  );
})}

      </div>
    </div>
  );
};


export default ECommerceServices
