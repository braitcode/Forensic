// import React from 'react';
// import { IoMdArrowDropright } from "react-icons/io";
// import LearnM from './LearnM';

// const CView = () => {
//   return (
//     <div
//       className="general lg:p-11 p-7 flex flex-col bg-slate-950 bg-cover bg-center"
//       style={{ backgroundImage: "url('/images/hero.png')" }} // Updated path
//     >
//       <div className="relative mb-10">
//         <div className="top-carrier text-center mb-10 text-white">
//           <h1 className="font-semibold lg:text-4xl text-2xl">

//             Cryptocurrency Recovery Intelligence and Cybercrime <br /> Investigation

//             Cryptocurrency Recovery Intelligence and Cybercrime Investigation

//           </h1>
//         </div>

//         <div className="contact text-center mb-11 flex justify-center items-center">
//           <h1 className="text-white font-semibold lg:text-4xl text-xl">Telephone: +1 (217) 803-0163</h1>
//         </div>

//         <div className="button-container w-full flex justify-center mb-10">
//           <button className="p-4 w-44 bg-green-300 text-center font-semibold hover:bg-blue-300">CONTACT</button>
//           <IoMdArrowDropright className="relative right-11 top-[21px] text-2xl" />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default CView;
















import React from 'react';
import { IoMdArrowDropright } from "react-icons/io";

const CView = () => {
  return (
    <div
      className="general lg:p-11 p-7 flex flex-col bg-slate-950 bg-cover bg-center"
      style={{ backgroundImage: "url('/images/hero.png')" }} // Ensure this path is correct
    >
      <div className="relative mb-10">
        <div className="top-carrier text-center mb-10 text-white">
          <h1 className="font-semibold lg:text-4xl text-2xl">
            Cryptocurrency Recovery Intelligence and Cybercrime Investigation
            Cryptocurrency Recovery Intelligence and Cybercrime <br /> Investigation
          </h1>
        </div>

        <div className="contact text-center mb-11 flex justify-center items-center">
          <h1 className="text-white font-semibold lg:text-4xl text-xl">Telephone: +1 (217) 803-0163</h1>
        </div>

        <div className="button-container w-full flex justify-center mb-10">
          <button className="flex items-center p-4 w-44 bg-green-300 text-center font-semibold hover:bg-blue-300">
            CONTACT
            <IoMdArrowDropright className="ml-2 text-2xl" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default CView;
