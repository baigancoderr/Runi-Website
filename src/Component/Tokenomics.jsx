import React from "react";
import mainImg from "../assets/tokenomics/main.png";
import leftZombie from "../assets/tokenomics/left.png";
import boxImg1 from "../assets/tokenomics/box1.png";
import boxImg2 from "../assets/tokenomics/box2.png";
import boxImg3 from "../assets/tokenomics/box3.png";
import boxImg4 from "../assets/tokenomics/box4.png";

const Tokenomics = () => {
  return (
    <section id="tokenomics" className=" text-white py-4 md:py-8 lg:py-12 xl:py-20 px-4 md:px-6 lg:px-10 xl:px-20 relative">

      {/* HEADING */}
      <h2 className="text-center text-4xl md:text-5xl font-feast mb-8 lg:mb-16 tracking-widest">
        <span className="text-[#FF0000] stroke-strong">TOKENO</span>
        <span className="text-white">MICS</span>
      </h2>

      {/* LEFT BIG ZOMBIE — hidden on mobile */}
      <img
        src={leftZombie}
        alt=""
        className="hidden lg:block absolute top-[70%] left-[3%] xl:left-[10%] bottom-10 w-[200px] md:w-[300px] lg:w-[400px] xl:w-[550px] opacity-90 scale-x-[-1]"
      />

      {/* DESKTOP: main image + legend side by side */}
      <div className="hidden lg:flex relative justify-center pr-1 md:pr-20 lg:pr-30 xl:pr-40">
        <img src={mainImg} alt="" className="w-[300px] md:w-[600px] lg:w-[800px] xl:w-[1000px]" />

        {/* RIGHT LEGEND */}
        <div className="absolute right-[3%] lg:right-[8%] top-[40px] flex flex-col gap-3 bg-black">
          {[
            { label: "COMMUNITY", value: "40%", color: "#FF0000" },
            { label: "LIQUIDITY",  value: "20%", color: "#6B6B6B" },
            { label: "INVESTORS",  value: "30%", color: "#8A8A8A" },
            { label: "BURN",       value: "3%",  color: "#00FF2A" },
            { label: "TEAM",       value: "5%",  color: "#0A7F1F" },
            { label: "CHARITY",    value: "2%",  color: "linear-gradient(to bottom, red, green)" },
            { label: "UTILITY",    value: "10%", color: "#00C853" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-4 h-4" style={{ background: item.color }}></div>
              <p className="font-feast text-xl tracking-widest">
                <span className="text-[#FF0000]">{item.label}</span>
                {"    "}
                <span className="text-white">- {item.value}</span>
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* MOBILE: main image */}
      <div className="flex lg:hidden justify-center mb-6">
        <img src={mainImg} alt="" className="w-full" />
      </div>

      {/* MOBILE: legend stacked */}
      <div className="flex lg:hidden flex-col items-center gap-3 mb-10 px-4">
        {[
          { label: "COMMUNITY", value: "40%", color: "#FF0000",  fid: "mLeg0" },
          { label: "LIQUIDITY",  value: "20%", color: "#6B6B6B", fid: "mLeg1" },
          { label: "INVESTORS",  value: "30%", color: "#8A8A8A", fid: "mLeg2" },
          { label: "BURN",       value: "3%",  color: "#00FF2A", fid: "mLeg3" },
          { label: "TEAM",       value: "5%",  color: "#0A7F1F", fid: "mLeg4" },
          { label: "CHARITY",    value: "2%",  color: "linear-gradient(to bottom, red, green)", fid: "mLeg5" },
          { label: "UTILITY",    value: "10%", color: "#00C853", fid: "mLeg6" },
        ].map((item) => (
          <div key={item.fid} className="relative w-full max-w-[320px]">
            {/* grunge border */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-20"
              viewBox="0 0 300 60"
              preserveAspectRatio="none"
              style={{ overflow: "visible" }}
            >
              <defs>
                <filter id={item.fid}>
                  <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="2" result="noise" />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" />
                </filter>
              </defs>
              <rect x="2" y="2" width="296" height="56" fill="none" stroke="#FF0000" strokeWidth="3" filter={`url(#${item.fid})`} />
              <rect x="2" y="2" width="296" height="56" fill="none" stroke="#FF0000" strokeWidth="1" opacity="0.4" filter={`url(#${item.fid})`} />
            </svg>

            {/* content */}
            <div className="relative z-10 px-4 py-3 bg-[linear-gradient(180deg,_#000000_0%,_#1E1E1E_100%)] flex items-center gap-3">
              <div className="w-4 h-4 shrink-0" style={{ background: item.color }}></div>
              <div className="flex items-center gap-2 font-feast text-base tracking-widest">
                <span className="text-[#FF0000] w-[120px]">{item.label}</span>
                <span className="text-white">- {item.value}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP: absolute info boxes */}
      <div className="hidden lg:block relative w-full max-w-5xl mx-auto mt-20 h-[400px] ">
        <InfoBox label="TOKEN NAME" value="RUNI" img={boxImg1}
          position="left-[5%] top-[-20%] xl:left-[10%]"
          filterId="roughBorderBox1" imgStyle="w-24 -top-24 right-[30px]" />
        <InfoBox label="NETWORK" value="BNB Smart Chain (BEP-20)" img={boxImg2}
          position="left-[20%] xl:left-[35%] top-[8%]"
          filterId="roughBorderBox2" imgStyle="w-20 xl:w-30 -top-24 xl:-top-34 right-[25px]" />
        <InfoBox label="SYMBOL" value="RUNI" img={boxImg3}
          position="right-[25%] xl:right-[10%] top-[37%]"
          filterId="roughBorderBox3" imgStyle="w-24 -top-19 right-[15px]" />
        <InfoBox label="TYPE" value="Meme + Utility Token" img={boxImg4}
          position="right-[5%] xl:right-[-15%] top-[65%]"
          filterId="roughBorderBox4" imgStyle="w-30 xl:w-50 -top-38 xl:-top-63 right-[10px]" />
      </div>

      {/* MOBILE: stacked info boxes, no overflow images */}
      <div className="flex lg:hidden flex-col gap-4 mt-4">
        {[
          { label: "TOKEN NAME", value: "RUNI",                    filterId: "mRoughBox1" },
          { label: "NETWORK",    value: "BNB Smart Chain (BEP-20)", filterId: "mRoughBox2" },
          { label: "SYMBOL",     value: "RUNI",                     filterId: "mRoughBox3" },
          { label: "TYPE",       value: "Meme + Utility Token",    filterId: "mRoughBox4" },
        ].map((box) => (
          <MobileInfoBox key={box.filterId} label={box.label} value={box.value} filterId={box.filterId} />
        ))}
      </div>

    </section>
  );
};

export default Tokenomics;

/* ── Desktop InfoBox ── */
const InfoBox = ({ label, value, img, position, filterId, imgStyle }) => {
  return (
    <div className={`absolute ${position} w-[400px] `}>
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-20"
        viewBox="0 0 300 120"
        preserveAspectRatio="none"
        style={{ overflow: "visible" }}
      >
        <defs>
          <filter id={filterId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" />
          </filter>
        </defs>
        <rect x="2" y="2" width="296" height="116" fill="none" stroke="#FF0000" strokeWidth="3" filter={`url(#${filterId})`} />
        <rect x="2" y="2" width="296" height="116" fill="none" stroke="#FF0000" strokeWidth="1" opacity="0.4" filter={`url(#${filterId})`} />
      </svg>

      <div className="relative z-10 px-4 py-3 bg-[linear-gradient(180deg,_#000000_0%,_#1E1E1E_100%)]">
        <div className="flex items-center justify-between">
          <p className="font-feast text-center text-xl text-white tracking-widest">{label}</p>
          <div className="w-[1px] h-10 bg-red-600 mx-3"></div>
          <p className="font-murder text-3xl text-[#FF0000] text-center">{value}</p>
        </div>
        <img src={img} alt="" className={`absolute pointer-events-none ${imgStyle}`} />
      </div>
    </div>
  );
};

/* ── Mobile InfoBox (no overflow image) ── */
const MobileInfoBox = ({ label, value, filterId }) => {
  return (
    <div className="relative w-full">
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-20"
        viewBox="0 0 300 80"
        preserveAspectRatio="none"
        style={{ overflow: "visible" }}
      >
        <defs>
          <filter id={filterId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" />
          </filter>
        </defs>
        <rect x="2" y="2" width="296" height="76" fill="none" stroke="#FF0000" strokeWidth="3" filter={`url(#${filterId})`} />
        <rect x="2" y="2" width="296" height="76" fill="none" stroke="#FF0000" strokeWidth="1" opacity="0.4" filter={`url(#${filterId})`} />
      </svg>

      <div className="relative z-10 px-4 py-4 bg-[linear-gradient(180deg,_#000000_0%,_#1E1E1E_100%)]">
        <div className="flex items-center justify-between">
          <p className="font-feast text-lg text-white tracking-widest">{label}</p>
          <div className="w-[1px] h-8 bg-red-600 mx-3"></div>
          <p className="font-murder text-2xl text-[#FF0000]">{value}</p>
        </div>
      </div>
    </div>
  );
};
