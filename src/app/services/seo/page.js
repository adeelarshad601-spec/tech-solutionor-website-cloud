import React from 'react'
import SEOBanner from '../../_components/services/search-engine-optimization/Banner/SEOBanner'
import SEOFramework from '../../_components/services/search-engine-optimization/Framework/SEOFramework'
import SEOServices from '../../_components/services/search-engine-optimization/Services/SEOServices'
import SEOWhyWork from '../../_components/services/search-engine-optimization/WhyWork/SEOWhyWork'
import SEOAbout from '../../_components/services/search-engine-optimization/About/SEOAbout'
import Newsletter from '../../_components/Home/Newsletter/Newsletter'
import SEOFAQ from '../../_components/services/search-engine-optimization/FAQ/SEOFAQ'
const page = () => {
  return (
    <div>
      <SEOBanner />
      <SEOFramework />
      <SEOServices />
      <SEOWhyWork />
      <SEOAbout />
      <Newsletter />
      <SEOFAQ />
    </div>
  )
}

export default page
