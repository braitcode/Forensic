import React from 'react';
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { ImBriefcase } from "react-icons/im";
import { FaRegStar } from "react-icons/fa";



const Integrity = () => {
  return (
    <div className="general bg-slate-950 flex flex-col lg:flex-row justify-center items-center space-y-8 lg:space-y-0 lg:space-x-8 p-2 lg:p-16 border-none">
      <div className="first flex flex-col items-center justify-center space-y-4">
        {/* Icon */}
        <IoShieldCheckmarkOutline className="h-28 w-28 text-white" />
        
        {/* Title and Description */}
        <div className="text-center p-5 lg:p-3 space-y-4">
          <p className="text-4xl text-white font-semibold">Integrity</p>
          <p className="text-xl text-white">We hired our operational team from a list of full time ex-government intelligence employees. With a personnel team with a wide range of experience, we have the highest level of clearance. Fidelity, indeed, is our watchword</p>
        </div>
      </div>
      <div className="second flex flex-col items-center justify-center space-y-4">
        {/* Icon */}
        <ImBriefcase className="h-28 w-28 text-white" />
        
        {/* Title and Description */}
        <div className="text-center p-5 lg:p-3 space-y-4">
          <p className="text-4xl text-white font-semibold">Professionalism</p>
          <p className="text-xl text-white">Professionalism is not a trait that can be learned, it only comes from the willingness to serve, and the desire to maintain the highest possible standard. Our team of experts put professionalism at the forefront of our dealings</p>
        </div>
      </div>
      <div className="third flex flex-col items-center justify-center space-y-4">
        {/* Icon */}
        <FaRegStar className="h-28 w-28 text-white" />
        
        {/* Title and Description */}
        <div className="text-center p-5 lg:p-3 space-y-4 border-none">
          <p className="text-4xl text-white font-semibold">Integrity</p>
          <p className="text-xl text-white">Our work stands out amongst our competition. With over 5,000 opened cases since our establishment, FFR has the best reviews from clients. With a 100% success rate, we can say that only integrity can bring about such numbers</p>
        </div>
      </div>
    </div>
  );
};

export default Integrity;
