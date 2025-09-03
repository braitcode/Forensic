// import React from 'react';
// import img18 from '../assets/images/image18.jpg';
// import img16 from '../assets/images/image16.jpg';

// const WhoWeAre = () => {
//   return (
//     <div className="general p-5 overflow-hidden bg-black lg:flex gap-10"> 
//     {/* left side */}
//       <div className="lg:flex">
//          <div className="flex items-center">
//          <img src={img18} alt="Image 18" className="w-[350px] relative lg:left-14 lg:w-[450px] h-[300px] mb-5 flex items-center justify-center" />
//          </div>
//         <div>
//         <img src={img16} alt="Image 16" className="w-[350px] h-auto mb-5" />
//         </div>
//       </div>
//       {/* right side  */}
//       <div className="">
//         <div>
//         <h1 className="text-5xl font-bold text-white mb-5">Who We Are</h1>
//         </div>
//         <div>
//         <p className="text-lg text-white mb-5">Forensic Funds Recovery is a licensed private investigation agency that specialises in comprehensive asset searches and investigations of complex frauds and financial crimes including cryptocurrency.</p>
//         </div>
//        <div>
//        <p className="text-lg text-white mb-5">The firm was founded in 2016 and is based in Canada. We work with law firms, corporations, government agencies and private clients throughout Canada and internationally.</p>
//        </div>
//        <div className="text-lg text-white mb-5">
//         <p>Although Forensic Funds Recovery is a relatively new organisation, the people behind it are not. The company was established purposefully to act as a formal, commercial arm of an intelligence organisation. As such, our primary focus is cyber-fraud (including financial, romance & online dating scams), website forensics, due diligence background checks, cyber-bullying and skip tracing. We use advanced open source intelligence (OSINT) techniques to gain results that others can’t.</p>
//        </div>
//        <div className="text-lg text-white mb-5">
//         <p>Absolute transparency, strict confidentiality, vision and understanding underpin the foundation of our organisation.</p>
//        </div>
//       </div>
 
//     </div>
//   );
// }

// export default WhoWeAre;
















import React from 'react';
import img18 from '../assets/images/image18.jpg';
import img16 from '../assets/images/image16.jpg';

const WhoWeAre = () => {
  return (
    <div className="p-5 overflow-hidden bg-slate-950 max-w border-none lg:flex lg:gap-10 "> 
      {/* left side */}
      <div className="lg:w-1/2 lg:flex  items-center lg:items-start gap-5">
        <div className="flex items-center relative lg:top-20">
          <img 
            src={img18} 
            alt="Image 18" 
            className="w-[350px] relative lg:left-14 lg:w-[450px] h-[300px] mb-5" 
          />
        </div>
        <div>
          <img 
            src={img16} 
            alt="Image 16" 
            className="w-[350px] lg:w-[450px] h-auto mb-5" 
          />
        </div>
      </div>

      {/* right side */}
      <div className="lg:w-1/2 text-white space-y-5">
        <h1 className="text-5xl font-bold mb-5 font-grotesk">Who We Are</h1>
        <p className="text-lg mb-5 font-grotesk">
          Forensic Funds Recovery is a licensed private investigation agency that specialises in comprehensive asset searches and investigations of complex frauds and financial crimes including cryptocurrency.
        </p>
        <p className="text-lg mb-5 font-grotesk">
          The firm was founded in 2016 and is based in Canada. We work with law firms, corporations, government agencies and private clients throughout Canada and internationally.
        </p>
        <p className="text-lg mb-5 font-grotesk">
          Although Forensic Funds Recovery is a relatively new organisation, the people behind it are not. The company was established purposefully to act as a formal, commercial arm of an intelligence organisation. As such, our primary focus is cyber-fraud (including financial, romance & online dating scams), website forensics, due diligence background checks, cyber-bullying and skip tracing. We use advanced open source intelligence (OSINT) techniques to gain results that others can’t.
        </p>
        <p className="text-lg mb-5 font-grotesk">
          Absolute transparency, strict confidentiality, vision and understanding underpin the foundation of our organisation.
        </p>
      </div>
    </div>
  );
}

export default WhoWeAre;
