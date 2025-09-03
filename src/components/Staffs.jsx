import React from 'react';
import manager from '../assets/images/chloe.jpeg.jpg';
import head from '../assets/images/head.jpeg';
import casm from '../assets/images/casimir.jpeg.jpg'

const Staffs = () => {
  return (
    <div className="general bg-slate-950 flex flex-col lg:flex-row justify-center items-center space-y-8 lg:space-y-0 lg:space-x-8 p-2 ">
      
      <div className="manager bg-slate-950 p-5 text-center flex flex-col items-center space-y-4 rounded-lg ">
        <img src={manager} alt="manager-img" className="w-96 h-72 lg:h-96 rounded-lg transform transition-transform duration-300 ease-in-out hover:scale-110" />
        <div className="text-center">
          <p className="text-white text-lg font-semibold">Chloé Barnett</p>
          <p className="text-white text-sm">Operations Manager</p>
        </div>
      </div>
      
      
      <div className="manager bg-slate-950 p-5 text-center flex flex-col items-center space-y-4 rounded-lg ">
        <img src={head} alt="Head-of-Investigations-img" className="w-96 h-72 lg:h-96 rounded-lg transform transition-transform duration-300 ease-in-out hover:scale-110" />
        <div className="text-center">
          <p className="text-white text-lg font-semibold">Chaoxiang Wei</p>
          <p className="text-white text-sm">Head of Investigations</p>
        </div>
      </div>
      
      
      <div className="manager bg-slate-950 p-5 text-center flex flex-col items-center space-y-4 rounded-lg ">
        <img src={casm} alt="Technical-Analyst-img" className="w-96 h-72 lg:h-96 rounded-lg transform transition-transform duration-300 ease-in-out hover:scale-110" />
        <div className="text-center">
          <p className="text-white text-lg font-semibold">Casimir Levi</p>
          <p className="text-white text-sm">Technical Analyst</p>
        </div>
      </div>
    </div>
  );
};

export default Staffs;
