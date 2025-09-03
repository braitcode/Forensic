import React from "react";
import { IoMdArrowDropright } from "react-icons/io";
import { Link } from "react-router-dom";

const GetStarted = () => {
  return (
    <div className="general bg-slate-950 p-8  flex flex-col items-center">
      <div className="both  text-white lg:w-[1100px] text-center">
        <p className="lg:px-10">
          We are a licensed private crime forensics agency and Cyber Fraud
          Investigation unit that specializes in comprehensive asset searches
          and investigations of complex frauds and financial crimes. Forensic
          Funds Recovery (FFR) specializes in utilizing research, technical
          investigation, and digital forensics in addition to conventional
          methods of investigation.
        </p>
        <p className="lg:px-10 py-4">
          We work with firms in the legal, corporate, and government sectors
          throughout Canada and around the world.
        </p>
      </div>
      {/* <div className="p-5 flex relative left-3 lg:left-0">
        <button className="mt-6 px-10 lg:px-14 uppercase py-5 hover:bg-blue-400 bg-green-300 text-black font-semibold rounded-lg  transition duration-200 ">
        Get Started
      </button>
      <IoMdArrowDropright className="relative right-9 lg:right-11 top-[45px] text-2xl" />
      </div> */}
      <Link
        to="/contact"
        className="w-[120px] lg:w-44 p-2 my-4 lg:p-3 text-[1rem] flex justify-center items-center bg-green-300 text-center font-semibold font-grotesk hover:bg-blue-300 text-primary-400 uppercase"
      >
        Get Start
        <IoMdArrowDropright className="ms-3 text-2xl text-primary-400" />
      </Link>
    </div>
  );
};

export default GetStarted;
