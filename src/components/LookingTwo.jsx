import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Banner from '../assets/images/hero.png';

const LookingTwo = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div
      className="w-full relative lg:h-[900px] min-h-[600px] border-t border-b border-slate-500 bg-cover bg-center"
      style={{ backgroundImage: `url(${Banner})` }}
    >
      <div className="absolute inset-0 bg-black opacity-70 z-10"></div>
      <div className="z-20">
        <div className="flex items-center justify-center text-white font-medium lg:font-bold opacity-95 py-5 lg:py-0 p-10">
          <h2 className="text-3xl lg:text-4xl mb-4 relative lg:top-10 text-center">
            FINANCIAL INVESTMENT FRAUD CAN TAKE MANY FORMS
          </h2>
        </div>

        <div className="absolute inset-0 flex flex-col gap-5 p-4 text-white lg:overflow-auto justify-center font-semibold mt-10 lg:mt-0 z-20">
          <div
            className="text-white font-semibold font-grotesk text-2xl lg:text-4xl lg:max-w-[85%] 2xl:max-w-[75%] lg:mt-5"
            data-aos="fade-up"
          >
            <div className="text-lg lg:text-base space-y-2 p-2 lg:p-0 mt-2 lg:mt-0" data-aos="fade-up" data-aos-delay="200">
              <p className="lg:w-[1300px] mx-auto">
                Variations of a familiar theme make up the majority of investment frauds.
              </p>
              <p className="lg:w-[1300px] mx-auto">
                Schemes that have long been in use to generate funds and gain control over others are typically employed by promoters who seek profit and influence victims. Fraud
              </p>
              <p className="lg:w-[1300px] mx-auto">
                detection, investigation, and prevention is enhanced when fraud is identified as a commonly used type of investment fraud.
              </p>
            </div>
            <div className="py-5 lg:p-5" data-aos="fade-up" data-aos-delay="400">
              <ul>
                <li>• – Pump and Dump</li>
                <li>• – Forex (Foreign Currency)</li>
                <li>• – Cryptocurrency</li>
                <li>• – Precious Metals</li>
                <li>• – Ponzi Schemes</li>
                <li>• – Prime Bank</li>
                <li>• – Advance Fee</li>
                <li>• – Affinity Fraud</li>
                <li>• – Online Investment</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LookingTwo;
