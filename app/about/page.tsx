import AboutHero from '@/components/about/Hero'
import Manifesto from '@/components/about/Manifesto'
import WhatWeStandFor from '@/components/about/WhatStandFor'
import ReadyToCta from '@/components/landing/ReadyToCta'
import Layout from '@/components/Layout'
import React from 'react'

const About = () => {
  return (
    <Layout>
        <AboutHero />
        <Manifesto />
        <WhatWeStandFor />
        <ReadyToCta />
    </Layout>
  )
}

export default About