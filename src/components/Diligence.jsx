import Banner from '../assets/images/hero.png';
import Scope from './Scope';

const Diligence = () => {
  return (
   <div>
     <div
      className="w-full relative h-[500px] md:h-[450px] lg:h-[1200px] lg:max-h-[100vh] bg-cover bg-center"
      style={{ backgroundImage: `url(${Banner})` }}
    >
      {/* Overlay to reduce image brightness */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Text content overlay */}
      <div className="absolute inset-0 flex flex-col gap-5 justify-center items-center text-center text-white animate-fadeInDrop2 opacity-100">
        <h1 className="text-white text-center lg:max-w-[88%] 2xl:max-w-[80%] px-4 font-semibold font-grotesk text-2xl lg:text-4xl">
          <div className="border-none relative  lg:top-10">
            <div>
              <h2 className="text-4xl lg:text-8xl py-5">Due Diligence</h2>
            </div>
            <div className="lg:text-start text-center font-medium">
              <div className="lg:w-[700px] w-[400px] mx-auto p-5 lg:p-0 text-center">
                <p>
                  Everything is important in our research. A thorough investigation is done on a company or individual, and includes examining the business, personal, and financial backgrounds; assets, litigation, contracts, performance, financials, goals, mission, clientele, and anything else that could pose a risk to a third party.
                </p>
              </div>
            </div>
          </div>
        </h1>
      </div>
    </div>
    <Scope/>
   </div>
  );
};

export default Diligence;
