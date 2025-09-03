import React from "react";
import bgimage from "../assets/images/footerbg.png"

const Footer = () => {
  return (
    <div
      className="w-full relative h-[500px] md:h-[450px] lg:h-[600px] bg-primary-400 bg-cover  md:bg-no-repeat overflow-hidden  py-8"
      style={{
        backgroundImage: `url(${bgimage})`,
      }}
    >
      <div className="xl:flex xl:flex-col lg:gap-6 flex flex-col gap-2">
        <div className="flex justify-center">
          <div className="lg:w-[80%] w-[90%] lg:h-[500px] h-[420px] md:h-[380px] xl:flex lg:items-center ">
            <div className="lg:w-[50%] lg:h-[250px]">
              <h1 className="text-white lg:text-[52px] text-[36px] xl:leading-[4rem]">Forensic Funds Recovery</h1>
              <p className="text-white lg:text-[18px] text-[14px] lg:my-6 my-4">Telephone: +1 (581) 742-3279</p>
              <p className="text-white lg:text-[18px] text-[14px]">Email: inquiry@forensicfundsrecovery.com</p>
            </div>
            <div className="lg:w-[50%] lg:h-[250px] mt-8 lg:mt-0">
              <p className="text-green-400">LINKS</p>
              <ul className="my-4">
                <li className="text-white lg:text-[18px] text-[14px] cursor-pointer hover:text-green-400">Investment Fraud & Investment Scams</li>
                <li className="text-white lg:text-[18px] text-[14px] cursor-pointer hover:text-green-400 my-2">Blockchain Forensics</li>
                <li className="text-white lg:text-[18px] text-[14px] cursor-pointer hover:text-green-400 my-2">Online Harassment & Blackmail</li>
                <li className="text-white lg:text-[18px] text-[14px] cursor-pointer hover:text-green-400">Webiste Forensics</li>
              </ul>
            </div>
          </div>

        </div>
        <div className="flex justify-center mt-[-1rem]">
          <p className="border border-black-grey h-[1px] lg:w-[80%] w-[90%]"></p>
        </div>
        <div className="flex justify-center">

          <div className="lg:flex lg:w-[80%] w-[90%] md:flex">
            <p className="text-white lg:text-[18px] text-[14px] lg:w-[50%] w-[90%]">Copyright © 2024 Forensic Funds Recovery</p>
            <span className="flex items-center xl:justify-end gap-6 lg:w-[50%] md:w-[50%] md:justify-end">
              <p className="text-white lg:text-[18px] text-[14px]">Privacy Policy</p>
              <p className="border border-black-grey h-[20px] w-[1px]"></p>
              <p className="text-white lg:text-[18px] text-[14px]">Our Terms</p>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
