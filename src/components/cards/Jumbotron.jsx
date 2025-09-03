import React from 'react'
import PropTypes from 'prop-types'

const Jumbotron = ({
  title = "Welcome to Forensic funds",
  description,
  backgroundImage,
  overlayColor = "bg-primary-400/70",
  textColor = "text-white"
}) => {
  return (
    <div className="w-full mx-auto md:mt-0 pt-16">
      <div className="w-full relative h-[380px] md:h-[450px] lg:h-screen lg:max-h-[75vh] bg-primary-400 overflow-hidden">
        {backgroundImage && (
          <img
            src={backgroundImage}
            alt="hero-banner"
            className="w-full h-full object-cover"
          />
        )}
        <div className={`absolute inset-0 flex flex-col gap-5 justify-center items-center text-center ${overlayColor} ${textColor} animate-fadeInDrop2`}>
          <h1 className="text-center lg:max-w-[88%] 2xl:max-w-[80%] px-4 font-semibold font-grotesk text-2xl lg:text-6xl">
            {title}
          </h1>
          <p className='text-center w-11/12 lg:w-[58%] font-grotesk text-lg'>
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}

Jumbotron.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  backgroundImage: PropTypes.string,
  overlayColor: PropTypes.string,
  textColor: PropTypes.string,
}

export default Jumbotron
