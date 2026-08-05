import React from 'react'
import HomeBanner from '@/app/_components/Home/Banne r/HomeBanner'
import WhatWeDo from '@/app/_components/Home/WhatWeDo/WhatWeDo'
import ServicesWeOffer from '@/app/_components/Home/ServicesWeOffer/ServicesWeOffer'
import Technology from '@/app/_components/Home/Technology/Technology'
import ChallengeAccepted from '@/app/_components/Home/ChallengeAccepted/ChallengeAccepted'
import Counter from '@/app/_components/Home/Counter/Counter'
import Testimonials from '@/app/_components/Home/Testimonials/Testimonials'
import Projects from '@/app/_components/Home/Projects/Projects'
import GoodServices from '@/app/_components/Home/GoodServices/GoodServices'
import Newsletter from '@/app/_components/Home/Newsletter/Newsletter'

const Home = () => {
  return (
    <main>
      <HomeBanner />
      <WhatWeDo />
      <ServicesWeOffer />
      <Technology />
      <ChallengeAccepted />
      <Counter />
      <Testimonials />
      <Projects />
      <GoodServices />
      <Newsletter />
    </main>
  )
}

export default Home
