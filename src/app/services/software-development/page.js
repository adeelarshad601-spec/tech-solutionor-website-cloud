import React from 'react'
import SoftwareDevBanner from '../../_components/services/software-developement/Banner/SoftwareDevBanner'
import AboutOurCompany from '../../_components/services/software-developement/AboutOurCompany/AboutOurCompany'
import InnvoationIdea from '../../_components/services/software-developement/InnvoationIdeas/InnvoationIdea'
import TechSolutionorAbout from '../../_components/services/software-developement/TechSolutionorAbout/TechSolutionorAbout'
const page = () => {
  return (
    <div>
      <SoftwareDevBanner />
      <AboutOurCompany/>
      <TechSolutionorAbout />
      <InnvoationIdea />
    </div>
  )
}

export default page
