import React from 'react'
import Header from '../../../shared/ui/Header/Header'
import BannerJobs from './Components/bannerJobs/BannerJobs'
import JoinUs from './Components/joinUs/joinUs'
import Benefits from './Components/Benefits/Benefits'
import OurJob from '../../../shared/ui/ourJob/OurJob'
import Footer from '../../../shared/ui/Footer/Footer'

const Jobs = () => {
  return (
    <>
        <Header/>
        <BannerJobs/>
        <JoinUs/>
        <Benefits/>
        <OurJob/>
        <Footer/>
    </>
  )
}

export default Jobs