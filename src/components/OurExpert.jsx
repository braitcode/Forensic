import React from 'react';
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { FaUsers } from "react-icons/fa6";
import { PiUserCircleCheckFill } from "react-icons/pi";
import OpenCase from '../components/OpenCase'

const OurExpert = () => {
  return (
    <div className="general bg-slate-950 p-2 lg:p-16 border-none">
      
      <div className="text-white text-center mb-8">
        <h1 className="text-4xl font-bold">OUR AREAS OF EXPERTISE</h1>
      </div>

      
      <div className="flex flex-col lg:flex-row justify-center items-center space-y-8 lg:space-y-0 lg:space-x-8">
        <div className="first flex flex-col items-center justify-center space-y-4">
          <IoShieldCheckmarkOutline className="h-28 w-28 text-white" />
          <div className="text-center p-5 lg:p-3 space-y-4">
            <p className="text-4xl text-white font-semibold">Cyber-Bullying</p>
            <p className="text-xl text-white">
              Cyber bullying affects approximately 1 in 4 people, so if you are being bullied, you are not alone! In our team of Private Investigators and Intelligence Analysts, we have private investigators and intelligence analysts located in Canada, who are dedicated to taking on internet bullies.
            </p>
          </div>
        </div>
        <div className="second flex flex-col items-center justify-center space-y-4">
          <FaUsers className="h-28 w-28 text-white"/>
          <div className="text-center p-5 lg:p-3 space-y-4">
            <p className="text-4xl text-white font-semibold">Social Media Trolls</p>
            <p className="text-xl text-white">
              Forensic Funds Recovery, leaders in the field of digital investigations, specialises in investigation for individuals and organisations utilising technology. WE look into social media accounts on a daily basis and possesses specialised abilities in regards to social media research. In our efforts to identify social media trolls and cyberbullies, we’ll be applying every resource at our disposal.
            </p>
          </div>
        </div>
        <div className="third flex flex-col items-center justify-center space-y-4">
          <PiUserCircleCheckFill className="h-28 w-28 text-white" />
          <div className="text-center p-5 lg:p-3 space-y-4 border-none">
            <p className="text-4xl text-white font-semibold">Defamation</p>
            <p className="text-xl text-white">
              Defamation is not only a personal issue, it can have far-reaching repercussions in the business and personal spheres. We regard online defamation as an extremely serious matter, and we’ll help you find the offender, gather court-admissible evidence, and apply aggressive countermeasures to neutralise the defamation.
            </p>
          </div>
        </div>
      </div>
      <OpenCase/>
    </div>
  );
};

export default OurExpert;
