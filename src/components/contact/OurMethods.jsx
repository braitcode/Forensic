import React from 'react';
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { FaMapLocationDot } from "react-icons/fa6";
import { PiUserCircleCheckFill } from "react-icons/pi";




const OurMethods = () => {
  return (
    <div className="general bg-slate-950 flex flex-col lg:flex-row justify-center items-center space-y-8 lg:space-y-0 lg:space-x-8 p-2 lg:p-16 border-none">
      <div className="first flex flex-col items-center justify-center space-y-4">
        {/* Icon */}
        <IoShieldCheckmarkOutline className="h-28 w-28 text-white" />
        
        {/* Title and Description */}
        <div className="text-center p-5 lg:p-3 space-y-4">
          <p className="text-4xl text-white font-semibold">Assessment</p>
          <p className="text-xl text-white">During the first stage of regaining cryptocurrency lost due to a cryptocurrency scam, investors and exchanges must first ascertain whether the trader or exchange are indeed a scam. Information is forensically evaluated, including websites, contact details, an financial transfer. The tracing of the cryptocurrency and adding this data will help to come up with the best investigative results.</p>
        </div>
      </div>
      <div className="second flex flex-col items-center justify-center space-y-4">
        {/* Icon */}
        <FaMapLocationDot className="h-28 w-28 text-white"/>
        
        {/* Title and Description */}
        <div className="text-center p-5 lg:p-3 space-y-4">
          <p className="text-4xl text-white font-semibold">Tracking</p>
          <p className="text-xl text-white">To find where your cryptocurrency was sent within the Blockchain, we are undertaking cryptocurrency tracing. Then we will provide intelligence about the transfer. This will help law enforcement to pinpoint where your funds are currently located and to identify who took them out. Based on our findings, we can identify the culprit and freeze their account.</p>
        </div>
      </div>
      <div className="third flex flex-col items-center justify-center space-y-4">
        {/* Icon */}
        <PiUserCircleCheckFill className="h-28 w-28 text-white" />
     
        
        {/* Title and Description */}
        <div className="text-center p-5 lg:p-3 space-y-4 border-none">
          <p className="text-4xl text-white font-semibold">Investigation</p>
          <p className="text-xl text-white">An investigation is undertaken to identify the individuals responsible for running the scam. We lead our industry, and our services have global reach. If it is deemed that you are the victim, you stand the best chance of recovering assets.</p>
        </div>
      </div>
    </div>
  );
};

export default OurMethods;
