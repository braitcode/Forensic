import React from 'react';
import OpenCase from '../components/OpenCase'

const Scope = () => {
  return (
    <div className="general bg-slate-950 lg:h-[900px] flex flex-col justify-center items-cente lg:p-12">
     <div className="lg:h-[600px] w-[400px] text-center lg:flex lg:flex-col justify-center">
     <div className="flex justify-center lg:w-[700px] ">
        <h2 className="text-white relative lg:left-[300px] text-3xl items-center text-center py-5 font-semibold w-[300px] lg:w-[700px] ">FULL-SCOPE INVESTIGATORY DUE DILIGENCE</h2>
      </div>
      <div className="flex flex-col lg:flex-none lg:items-start lg:justify-start items-center justify-center lg:text-start relative lg:left-">
      <div className="text-white text-2xl font-medium w-[90%] lg:w-[950px]">
        <p>
          Forensic Funds Recovery prioritises diligence prior to the start of any new investments or acquisitions to lower the risk. Our clients include both investors and law firms, as well as corporate clients.
        </p>
      </div>
      <div className="text-white text-2xl font-medium w-[90%] lg:w-[1200px]">
      <p>
          Before funds are committed, our investigators verify the facts about a prospect or offering, as well as the background of the people involved.
        </p>
      </div>
      </div>
     </div>
      <div className="lg:h-[600px] flex justify-center items-center">
      <OpenCase/>
      </div>
    </div>
  );
};

export default Scope;