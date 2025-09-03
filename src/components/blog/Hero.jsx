import React from 'react'
import Banner from '../../assets/images/hero.png'

const Hero = () => {
  return (
    <div className="w-full mx-auto md:mt-0  ">
    <div className="w-full relative h-[380px] md:h-[450px] lg:h-screen lg:max-h-[75vh] bg-primary-400 overflow-hidden">
      <img
        src={Banner}
        alt="hero-banner"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 flex flex-col gap-5 justify-center items-center text-center bg-primary-400/70 text-white animate-fadeInDrop2">
        <h1 className="text-white text-center lg:max-w-[88%] 2xl:max-w-[80%] px-4 font-semibold font-grotesk text-4xl lg:text-7xl">
        Blog
        </h1>
      </div>
    </div>
  </div>
  )
}

export default Hero