import React from 'react'
import { IoMdArrowDropright } from "react-icons/io";

const OpenCase = () => {
  return (
    <div className="general bg-slate-950 text-center h-[500px] border-none">
    <div className="relative top-28">
    <div className="p-">
        <p className="text-5xl text-white p-5 font-bold">OPEN A CASE WITH US​</p>
        <p className="text-white text-xl">Our investigation and complaints unit will open a support ticket and get in touch with you shortly</p>
     </div>
     <div className="p-5 flex justify-center">
        <button className=" text-black font-semibold py-5 px-14 rounded-md bg-green-300 hover:bg-blue-300">OPEN A CASE</button>
        <IoMdArrowDropright className="relative right-11 top-[21px] text-2xl" />
     </div>
    </div>
    </div>
  )
}

export default OpenCase