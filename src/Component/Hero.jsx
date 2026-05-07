// import React from "react";
import bgVideo from "../assets/HeroSection/bg-video.mp4"; 
import GrungeButton from "../Button/GrungeButton"
import skullLeft from "../assets/logo.png";
import skullRight from "../assets/HeroSection/btn-left.png";
import React, { useEffect, useState } from "react";

const Hero = () => {

  const fullText = "THE MEME THAT REFUSES TO DIE";

const [displayText, setDisplayText] = useState("");

useEffect(() => {
  let index = 0;

  const interval = setInterval(() => {
    setDisplayText(fullText.slice(0, index + 1));
    index++;

    if (index > fullText.length) {
      clearInterval(interval);
    }
  }, 70);

  return () => clearInterval(interval);
}, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">

      {/* 🎥 Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* 🔥 Overlay (dark effect for readability) */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/60 z-10"></div>

      {/* 🔥 Content */}
     <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-4 translate-y-10 xl:translate-y-30">

        {/* 🧠 Heading */}
      <h1 className="font-feast text-white text-[45px] lg:text-[70px] xl:text-[80px] leading-[45px] md:leading-[128px]">

  <span>
    {displayText.includes("THAT REFUSES")
      ? displayText.split("THAT REFUSES")[0]
      : displayText}
  </span>

  {displayText.includes("THAT REFUSES") && (
    <span
      className="px-3"
      style={{
        color: "#FF0000",
        WebkitTextStroke: "0.5px white",
      }}
    >
      THAT REFUSES
    </span>
  )}

  <span>
    {displayText.includes("THAT REFUSES")
      ? displayText.split("THAT REFUSES")[1]
      : ""}
  </span>

  {displayText !== fullText && (
  <span className="animate-pulse">|</span>
)}

</h1>

        {/* 📄 Description */}
        <p className="font-murder text-white text-2xl md:text-4xl !font-[200] leading-[100%] mt-4 md:mt-2 max-w-3xl">
          In a world where meme coins are born and buried overnight…
 RUNI rises again as a Zombie Ecosystem powered by infection, survival, and unstoppable community force.
          <br />
          <br />
          Infect the Market. Survive the Dip. Dominate the Future.
        </p>

        {/* 🚀 Buttons */}
       <div className="flex flex-col sm:flex-row gap-5 mt-10">

  <GrungeButton
    color="red"
    icon={<img src={skullLeft} alt="" className="w-8 h-8 object-contain" />}
  >
    BUY RUNI
  </GrungeButton>

  <GrungeButton
    color="green"
    icon={<img src={skullRight} alt="" className="w-8 h-8 object-contain" />}
  >
    JOIN COMMUNITY
  </GrungeButton>

</div>

        
      </div>
    </section>
  );
};

export default Hero;