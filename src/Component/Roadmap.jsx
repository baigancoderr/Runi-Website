import React, { useEffect, useState } from "react";
import zombie from "../assets/Roadmap/zoombie.png";

const roadmapData = [
  {
    phase: "PHASE 1",
    title: "OUTBREAK BEGINS",
    points: [
      "Token launch",
      "Pancakeswap listing",
      "Community building",
      "Initial marketing push",
    ],
  },
  {
    phase: "PHASE 2",
    title: "INFECTION SPREADS",
    points: [
      "Meme campaigns & viral growth",
      "Buyback activation",
      "Community contests & rewards",
      "First token burns",
    ],
  },
  {
    phase: "PHASE 3",
    title: "SURVIVAL MODE",
    points: [
      "Zombie P2E game development",
      "NFT ecosystem launch",
      "Strategic partnerships",
    ],
  },
  {
    phase: "PHASE 4",
    title: "DOMINATION",
    points: [
      "Metaverse integration",
      "DAO governance launch",
      "Global expansion",
      "Full ecosystem scaling",
    ],
  },
];

const Roadmap = () => {
  const [offsetY, setOffsetY] = useState(0);

  // 🔥 mouse move effect
  useEffect(() => {
  let target = 0;
  let current = 0;
  let rafId;

  const handleMouseMove = (e) => {
    const y = e.clientY;
    target = (y / window.innerHeight - 0.5) * 100;
  };

  const animate = () => {
    // smooth interpolation
    current += (target - current) * 0.1;
    setOffsetY(current);
    rafId = requestAnimationFrame(animate);
  };

  window.addEventListener("mousemove", handleMouseMove);
  animate();

  return () => {
    window.removeEventListener("mousemove", handleMouseMove);
    cancelAnimationFrame(rafId);
  };
}, []);

  return (
    <section id="roadmap" className=" text-white pt-6 md:pt-10 lg:pt-12 pb-2 md:pb-3 lg:pb-4 px-4 lg:px-10 xl:px-24 overflow-hidden">

      {/* 🔥 HEADING */}
<h2 className="text-center text-4xl md:text-5xl font-feast mb-8 lg:mb-16 tracking-widest ">

  {/* ROAD (Red + Strong Stroke) */}
  <span className="text-[#FF0000] stroke-strong">
    ROAD
  </span>

  {/* MAP (White) */}
  <span className="text-white">
    MAP
  </span>

</h2>

      <div className="relative">

        {/* 🔥 CENTER LINE */}
<svg
  className="hidden md:block absolute left-1/2 top-0 h-full w-[20px] -translate-x-1/2 pointer-events-none"
  viewBox="0 0 40 1000"
  preserveAspectRatio="none"
>
  <defs>
    <linearGradient id="centerGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#070707" />
      <stop offset="50%" stopColor="#380000" />
      <stop offset="100%" stopColor="#0E0E0E" />
    </linearGradient>

    <filter id="centerRough">
  <feTurbulence
    type="fractalNoise"
    baseFrequency="1.2"   /* 👈 zyada noise */
    numOctaves="4"        /* 👈 detail increase */
    seed="9"
    result="noise"
  />
  <feDisplacementMap
    in="SourceGraphic"
    in2="noise"
    scale="10"            /* 👈 strong distortion */
    xChannelSelector="R"
    yChannelSelector="G"
  />
</filter>
  </defs>

  {/* 🔥 SHAPE */}
  <path
    d="
      M 4 0
      L 36 0

      C 26 300 22 450 20 500
      C 22 550 26 700 36 1000

      L 4 1000

      C 14 700 18 550 20 500
      C 18 450 14 300 4 0
      Z
    "
    fill="url(#centerGradient)"
    filter="url(#centerRough)"
  />

  {/* 🔥 BORDER */}
  <path
    d="
      M 4 0
      L 36 0

      C 26 300 22 450 20 500
      C 22 550 26 700 36 1000

      L 4 1000

      C 14 700 18 550 20 500
      C 18 450 14 300 4 0
      Z
    "
    fill="none"
    stroke="#FF0000"
    strokeWidth="2"
    filter="url(#centerRough)"
  />
</svg>




        {/* 🔥 ZOMBIE CENTER */}
        <div
          className="hidden md:block absolute left-[53.8%] top-[40%] -translate-x-1/2 z-20"
          style={{ transform: `translate(-50%, calc(-50% + ${offsetY}px))` }}
        >
          <img src={zombie} alt="" className="w-24" />
        </div>

        {/* 🔥 GRID */}
        <div className="grid md:grid-cols-2 gap-10 bg-black">

          {roadmapData.map((item, index) => (
           <div
  key={index}
  className={`flex justify-center ${
    index % 2 === 0
      ? "lg:justify-start"
      : "lg:justify-end"
  }`}
>
              {/* CARD */}
              <div className="relative w-full max-w-lg">

                {/* 🔥 TOP + BOTTOM BORDER */}
             <svg
  className="absolute top-0 left-0 w-full h-[14px]"
  viewBox="0 0 1000 40"
  preserveAspectRatio="none"
>
  <defs>
    {/* 🔥 GRADIENT */}
    <linearGradient id="bloodGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#070707" />
      <stop offset="50%" stopColor="#380000" />
      <stop offset="100%" stopColor="#0E0E0E" />
    </linearGradient>

    {/* 🔥 GRUNGE FILTER */}
    <filter id="roughEdge">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.8"
        numOctaves="2"
        seed="2"
        result="noise"
      />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" />
    </filter>
  </defs>

  {/* FILL */}
  <rect
    x="0"
    y="5"
    width="1000"
    height="20"
    fill="url(#bloodGradient)"
    filter="url(#roughEdge)"
  />

  {/* BORDER */}
  <rect
    x="0"
    y="5"
    width="1000"
    height="20"
    fill="none"
    stroke="#FF0000"
    strokeWidth="2"
    filter="url(#roughEdge)"
  />
</svg>

{/* 🔻 BOTTOM */}
<svg
  className="absolute bottom-0 left-0 w-full h-[14px]"
  viewBox="0 0 1000 40"
  preserveAspectRatio="none"
>
  <use href="#bloodGradient" />
  <defs>
    <linearGradient id="bloodGradient2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#070707" />
      <stop offset="50%" stopColor="#380000" />
      <stop offset="100%" stopColor="#0E0E0E" />
    </linearGradient>

    <filter id="roughEdge2">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.8"
        numOctaves="2"
        seed="5"
        result="noise"
      />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" />
    </filter>
  </defs>

  <rect
    x="0"
    y="5"
    width="1000"
    height="20"
    fill="url(#bloodGradient2)"
    filter="url(#roughEdge2)"
  />

  <rect
    x="0"
    y="5"
    width="1000"
    height="20"
    fill="none"
    stroke="#FF0000"
    strokeWidth="2"
    filter="url(#roughEdge2)"
  />
</svg>

                {/* 🔥 CONTENT */}
               <div className="py-6 px-4">

  {/* 🔥 ONLY PHASE CENTER */}
  <h4 className="font-murder text-4xl md:text-6xl mb-2 text-center">
    <span className="text-[#FF0000]">
      {item.phase.split(" ")[0]}
    </span>{" "}
    <span className="text-white">
      {item.phase.split(" ")[1]}
    </span>
  </h4>

  {/* 🔥 TITLE (LEFT SAME) */}
  <h3 className="font-murder text-4xl md:text-5xl mb-3">
    {item.title}
  </h3>

  {/* 🔥 LIST (LEFT SAME) */}
  <ul className="space-y-1">
    {item.points.map((p, i) => (
      <li
        key={i}
        className="font-murder text-gray-300 text-2xl md:text-3xl"
      >
        • {p}
      </li>
    ))}
  </ul>

</div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Roadmap;