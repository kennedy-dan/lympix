import EventsList from '@/components/events/EventsList'
import HeroSection from '@/components/events/Hero'
import JoinEvents from '@/components/events/JoinEvent'
import ReadyToCta from '@/components/landing/ReadyToCta'
import Layout from '@/components/Layout'
import React from 'react'

const Events = () => {
  return (
    <Layout>
        <HeroSection />
        <EventsList />
        <JoinEvents />
        <ReadyToCta />
    </Layout>
  )
}

export default Events