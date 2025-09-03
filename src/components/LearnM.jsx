import React from 'react';
import learn from '../assets/images/lapimg.jpg';
import { FiArrowUpRight } from "react-icons/fi";

const LearnM = () => {
  return (
    <div className="bg-[#131720] lg:p-0 lg:flex lg:space-x-0">
      
      <div className="bg-white text-[#131720] flex flex-col items-center py-4 lg:p-2 lg:flex-row lg:items-start lg:w-1/2 lg:mr-0 lg:border-r lg:h-[264px]">
        <div className="flex flex-col items-center lg:flex-row lg:justify-start w-full bottom-3">
          <div className="w-full h-auto p-2">
            <img src={learn} alt="" className="w-full h-auto object-contain" />
          </div>

          <div className="w-full text-start ">
            <p className="text-2xl lg:text-3xl p-3 lg:p-0 flex lg:font-medium font-grotesk"> 
              We are an intelligence gathering, Crypto Tracing and investigations company
            </p>
            <div className="flex">
              <button className="text-black font-semibold text-lg flex w-full justify-between ml-3 lg:ml-3 lg:w-[400px] lg:p-4">
                <span className='font-grotesk'>LEARN MORE</span>
                <FiArrowUpRight className="text-green-400 h-8 w-8" />
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Description with flex layout on lg */}
      <div className="border-t border-gray-300 lg:w-1/2 bg-white text-[#131720]">
        <h1 className="text-xl sm:text-base text-start p-3 lg:p-0 lg:text-2xl font-medium font-grotesk">
          With our head office in Canada, we provide our services to clients from all countries.
        </h1>
      </div>
      </div>
  )
};

export default LearnM;
