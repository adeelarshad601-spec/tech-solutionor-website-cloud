import React from 'react';
import ContactHero from '../_components/Contact/ContactHero';
import ContactForm from '../_components/Contact/ContactForm';

const ContactUsPage = () => {
    return (
        <div className="overflow-x-hidden">
            <ContactHero />
            <ContactForm />
        </div>
    );
};

export default ContactUsPage;
