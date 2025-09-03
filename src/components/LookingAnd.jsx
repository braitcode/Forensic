import React from 'react'
import Banner from '../assets/images/hero.png'
import img19 from '../assets/images/image19.jpeg.jpg'
import UnderFault from './UnderFault'
import LookingTwo from './LookingTwo'

const Looking = () => {
  return (
    <div className="w-full relative h-[1800px] md:h-[450px] lg:h-[1500px] lg:max-h-[300vh] bg-primary-400 overflow-hidden flex flex-col justify-center">
    <div className="">
    <img
      src={Banner}
      alt="hero-banner"
      className="w-full h-full object-cover"
    />
    </div>
    <div className="absolute inset-0 flex flex-col gap-5 justify-cente lg:p-5 lg:items-center text-center bg-primary-400/70 text-white animate-fadeInDrop2 h-[1500px] py-10">
      <h1 className="text-white lg:text-center lg:max-w-[88%] 2xl:max-w-[80%] px-4 font-semibold font-grotesk text-2xl lg:text-4xl">
      <div className="border-none relative lg:top-28 ">
      <div className="">
      <h2 className="text-3xl lg:text-4xl lg:py-3 p-5 lg:p-0 ">LOOKING INTO A POSSIBLE FRAUD CASE</h2>
      </div>
      <div className="lg:text-start font-medium ">
        <div className="lg:w-[1330px] relative lg:right-24 py-1 w-[400px] p-5 lg:p-0">
            <p>Investigation in a fraud examination focuses on gathering and analyzing the relevant facts. We identify those who are responsible and use independent investigation, fact-finding, and interviews to determine their involvement. We document both the total financial losses and the extent of the losses.</p>
        </div>
        <div className=" lg:w-[1330px] relative lg:right-24 py-1 w-[380px] p-5 lg:p-0  lg:py-5">
            <p>To make settlement negotiations and recovering funds from a failed scheme easier, findings from a fraud examination may provide important leverage. Even the most incorrigible fraudsters may choose to return investors’ funds rather than face the prospect of career-ruining lawsuits, regulatory enforcement, or criminal prosecution when confronted with evidence of their wrongdoing and personal liability.</p>
        </div>
        <div className=" lg:w-[1330px] relative lg:right-24 py-1 w-[380px] p-5 lg:p-0  lg:py-">
            <p>The report is especially valuable if the fraudster refuses to return the money, providing a step-by-step explanation of complex scams, supported by the testimony of a licensed investigator.</p>
        </div>
        <div className=" lg:w-[1330px] relative lg:right-24 py-1 w-[380px] p-5 lg:p-0  lg:py-5">
            <p>When the Canadian Security Intelligence Service (CSIS), the Department of Justice, and other federal, state, and foreign regulatory agencies work together to investigate and prosecute investment fraud, we can help our clients, as well as other fraud victims, reclaim lost money and properties.</p>
        </div>
      </div>
      </div>
      </h1>
    </div>
     {/* NEXT// */}
    
    <LookingTwo/>
  </div>
  )
}

export default Looking;