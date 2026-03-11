import React from 'react'
import HireUsBanner from '../../_components/services/hire-us/Banner/HireUsBanner'
import WhyChooseUs from '../../_components/services/hire-us/WhyChooseUs/WhyChooseUs'
import KeyBenefits from '../../_components/services/hire-us/KeyBenefits/KeyBenefits'
import AtoZSolution from '../../_components/services/hire-us/AtoZSolution/AtoZSolution'
import HireUsForm from '../../_components/services/hire-us/Form/HireUsForm'

function page() {
  return (
    <div>
      <HireUsBanner />
      <WhyChooseUs />
      <KeyBenefits />
      <AtoZSolution />
      <HireUsForm />
    </div>
  )
}

export default page
