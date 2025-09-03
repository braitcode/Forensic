import React from 'react';
import Banner from '../assets/images/hero.png';
import Scope from './Scope';
import UnderStand from './UnderStand';
import LookingAnd from './LookingAnd';

const InvestmentFraud = () => {
  return (
   <div>
     <div
      className="w-full relative h-[450px] md:h-[450px] lg:h-[1100px] lg:max-h-[90vh] bg-cover bg-center"
      style={{ backgroundImage: `url(${Banner})` }}
    >
      {/* Overlay to reduce image brightness  */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Text content overlay */}
      <div className="absolute inset-0 flex flex-col gap-5 justify-center items-center text-center text-white animate-fadeInDrop2 opacity-100">
        <div className="text-white text-center lg:max-w-[88%] 2xl:max-w-[80%] px-4 font-semibold font-grotesk text-2xl lg:text-4xl">
          <div className="border-none relative top-2 lg:top-0 ">
            <div>
              <h2 className="text-4xl font-bold lg:text-[80px] lg:mb-8">Investment Fraud</h2>
            </div>
            <div className="lg:text-start text-center font-medium ">
              <div className="lg:w-[850px] w-[400px] mx-auto p-5  text-center text-sm lg:text-xl relative top-5 lg:top-0  opacity-90 ">
                <p>
                Investigations into investment fraud are conducted when investors believe their funds are vulnerable in fraudulent or illegal offerings, and for the individuals who were scammed out of their money.
                </p>
              </div>
              <div className="lg:w-[750px] w-[400px] mx-auto p-5 lg:p-0 text-center  text-sm lg:text-xl opacity-90 ">
                <p>
                The private-investing arm of Forensic Funds Recovery Investigation, known as FFR Intelligence, handles cases for private investors, along with corporations, law firms, and federal regulators.
                Investigation of all forms of investment fraud starts with a Certified Fraud Examiner.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <UnderStand/>
    <LookingAnd/>
    </div>
  );
};

export default InvestmentFraud;
