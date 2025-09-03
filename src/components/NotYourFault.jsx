import React from 'react'
import Banner from '../assets/images/hero.png'
import img19 from '../assets/images/image19.jpeg.jpg'

const NotYourFault = () => {
  return (
    <div className="w-full relative h-[800px] md:h-[450px]  lg:h-[1200px] lg:max-h-[75vh] bg-primary-400 overflow-hidden">
    <div className="hidden lg:inline">
    <img
      src={Banner}
      alt="hero-banner"
      className="w-full h-full object-cover"
    />
    </div>
    <div className="absolute inset-0 flex flex-col gap-5 justify-center items-center text-center bg-primary-400/70 text-white animate-fadeInDrop2">
      <h1 className="text-white text-center lg:max-w-[88%] 2xl:max-w-[80%] px-4 font-semibold font-grotesk text-2xl lg:text-4xl">
      <div className="border-none">
       <div className="flex justify-center py-5"> 
        <img src={img19} alt="" className=""/>
        </div>
      <div>
      <h2 className="text-4xl lg:text-4xl">CRYPTOCURRENCY FRAUD</h2>
      </div>
      <div className="lg:text-start text-center font-medium p-2">
        <div className="lg:w-[1330px] relative lg:right-24 py-2 w-[400px] p-5 lg:p-0">
            <p>Not only are we cyber investigation experts, but we can also get results that other cyber investigation services cannot. Regardless of whether a client’s assets were lost due to a cryptocurrency ledger, we will locate those assets for them.</p>
        </div>
        <div className=" lg:w-[1330px] relative lg:right-24 py-2 w-[380px] p-5 lg:p-0 ">
            <p>This can be difficult space for many, so we want to be as transparent as possible. We will keep you apprised of every phase of the process so you can understand exactly what is happening.</p>
        </div>
      </div>
      </div>
      </h1>
    </div>
  </div>
  )
}

export default NotYourFault;