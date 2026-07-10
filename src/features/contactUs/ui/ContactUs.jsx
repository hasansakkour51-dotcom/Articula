import React from 'react'
import  BannerContactUs  from './components/BannerContactUs/BannerContactUs'
import Header from '../../../shared/ui/Header/Header'
import OurBranches from './components/OurBranches/OurBranches'
import ContactUsSection from './components/ContactUsSection/ContactUsSection'
import Footer from '../../../shared/ui/Footer/Footer'

const ContactUs = () => {
  return (
    <>
    <Header/>
    <BannerContactUs/>
    <OurBranches/>
    <ContactUsSection/>
    <Footer/>
    </>
  )
}

export default ContactUs