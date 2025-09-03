import React from 'react';
import Banner from '../assets/images/hero.png';

const UnderFault = () => {
  return (
    <div
      className="w-full relative lg:h-[900px] h-[1800px] border-t border-b border-slate-500 bg-cover bg-center"
      style={{ backgroundImage: `url(${Banner})` }}
    >
      {/* Overlay to reduce image brightness */}
      <div className="absolute inset-0 bg-black opacity-70"></div>

      <div className="absolute inset-0 flex flex-col gap-5 p-4 text-white lg:overflow-auto justify-center font-semibold">
        <h1 className="text-white font-semibold font-grotesk text-2xl lg:text-4xl lg:max-w-[85%] 2xl:max-w-[75%]">
          <div>
            <h2 className="text-4xl mb-4 text-center">IT'S NOT YOUR FAULT</h2>
          </div>
          <div className="text-lg lg:text-base space-y-5">
            <p className="lg:w-[1300px]">Trading in cryptocurrency is a lucrative and legitimate investment avenue for many people. The majority of people have had “get rich” stories passed down to them through the use of cryptocurrencies. But as the popularity of this kind of investing has grown, it has also drawn criminals from the organized crime world.</p>
            <p className="lg:w-[1300px]">The most common types of cryptocurrency scams guide people to invest using a broker’s assistance on the broker’s website. In turn, the broker acts as the agent of the investor, trading the cryptocurrencies on the investor’s behalf while the investor is also able to monitor the trading and withdraw a small amount of money.</p>
            <p className="lg:w-[1300px]">The trader websites appear to be legitimate, and it is difficult to tell whether or not they are fraudulent. Most likely, you will begin with a very small amount of either a few hundred dollars or a few thousand dollars. Payments will usually be sent after the first investment and the scammer will tell you that your investment did well and that you received a good return.</p>
            <p className="lg:w-[1300px]">If you have seen the kind of return you received with your first investment, you should consider investing a larger amount.</p>
            <p className="lg:w-[1300px]">Instead, you will be advised that the market fluctuates and that it is not yet the right time to exit your positions. Scammers encourage you to make even more investments.</p>
            <p className="lg:w-[1300px]">When cryptocurrency scams have made people hundreds of thousands of dollars in losses, we’ve helped them recoup their losses. But tracking these crooks can be difficult because they operate behind shell companies in numerous countries and jurisdictions, making it harder for law enforcement to pinpoint their locations.</p>
            <p className="lg:w-[1300px]">In order to help with investigations into such crimes, Forensic Funds Recovery is able to track down the culprits. Based on our investigation and evidence, law enforcement may be able to get your assets back.</p>
            <p className="lg:w-[1300px]">We do not only “file a complaint” on your behalf. We use our experience and extensive international network to track down and expose the individual or people who stole your money.</p>
            <p className="lg:w-[1300px]">Full transparency while providing the best chance of recovering your money are the hallmarks of Forensic Funds Recovery.</p>
          </div>
        </h1>
      </div>
    </div>
  );
};

export default UnderFault;
