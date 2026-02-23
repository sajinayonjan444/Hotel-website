import React from 'react'
import Header from '../components/Header'
import MiddleHeader from '../components/MiddleHeader'
import MainSection from '../components/MainSection'
import Footer from '../components/Footer'
import ExtraServices from '../components/ExtraServices'
import HotelFacilities from '../components/HotelFacilities'
import Testimonal from '../components/Testimonal'

import Hero from '../components/Hero'

const About = () => {
  return (
     <div>
        <Header/>
        <MiddleHeader title="About Us"/>
        <MainSection/>
        <ExtraServices/>
        <HotelFacilities/>
        <Testimonal/>
        <Footer/>
        
     </div>
  )
}

export default About