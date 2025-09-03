import React from 'react'
import { IoMdArrowDropright } from "react-icons/io";

const WhatWeDo = () => {
  return (
    <div className="w-full bg-slate-950 lg:flex">
       <div className="w-11/12 mx-auto p-3 lg:p-5">
       <div className="w-full flex-col">
       <div className="w-full lg:w-1/3 lg:p-3">
            <h1 className="font-bold text-3xl lg:text-6xl text-white font-grotesk py-3 lg:py-0">What We Do</h1>
        </div>
        <div className="w-full lg:w-2/3 lg:p-3 py-5 lg-py-0">
         <div className="flex justify-center">
         <p className="text-white text-base lg:text-lg mb-10 lg:mb-0 ">SecureFunds Recovery is a licensed private investigation agency that specialises in comprehensive asset searches and investigations of complex frauds and financial crimes including cryptocurrency and other digital assets.</p>
         </div>
         <div className="flex-none lg:mt-14 flex gap-2 text-white hover:text-primary-50">
            <button className="font-semibold font-grotesk">LEARN MORE</button>
            <IoMdArrowDropright className="relative top-[1px] h-6 w-6 cursor-pointer" />
         </div>
        </div>
       </div>
       </div>
    </div>
  )
}

export default WhatWeDo