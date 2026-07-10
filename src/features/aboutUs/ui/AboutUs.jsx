import React from 'react'
import Header from '../../../shared/ui/Header/Header'
import BannerAbout from './Components/BannerAbout/BannerAbout'
import Partner from '../../../shared/ui/Partner/Partner'
import AboutUsDetails from './Components/AboutUsDetails/AboutUsDetails'
import TopTestimonials from './Components/TopTestimonials/TopTestimonials'
import Footer from '../../../shared/ui/Footer/Footer'


const AboutUs = () => {
  return (
    <>
    <Header/>
    <BannerAbout/>
    <Partner/>
    <AboutUsDetails/>
    <TopTestimonials/>
    <Footer/>
    </>
  )
}

export default AboutUs