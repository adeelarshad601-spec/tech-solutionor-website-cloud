import React from 'react'
import PortfolioBanner from '../_components/Portfolio/PortfolioBanner/PortfolioBanner'
import PortfolioQuote from '../_components/Portfolio/PortfolioQuote/PortfolioQuote'
import PortfolioProjects from '../_components/Portfolio/PortfolioProjects/PortfolioProjects'
import Newsletter from '../_components/Home/Newsletter/Newsletter'

function page() {
  return (
    <div>
      <PortfolioBanner />
      <PortfolioQuote />
      <PortfolioProjects />
      <Newsletter />
    </div>
  )
}

export default page

