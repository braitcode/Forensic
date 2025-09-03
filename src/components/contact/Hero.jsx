import React from "react";
import Banner from "../../assets/images/hero.png";
import Jumbotron from "../cards/Jumbotron";

const Hero = () => {
  return (
    <div className="w-full mx-auto md:mt-0 pt-16 ">
      <Jumbotron
       title = "Contact Us"
       description = "Have you been scammed? Do not hesitate to file a complaint to our investigations unit so we can help you dialogue with experts and begin your funds recovery process."
       backgroundImage= {Banner}
       overlayColor = "bg-primary-400/70"
       textColor = "text-white"
      />
    </div>
  );
};

export default Hero;
