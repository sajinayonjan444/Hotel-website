import React from 'react'
import Header from '../components/Header'
import MiddleHeader from '../components/MiddleHeader'
import ContactForm from '../components/ContactForm'
import FormSection from '../components/FormSection'
import Footer from '../components/Footer'

const Contact = () => {
  return (
    <div>
        <Header/>
        <MiddleHeader title="Contact Us"/>
        <ContactForm/>
        <FormSection/>
        <Footer/>

        
    </div>

  )
}

export default Contact