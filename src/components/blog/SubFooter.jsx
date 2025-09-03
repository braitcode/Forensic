import React from 'react'
import { Link } from "react-router-dom";
import { IoMdArrowDropright } from "react-icons/io";

const SubFooter = () => {
  return (
    <div className="w-full mx-auto md:mt-0 pt-16 ">
      <div className="w-full relative h-[380px] md:h-[450px] lg:h-screen lg:max-h-[75vh] bg-primary-400 overflow-hidden">
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-primary-400/70 text-white animate-fadeInDrop2 space-y-4 w-11/12 container mx-auto">
          <h1 className="text-white text-center lg:max-w-[88%] 2xl:max-w-[80%] px-4 font-semibold font-grotesk text-2xl lg:text-4xl">
          OPEN A CASE WITH US
          </h1>
          <p className="text-white font-medium font-grotesk text-md lg:text-lg py-4 w-full lg:w-8/12">
          Our investigation and complaints unit will open a support ticket and get in touch with you shortly
          </p>
          <div className="w-full flex justify-center  py-3">
            <Link
              to="/contact"
              className="w-[200px]  py-4 flex justify-center items-center bg-green-300 text-center font-semibold font-grotesk hover:bg-blue-300 text-primary-400"
            >
              OPEN A CASE{" "}
              <IoMdArrowDropright className="ms-3 text-2xl text-primary-400" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubFooter