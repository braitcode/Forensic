// import React from "react";
// import { Link } from "react-router-dom";
// import banner from "../../assets/images/hero.png";
// import { IoMdArrowDropright } from "react-icons/io";
// import LearnM from "../LearnM";

// const Hero = () => {
//   return (
//     <div className="w-full mx-auto md:mt-0 pt-16 ">
//       <div className="w-full relative h-[380px] md:h-[450px] lg:h-screen lg:max-h-[100vh] bg-primary-400 overflow-hidden">
//         <img
//           src={banner}
//           alt="hero-banner"
//           className="w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-primary-400/70 text-white animate-fadeInDrop2">
//           <h1 className="text-white text-center lg:max-w-[88%] 2xl:max-w-[80%] px-4 font-semibold font-grotesk text-2xl lg:text-4xl">
//             Cryptocurrency Recovery Intelligence and Cybercrime Investigation
//           </h1>
//           <h2 className="text-white font-semibold font-grotesk text-md lg:text-2xl py-4">
//             Telephone: +1 (581) 742-3279
//           </h2>
//           <div className="w-full flex justify-center  py-3">
//             <Link
//               to="/contact"
//               className="w-[120px] lg:w-40 p-2 lg:p-3 flex justify-center items-center bg-green-300 text-center font-semibold font-grotesk hover:bg-blue-300 text-primary-400"
//             >
//               CONTACT{" "}
//               <IoMdArrowDropright className="ms-3 text-2xl text-primary-400" />
//             </Link>
//           </div>
//           <div className="w-10/12 mx-autobg-transparent mt-16">
//             <LearnM />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Hero;

// Hero.jsx
import React from "react";
import { Link } from "react-router-dom";
import banner from "../../assets/images/hero.png";
import { IoMdArrowDropright } from "react-icons/io";
import LearnM from "../LearnM";

const Hero = () => {
  return (
    <div className="w-full mx-auto md:mt-0 pt-16">
      {/* Adjust height for mobile vs larger screens */}
      <div className="w-full relative h-[380px] md:h-[450px] lg:h-screen bg-primary-400">
        <img
          src={banner}
          alt="hero-banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-primary-400/70 text-white animate-fadeInDrop2">
          <h1 className="text-white text-center lg:max-w-[88%] 2xl:max-w-[80%] px-4 font-semibold font-grotesk text-2xl lg:text-4xl">
            Cryptocurrency Recovery Intelligence and Cybercrime Investigation
          </h1>
          <h2 className="text-white font-semibold font-grotesk text-md lg:text-2xl py-4">
            Telephone: +1 (581) 742-3279
          </h2>
          <div className="w-full flex justify-center py-6">
            <Link
              to="/contact"
              className="w-[120px] lg:w-40 p-2 lg:p-3 flex justify-center items-center bg-green-300 text-center font-semibold font-grotesk hover:bg-blue-300 text-primary-400"
            >
              CONTACT{" "}
              <IoMdArrowDropright className="ms-3 text-2xl text-primary-400" />
            </Link>
          </div>
          <div className="hidden lg:block w-10/12 mx-auto bg-transparent mt-16">
            <LearnM />
          </div>
        </div>
        
      </div>
      <div className="lg:hidden w-10/12 mx-auto bg-transparent mt-16">
            <LearnM />
          </div>
    </div>
  );
};

export default Hero;
