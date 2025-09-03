import React from 'react';
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { AiOutlineFileSearch } from "react-icons/ai";
import { PiUserCircleCheckFill } from "react-icons/pi";
import OpenCase from '../components/OpenCase'

const OurArea = () => {
  return (
    <div className="general bg-slate-950 p-2 lg:p-16 border-none">
      
      <div className="text-white text-center mb-16">
        <h1 className="text-4xl font-bold">OUR AREAS OF EXPERTISE</h1>
      </div>

      
      <div className="flex flex-col lg:flex-row justify-center items-center space-y-8 lg:space-y-0 lg:space-x-8">
        <div className="first flex flex-col items-center justify-center space-y-4">
          <IoShieldCheckmarkOutline className="h-28 w-28 text-white" />
          <div className="text-center p-5 lg:p-3 space-y-4">
            <p className="text-4xl text-white font-semibold">Fraud</p>
            <p className="text-xl text-white">
            We provide standard website cyber forensics services for cases involving cyber fraud. When it comes to scams, the web is typically the central component. We are experienced in identifying operators and intelligence from websites.
            </p>
          </div>
        </div>
        <div className="second flex flex-col items-center justify-center space-y-4">
          <AiOutlineFileSearch className="h-28 w-28 text-white"/>
         
          <div className="text-center p-5 lg:p-3 space-y-4">
            <p className="text-4xl text-white font-semibold">Copyright</p>
            <p className="text-xl text-white">
            Over the course of many digital copyright investigations, Forensic Funds Recovery has seen everything. We understand that until offenders are identified, no action can be taken. Cyber forensics is groundbreaking, and our strategies are designed to seek out even the tiniest of clues.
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

export default OurArea;
