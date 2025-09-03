import React from "react";
import Hero from "../components/home/Hero";
import CView from "../components/CView";
import WhatWeDo from "../components/WhatWeDo";
import Types from "../components/Types";
import WhoWeAre from "../components/WhoWeAre";
import Logo from '../components/Logo'


const Home = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-[80vh]">
        <Hero />
        <WhatWeDo />
        <Types />
        <WhoWeAre />
        {/* <Logo/> */}
    </div>
  );
};

export default Home;
