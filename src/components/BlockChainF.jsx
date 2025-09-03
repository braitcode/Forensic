import React from "react";
import { Link } from "react-router-dom";
import banner from "../assets/images/hero.png";
import { IoMdArrowDropright } from "react-icons/io";
import CryptoFraud from "./CryptoFraud";
import OurMethods from "./contact/OurMethods";
import NotYourFault from "./NotYourFault";
import UnderFault from '../components/UnderFault'
import OpenCase from '../components/OpenCase'


const Blockchain = () => {
  return (
    <div className="w-full mx-auto md:mt-0 pt-16 ">
      <div className="w-full relative h-[530px] md:h-[450px] lg:h-screen lg:max-h-[75vh] bg-primary-400 overflow-hidden">
        <img
          src={banner}
          alt="hero-banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-primary-400/70 text-white animate-fadeInDrop2">
          <h1 className="text-white text-center lg:max-w-[88%] 2xl:max-w-[80%] px-4 font-semibold font-grotesk text-4xl lg:text-[75px] p-8 relative top-10 lg:top-0 py-12 lg:py-9">
          Blockchain Forensics
          </h1>
          <div className="p-2 text-lg font-medium">
          <p className="text-white font-grotesk text-md lg:py-1 lg:w-[790px]">
          Through investigative and disruptive operations, we assist the victims of cryptocurrency and trading platform scams.
          </p >
          <p className="text-white font-grotesk text-md lg:py-1 lg:w-[790px]">Forensic Funds Recovery can help you recover your money by tracing the transaction, regardless of which coin or token you have.
          </p>
          <p className="text-white font-grotesk text-md lg:py-1 lg:w-[790px]">We are based in the CA, but we offer worldwide service</p>
          </div>
        </div>
      </div>
      <CryptoFraud/>
      <OurMethods/>
      <NotYourFault/>
      <UnderFault/>
      <OpenCase/>
    </div>
  );
};

export default Blockchain;
