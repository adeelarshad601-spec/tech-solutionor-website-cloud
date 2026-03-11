import React from 'react'
import GraphicBanner from '../../_components/services/Graphics/Banner/GraphicBanner'
import GraphicAbout from '../../_components/services/Graphics/FrameWork/FrameWork'
import BusinessGrowth from '../../_components/services/Graphics/BusinessGrowth/BusinessGrowth'
import DesignServices from '../../_components/services/Graphics/UxDesignServices/DesignServices'
import AboutGraphics from '../../_components/services/Graphics/AboutGraphics/AboutGraphics'
import WorkTogether from '../../_components/services/Graphics/Worktogether/worktogether'

const page = () => {
  return (
    <div>
      <GraphicBanner />
      <GraphicAbout />
      <BusinessGrowth />
      <DesignServices />
      <AboutGraphics />
      <WorkTogether />
    </div>
  )
}

export default page
