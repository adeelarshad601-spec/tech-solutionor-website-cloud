import React from 'react';
import ServicesPageHero from '../_components/ServicesPage/ServicesPageHero';
import OurServicesGrid from '../_components/ServicesPage/OurServicesGrid';
import ProcessSteps from '../_components/ServicesPage/ProcessSteps';
import ServicesFAQ from '../_components/ServicesPage/ServicesFAQ';
import Newsletter from '../_components/Home/Newsletter/Newsletter';

export const metadata = {
    title: "Our Services - Tech Solutionor",
    description: "Explore the wide range of digital services offered by Tech Solutionor, including web development, mobile apps, software solutions, digital marketing, and more.",
};

const ServicesPage = () => {
    return (
        <div className="overflow-x-hidden">
            <ServicesPageHero />
            <OurServicesGrid />
            <ProcessSteps />
            <Newsletter />
            <ServicesFAQ />
            
        </div>
    );
};

export default ServicesPage;
