import React from "react";

import zombieMain from "../assets/Story/main.png";
import zombieRight from "../assets/Story/right.png";
import handImg from "../assets/Story/hand.png";
import icon from "../assets/Story/icon.png";
import videoThumb from "../assets/Story/video.mp4";
import wow from "../assets/Story/wow.png";
import img1 from "../assets/Story/group.png";
import videoFrame from "../assets/Story/videosvg.svg";
import empty from "../assets/Story/empty.png"; // 👉 tumhara frame png

const RuniStory = () => {
  return (
    <section id="runi-story" className=" relative w-full min-h-screen  text-white px-3 md:px-6 xl:px-16 py-6  lg:py-12 xl:py-16">

      {/* BG IMAGE — desktop only */}
      <img
        src={zombieMain}
        alt=""
        className="hidden lg:block absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 w-[750px] opacity-30 pointer-events-none"
      />

      {/* ===================== MOBILE LAYOUT (lg se niche) ===================== */}
      <div className="flex lg:hidden flex-col gap-8">

        {/* 1. TITLE + DESC */}
        <div>
          <h2 className="font-feast text-4xl text-[#FF0000] stroke-strong tracking-widest text-center">
            RUNI <span className="text-white">STORY</span>
          </h2>
          <p className="mt-4 text-2xl font-murder">
            Every meme coin starts with hype… most of them die.{" "}
            <span className="text-[#FF0000]">But RUNI?</span>{" "}
            RUNI comes back. In a market full of short-lived trends, RUNI was created to solve the biggest problem in meme tokens—lack of long-term utility and sustainability.
          </p>
        </div>

        {/* 2. VISION ONLY (no hand) */}
        <div className="text-center">
          <h3 className="text-[#FF0000] font-murder text-4xl mb-4">
            THE VISION WAS SIMPLE
          </h3>
          <ul className="space-y-3 text-2xl font-murder tracking-wide">
            <li className="flex items-center justify-center gap-2">
              <img src={icon} alt="" className="w-8" />
              Build a meme coin that doesn't die
            </li>
            <li className="flex items-center justify-center gap-2">
              <img src={icon} alt="" className="w-8" />
              Create an ecosystem where users participate
            </li>
            <li className="flex items-center justify-center gap-2">
              <img src={icon} alt="" className="w-8" />
              Turn community into growth engine
            </li>
          </ul>
        </div>

        {/* 3. RIGHT IMAGE + VIDEO */}
        <div className="flex flex-col gap-6">
          <img
            src={zombieRight}
            alt=""
            className="w-full max-w-[400px] mx-auto"
          />
          <div className="relative">
            <video
              src={videoThumb}
              autoPlay
              loop
              muted
              className="w-full max-w-[450px] mx-auto border border-[#ff0000]"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/80 to-transparent">
              <p className="font-murder text-2xl text-center">
                Instead of <span className="text-[#FF0000]">passive holding</span>, users:
              </p>
              <div className="mt-2 flex justify-center">
                <img src={img1} alt="" className="w-50 object-contain" />
              </div>
              <p className="mt-2 text-xl font-murder text-center px-4">
                In <span className="text-[#FF0000]">RUNI</span>, you're not just an investor —
                you're a <span className="text-[#88FF60]">survivor</span>.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* ===================== DESKTOP LAYOUT (lg+) ===================== */}
      <div className="hidden lg:flex flex-row gap-10 relative z-10">

        {/* LEFT SIDE */}
        <div className="w-[60%] space-y-8">

          {/* TITLE + DESC */}
          <div>
            <h2 className="font-feast text-6xl text-[#FF0000] stroke-strong tracking-widest">
              RUNI <span className="text-white">STORY</span>
            </h2>
            <p className="mt-4 text-3xl max-w-xl font-murder">
              Every meme coin starts with hype…
              <br />most of them die.
              <br />
              <span className="text-[#FF0000]">But RUNI?</span>
              <br /> RUNI comes back.
              <br />
              In a market full of short-lived trends, RUNI was created to solve the biggest problem in meme tokens—lack of long-term utility and sustainability.
            </p>
          </div>

          {/* HAND + VISION */}
          <div className="flex flex-row items-center gap-6">
            <img src={handImg} alt="" className="w-[250px] shrink-0" />
            <div>
              <h3 className="text-[#FF0000] font-murder text-4xl mb-4">
                THE VISION WAS SIMPLE
              </h3>
              <ul className="space-y-3 text-3xl font-murder tracking-wide">
                <li className="flex items-center gap-2">
                  <img src={icon} alt="" className="w-10" />
                  Build a meme coin that doesn't die
                </li>
                <li className="flex items-center gap-2">
                  <img src={icon} alt="" className="w-10" />
                  Create an ecosystem where users participate
                </li>
                <li className="flex items-center gap-2">
                  <img src={icon} alt="" className="w-10" />
                  Turn community into growth engine
                </li>
              </ul>
            </div>
          </div>

          {/* RUNI BLENDS */}
         <div>
  <h3 className="text-[#FF0000] font-murder text-4xl mb-10 tracking-wider">
    RUNI BLENDS:
  </h3>

  <div className="flex gap-4 max-w-[550px]">

    {[
      { title: "INTERNET MEME CULTURE" },
      { title: "GAMIFICATION" },
      { title: "DECENTRALIZED FINANCE" },
    ].map((item, i) => (

      <div key={i} className="relative w-[140px]">

        {/* PNG FRAME BACKGROUND */}
        <img
          src={empty}   // 👉 tumhara frame png
          alt=""
          className="w-full"
        />

        {/* WOW IMAGE (TOP) */}
        <img
          src={wow}
          alt=""
          className="absolute top-6 left-1/2 -translate-x-1/2 w-[70px]"
        />

        {/* TEXT (BOTTOM) */}
        <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center text-white text-xl font-murder w-[80%]">
          {item.title}
        </p>

      </div>

    ))}

  </div>
</div>

        </div>

        {/* RIGHT SIDE */}
        <div className="w-[40%] flex flex-col gap-6">
          <img src={zombieRight} alt="" className="w-full max-w-[400px] mx-auto" />
         <div className="relative w-full max-w-[450px] mx-auto">

  {/* SVG BACKGROUND */}
  <img
    src={videoFrame}
    alt=""
    className="absolute inset-0 w-full h-full object-contain pointer-events-none z-0"
  />

  {/* VIDEO */}
  <video
    src={videoThumb}
    autoPlay
    loop
    muted
    className="relative z-10 w-full h-full object-contain p-6 opacity-30"
  />

  {/* OVERLAY */}
  <div className="absolute inset-0 z-20 flex flex-col justify-end p-4 bg-gradient-to-t from-black/80 to-transparent">
    <p className="font-murder text-2xl xl:text-4xl text-center">
      Instead of <span className="text-[#FF0000]">passive holding</span>, users:
    </p>

    <div className="mt-2 flex justify-center">
      <img src={img1} alt="" className="w-50 xl:w-90 object-contain" />
    </div>

    <p className="mt-2 text-2xl xl:text-3xl font-murder text-center px-10">
      In <span className="text-[#FF0000]">RUNI</span>, you're not just an investor —
      you're a <span className="text-[#88FF60]">survivor</span>.
    </p>
  </div>

</div>
        </div>

      </div>
    </section>
  );
};

export default RuniStory;
