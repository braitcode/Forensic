import React from 'react'
import { AiFillMessage } from "react-icons/ai";


const WhyChooseUs = () => {
  return (
    <div className="w-full px-4 bg-slate-950 border-none ">
        <div className="header p-5 font-light lg:font-semibold text-white-w-[350px] lg:w-[400px] h-[200px] text-5xl lg:text-5xl transform lg:scale-125 relative lg:left-16 ">
            <h1 className="text-white lg:mt-5">Why Choose SecureFunds Recovery (SFR)?</h1>
        </div>
        <div className="text-white p-5 lg:p-10 text-2xl">
    <ol className="p-5 list-decimal space-y-2 font-semibold">
        <li className="text-white">SecureFunds Recovery is a 100% open source intelligence-focused (OSINT) private investigation company. We are innovative and pioneers in the development of custom technology-based private investigation tools to increase our product capability.</li>

        <li>SecureFunds Recovery is driven by Founder and Director Anzhel Berhe who is an undisputed leader in the field of Canadian private intelligence and private investigation.</li>

        <li>SecureFunds Recovery has been structured with the same level professionalism, integrity and quality that clients expect from government and top-tier corporations; whilst maintaining its unique feel and customer service.</li>

        <li>SecureFunds Recovery works closely with clients to determine the most efficient method of investigation based on current intelligence. This in turn saves you money through correct targeting and investigative planning.</li>

        <li>SecureFunds Recovery understands your needs and guarantees the highest level of confidentiality.</li>

        <li>SecureFunds Recovery Private Investigators are highly trained in online investigation related techniques including; open source intelligence (OSINT), data mining and data analysis.</li>

        <li>SecureFunds Recovery takes client confidentiality to the next level. We store all client records on our encrypted cloud servers to protect personal information from hacking and identity theft.</li>

        <li>Our reporting is first-rate and used by other firms as the industry benchmark. We accurately describe the intelligence and evidence we collect due to our extensive combined law enforcement and intelligence background.</li>

        <li>SecureFunds Recovery has built several custom OSINT investigative tools to assist us with capturing the intelligence and evidence you require.</li>
    </ol>
</div>
<div className="flex items-center justify-center  ">
    <div className="text-yellow-50 cursor-pointer p-2">
    <AiFillMessage className="w-4 h-4 relative lg:top-0 top-0.5" />

    </div>
<div>
<button className="text-yellow-50 font-medium">
Contact Us for More Help
</button>
</div>
</div>

    </div>
  )
}

export default WhyChooseUs