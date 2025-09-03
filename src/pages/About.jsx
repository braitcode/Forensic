import React from 'react';
import DisplayContainer from '../layout/DisplayContainer';
import GetStarted from '../components/GetStarted';
import Staffs from '../components/Staffs';
import Integrity from '../components/Integrity';
import OpenCase from '../components/OpenCase';
import banner from '../assets/images/hero.png';

const About = () => {
  return (
    <>
      <div className="general flex flex-col items-center pt-10 relative">
        <div className="w-full relative h-[380px] md:h-[450px] lg:h-screen lg:max-h-[75vh] bg-primary-400 overflow-visible">
          <img
            src={banner}
            alt="hero-banner"
            className="w-full h-full object-cover filter brightness-50"
          />
          <div className="text-container general text-white flex flex-col items-center absolute inset-0 animate-fadeInDrop2 p-5 relative lg:-top-80 -top-64 ">
            <h1 className="text-white text-5xl font-semibold mb-4 text-center">ABOUT US</h1>
            <p className="lg:p-3 lg:w-[730px] font-normal text-base lg:text-2xl text-center">
              Being based in Canada allows us to maintain a constant presence across the globe. Fighting cybercrime and helping our clients in conducting due diligence operations are among our key priorities.
            </p>
          </div>
        </div>
      </div>
      <GetStarted />
      <Staffs />
      <Integrity />
      <OpenCase />
      
    </>
  );
};

export default About;
