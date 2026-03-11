import React from 'react'
import ECommerceDevBanner from '../../_components/services/eCommerce-developement/Banner/eCommerceDevBanner'
import Framework from '../../_components/services/eCommerce-developement/Framework/Framework'
import ECommerceServices from '../../_components/services/eCommerce-developement/E-CommerceServices/ECommerceServices'
import B2B from '../../_components/services/eCommerce-developement/B2B/B2B'
import B2C from '../../_components/services/eCommerce-developement/B2C/B2C'
import SliderIcon from '../../_components/services/eCommerce-developement/SliderIcon/SliderIcon'

const page = () => {
  return (
    <div>
      <ECommerceDevBanner />
      <Framework />
      <ECommerceServices />
      <B2B />
      <B2C />
      <SliderIcon />
    </div>
  )
}

export default page
