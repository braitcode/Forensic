import React from "react";
import { Link } from "react-router-dom";
import banner from "../assets/images/hero.png";
import { IoMdArrowDropright } from "react-icons/io";
import WhyHarassment from "./WhyHarassment";
import OurExpert from "./OurExpert";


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
          Online Harassment & Blackmail
          </h1>
          <div className="p-2 text-lg font-medium">
          <p className="text-white font-grotesk text-md lg:py-1 lg:w-[790px]">
          Cyber bullying investigations are comprehensive and discreet, and we can perform them for individuals as well as for workplaces.
          </p >
          <p className="text-white font-grotesk text-md lg:py-1 lg:w-[790px]">Forensic Funds Recovery is recognized as the top experts in their field, who help customers put their lives back together.
          </p>
          </div>
        </div>
      </div>
      <WhyHarassment />
      <OurExpert/>
    </div>
  );
};

export default OnlineHarassment;
