import React from "react";
import zombie from "../assets/footer/last.png";
import icon from "../assets/footer/icon.png"; // small icon
import { FaTelegramPlane } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import leftlogo from "../assets/footer/icon1.png"; // small icon";
import HorrorBorder from "../utils/HorrorBorder";
const JoinSection = () => {
  return (
    <section id="contact-us" className="bg-black text-white  pt-4  px-2  md:px-4 relative overflow-hidden">

      {/* 🔴 TOP BOX */}
<HorrorBorder>
        {/* HEADING */}
           <h2 className="text-center text-4xl md:text-5xl font-feast mb-4 lg:mb-10 tracking-widest">

  {/* ROAD (Red + Strong Stroke) */}
  <span className="text-[#FFFFFF]  mr-3">
    JOIN THE
  </span>


  {/* MAP (White) */}
  <span className="text-[#FF0000] stroke-strong">
    RUNI ARMY
  </span>

</h2>

        {/* DESCRIPTION */}
        <p className="font-murder max-w-[760px] text-center mx-auto text-2xl md:text-3xl mb-6  md:mb-10 tracking-wide">
          Got questions? Want to collaborate? Ready to spread the infection?
         
          Connect and make it happen.
        </p>

  <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 lg:gap-16 mb-6">

  {/* 🔥 BUY RUNI */}
  <div className="relative inline-block">
    <button className="relative z-20 flex items-center gap-2 px-4 py-2 pr-6 text-white font-murder text-2xl bg-transparent">

      <svg
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
        viewBox="0 0 260 64"
        preserveAspectRatio="none"
      >
        <defs>
          <filter id="roughBorder2">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="2" result="noise"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3"/>
          </filter>
        </defs>

        <rect x="3" y="3" width="254" height="58" rx="4"
          fill="none" stroke="#FF2C2C" strokeWidth="3"
          filter="url(#roughBorder2)"
        />

        <rect x="3" y="3" width="254" height="58" rx="4"
          fill="none" stroke="#FF2C2C" strokeWidth="1"
          opacity="0.5"
          filter="url(#roughBorder2)"
        />
      </svg>

      <img src={leftlogo} alt="" className="h-8 w-8 md:h-10 md:w-10 z-10" />
      <span className="z-10 text-2xl md:text-3xl font-feast tracking-wide">BUY RUNI</span>
    </button>
  </div>

  {/* ❌ X GROUP */}
 <div className="group flex items-center gap-3 cursor-pointer">
  
  <FaXTwitter
    className="
      text-white text-3xl md:text-5xl
      transition-all duration-300
      group-hover:text-[#88FF60]
      group-hover:-translate-y-1
    "
  />

  <p
    className="
      relative
      font-feast
      text-[#FF0000]
      stroke-strong
      text-2xl md:text-3xl
      transition-all duration-300
      group-hover:text-[#88FF60]
      group-hover:-translate-y-1
      
      after:content-['']
      after:absolute
      after:left-0
      after:-bottom-1
      after:w-0
      after:h-[2px]
      after:bg-[#FF0000]
      after:transition-all
      after:duration-300
      
      
      group-hover:after:w-full
    "
  >
    FOLLOW US ON
  </p>

</div>

  {/* ✈️ TELEGRAM GROUP */}
 <div className="group flex items-center gap-3 cursor-pointer">

  <FaTelegramPlane
    className="
      text-white text-3xl md:text-5xl
      transition-all duration-300
      group-hover:text-[#88FF60]
      group-hover:-translate-y-1
    "
  />

  <p
    className="
      relative
      font-feast
      text-[#FF0000]
      stroke-strong
      text-2xl md:text-3xl
      tracking-wide
      transition-all duration-300
      group-hover:text-[#88FF60]
      group-hover:-translate-y-1

      after:content-['']
      after:absolute
      after:left-0
      after:-bottom-1
      after:w-0
      after:h-[2px]
      after:bg-[#FF0000]
      after:transition-all
      after:duration-300

      group-hover:after:w-full
    "
  >
    JOIN TELEGRAM
  </p>

</div>

</div>
{/* 👇 DON'T JUST WATCH SECTION */}
<div className="w-full max-w-[450px] mx-auto mt-10 flex justify-center">
  <div className="flex items-center gap-3">

    {/* SMALL ICON */}
    <img src={icon} alt="" className="h-10 w-10 md:h-20 md:w-20" />

    {/* TEXT */}
    <p className="font-murder text-xl md:text-4xl tracking-wide">
      <span className="text-[#FF0000]">DON'T JUST WATCH THE APOCALYPSE,</span>{" "}
      <span className="text-white">BE PART OF IT</span>
    </p>

  </div>
</div>


      
      </HorrorBorder>

      {/* 🔥 BOTTOM SECTION */}
      <div className="w-full max-w-[1100px] mx-auto mt-4 flex flex-col lg:flex-row items-center justify-center gap-4 md:gap-10">

        {/* ZOMBIE IMAGE */}
       <img
  src={zombie}
  alt=""
  className="max-w-[250px] lg:max-w-[400px] scale-x-[-1]"
/>

        {/* TEXT */}
        <h2 className="font-feast text-3xl md:text-6xl text-center lg:text-left leading-tight">
          RUNI <span className="text-[#FF0000] stroke-strong">IS COMING...</span>
          ARE YOU <span className="text-[#FF0000] stroke-strong">READY?</span>
        </h2>
      </div>
    </section>
  );
};

export default JoinSection;