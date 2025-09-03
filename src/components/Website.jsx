import React from "react";
import { Link } from "react-router-dom";
import banner from "../assets/images/hero.png";
import { IoMdArrowDropright } from "react-icons/io";
import WhySite from "./WhySite";
import OurArea from "./OurArea";


const OnlineHarassment = () => {
  return (
    <div className="w-full mx-auto md:mt-0 pt-16 ">
      <div className="w-full relative h-[530px] md:h-[450px] lg:h-screen lg:max-h-[75vh] bg-primary-400 overflow-hidden">
        <img
          src={banner}
          alt="hero-banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-primary-400/70 text-white animate-fadeInDrop2 p-2">
          <h1 className="text-white text-center lg:max-w-[88%] 2xl:max-w-[80%] px-4 font-semibold font-grotesk text-4xl lg:text-[75px] p-8 relative top-10 lg:top-0 py-12 lg:py-9">
          Website Forensics
          </h1>
          <div className="p-2 text-lg font-medium">
          <p className="text-white font-grotesk text-md lg:py-1 lg:w-[790px]">
          We have digital forensics experts on staff who work with our web analysts. We will hunt down the nefarious people behind a website, no matter if it is related to fraud or copyright infringement.
          </p >
          </div>
        </div>
      </div>
      <WhySite/>
      <OurArea/>
    </div>
  );
};

export default OnlineHarassment;
