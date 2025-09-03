import React from 'react'
import ComplainForm from '../components/contact/ComplainForm'
import Hero from '../components/contact/Hero'

const Contact = () => {
  return (
    <div className='w-full bg-primary-400 text-white flex flex-col justify-center items-center '>
      <Hero/>
      <ComplainForm/>
    </div>
  )
}

export default Contact