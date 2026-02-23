import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import MainSection from '../components/MainSection'
import RoomsSection from '../components/RoomSection'
import ExtraServices from '../components/ExtraServices'
import HotelFacilities from '../components/HotelFacilities'
import Testimonal from '../components/Testimonal'
import DiscoverSection from '../components/DiscoverSection'
import NewsSection from '../components/NewsSection'
import FormSection from '../components/FormSection'
import Footer from '../components/Footer'


const Home = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <MainSection/>
      <RoomsSection/>
      <ExtraServices/>
      <HotelFacilities/>
      <Testimonal/>
      <DiscoverSection/>
      <NewsSection/>
      <FormSection/>
      <Footer/>
    </div>
  )
}

export default Home