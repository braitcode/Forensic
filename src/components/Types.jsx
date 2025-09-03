import React from 'react';
import del from '../assets/images/del.jpg';
import typing from '../assets/images/typein.jpg';
import { IoShieldHalfOutline } from "react-icons/io5";

const MyComponent = () => {
  return (
    <div className="general zmin-h-screen flex flex-col justify-center items-center p-5 lg:p-10 bg-slate-950">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full lg:py-10">
        <div className="general min-h-screen lg:w-[1393px] relative lg:right-8 w-full flex flex-col justify-center items-center p-5 lg:p-10 bg-slate-950 overflow-hidden mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full lg:py-10">

            <div className="first p-2 rounded-lg shadow-lg group h-full">
              <div className="image mb-5 overflow-hidden">
                <img 
                  src={del} 
                  alt="del" 
                  className="w-full h-auto rounded-lg transform transition-transform duration-300 ease-in-out group-hover:scale-110" 
                />
              </div>
              <div className="flex justify-center w-full hover:text-blue-200">
                <h2 className="text-2xl text-center text-white relative bottom-3 lg:bottom-0 hover:text-blue-200 font-grotesk">
                  INVESTMENT FRAUD & INVESTMENT SCAMS
                </h2>
              </div>
              <div>
                <p className="text-center text-white p-2 font-grotesk">
                  If you are considering an investment we can help you to determine if an investment opportunity
                  is potentially fraudulent based on hard evidence. If you have lost money to an investment
                  fraud including cryptocurrency scams, our recovery services are global and immediate. We
                  provide pre-deal due diligence, as well as investigative support for investors seeking to
                  recover funds from failed or fraudulent schemes.
                </p>
              </div>
              <div className="flex justify-center w-full p-1">
                <button className="w-full px-5 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700 transition uppercase text-green-300 cursor-pointer">
                 <span className="cursor-pointer font-grotesk"> Learn More</span>
                </button>
              </div>
            </div>

            {/* Second block */}
            <div className="second p-2 rounded-lg shadow-lg group h-full">
              <div className="image mb-5 overflow-hidden">
                <img 
                  src={typing} 
                  alt="img" 
                  className="w-full h-auto rounded-lg transform transition-transform duration-300 ease-in-out group-hover:scale-110" 
                />
              </div>
              <div className="flex justify-center w-full">
                <h2 className="text-2xl text-center text-white relative bottom-3 lg:bottom-0 hover:text-blue-200 font-grotesk">
                  BLOCKCHAIN FORENSICS
                </h2>
              </div>
              <div>
                <p className="text-center text-white p-2 font-grotesk">
                  Forensic Funds Recovery specializes in blockchain forensics, data science and transaction tracking. We have established partnerships with all leading vendors of professional blockchain forensics tools, and use a combination of on-chain and off-chain analytics and investigative techniques to trace and recover crypto assets. We leverage deep in-house experience as well as third-party expertise when warranted.
                </p>
              </div>
              <div className="flex justify-center w-full p-1">
                <button className="w-full px-5 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700 transition uppercase text-green-300 cursor-pointer">
                 <span className="cursor-pointer font-grotesk"> Learn More</span>
                </button>
              </div>
            </div>

            {/* Third block */}
            <div className="third p-2 rounded-lg shadow-lg group h-full">
              <div className="image mb-5 overflow-hidden">
                <img 
                  src={del} 
                  alt="del" 
                  className="w-full h-auto rounded-lg transform transition-transform duration-300 ease-in-out group-hover:scale-110" 
                />
              </div>
              <div className="flex justify-center w-full">
                <h2 className="text-2xl text-center text-white relative bottom-3 lg:bottom-0 hover:text-blue-200 font-grotesk">
                  ONLINE HARASSMENT & BLACKMAIL
                </h2>
              </div>
              <div>
                <p className="text-center text-white p-2 font-grotesk">
                  Online trolling can easily get out of hand and damage not only your business, but also your psychological well-being. Some misguided individuals with a grudge cannot just “let things go” and can turn your life into a waking nightmare. If cybercriminals are threatening you, your company or your loved ones with sensitive information or have compromised your security and are demanding payment, we are professionally trained to resolve your situation.
                </p>
              </div>
              <div className="flex justify-center w-full p-1">
                <button className="w-full px-5 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700 transition uppercase text-green-300 cursor-pointer">
                 <span className="cursor-pointer font-grotesk"> Learn More</span>
                </button>
              </div>
            </div>

            {/* Fourth block */}
            <div className="forth p-2 rounded-lg shadow-lg group h-full">
              <div className="image mb-5 overflow-hidden">
                <img 
                  src={typing} 
                  alt="typing" 
                  className="w-full h-auto rounded-lg transform transition-transform duration-300 ease-in-out group-hover:scale-110" 
                />
              </div>
              <div className="flex justify-center w-full">
                <h2 className="text-2xl text-center text-white relative bottom-3 lg:bottom-0 hover:text-blue-200 font-grotesk">
                  WEBSITE FORENSICS
                </h2>
              </div>
              <div>
                <p className="text-center text-white p-2 font-grotesk">
                  Whether it be to identify the owners of a website for cyber-fraud, or to identify who is responsible for breaching your intellectual property rights, Forensic Funds Recovery can help. Forensic Funds Recovery has years of experience with website forensics and all investigations are done in-house by our team of experts. We pull the website apart to determine what and who is responsible for its operation.
                </p>
              </div>
              <div className="flex justify-center w-full p-1">
                <button className="w-full px-5 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700 transition uppercase text-green-300 cursor-pointer">
                 <span className="cursor-pointer font-grotesk"> Learn More</span>
                </button>
              </div>
            </div>

          </div>
          <div className="flex justify-center items-center gap-3 mt-5 lg:mt-0">
            <div className="">
              <IoShieldHalfOutline className="text-yellow-50 h-6 w-6" />
            </div>
            <div>
              <p className="text-white uppercase text-yellow-50 font-semibold text-xs font-grotesk lg:text-sm">Get your custom Cyber Security Service</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyComponent;















// import React from 'react';
// import del from '../assets/images/del.jpg';
// import typing from '../assets/images/typein.jpg';
// import { IoShieldHalfOutline } from "react-icons/io5";

// const MyComponent = () => {
//   return (
//     <div className="general min-h-screen  flex flex-col justify-center items-center p-5 lg:p-10 bg-slate-950">
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full lg:py-10"> {/* Add padding to grid container */}

//           </div>
//           <div className="flex justify-center items-center gap-3 mt-5 lg:mt-0">
//             <div>
//               <IoShieldHalfOutline className="text-yellow-50 h-6 w-6" />
//             </div>
//             <div>
//               <p className="text-white uppercase text-yellow-50 font-semibold text-sm font-grotesk">Get your custom Cyber Security Service</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MyComponent;
























// import React from 'react';
// import del from '../assets/images/del.jpg';
// import typing from '../assets/images/typein.jpg';
// import { IoShieldHalfOutline } from "react-icons/io5";

// const MyComponent = () => {
//   return (
//     <div className="general min-h-screen flex flex-col justify-center items-center p-5 lg:p-10 bg-slate-950">
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full lg:py-10"> {/* Add padding to grid container */}
//         {/* Add your content here, e.g., images or text */}
//       </div>
      
//       <div className="flex justify-center items-center gap-3 mt-5 lg:mt-0">
//         <div>
//           <IoShieldHalfOutline className="text-yellow-50 h-6 w-6" />
//         </div>
//         <div>
//           <p className="text-white uppercase text-yellow-50 font-semibold text-sm font-grotesk">Get your custom Cyber Security Service</p>
//         </div>
//       </div>
//     </div> // <-- Properly close the top-level div here
//   );
// };

// export default MyComponent;
