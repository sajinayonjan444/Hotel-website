import React from 'react'
import Header from '../components/Header'
import MiddleHeader from '../components/MiddleHeader'
import RoomsSection from '../components/RoomSection'
import ExtraServices from '../components/ExtraServices'
import FormSection from '../components/FormSection'
import Footer from '../components/Footer'

const RoomSuite = () => {
  return (
    <div>
        <Header/>
        <MiddleHeader title="Room & Suites"/>
        <RoomsSection/>
        <ExtraServices/>
        <FormSection/>
        <Footer/>

    </div>
  )
}

export default RoomSuite