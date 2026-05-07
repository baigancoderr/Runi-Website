import React from "react";
import zombie from "../assets/Howtobuy/right1.png"; 
import stepIcon from "../assets/Howtobuy/left.png"; 

const steps = [
  {
    title: "STEP 1: INSTALL WALLET",
    desc: "Download Metamask or Trust Wallet",
  },
  {
    title: "STEP 2: ADD BNB",
    desc: "Buy and transfer BNB to your wallet",
  },
  {
    title: "STEP 3: CONNECT TO PANCAKESWAP",
    desc: "Link your wallet securely",
  },
  {
    title: "STEP 4: SWAP",
    desc: "Exchange BNB → RUNI",
  },
  {
    title: "STEP 5: HOLD & EARN",
    desc: "Welcome to the Zombie Army",
  },
];

const HowToBuy = () => {
  return (
    <section id="how-to-buy" className="w-full bg-black text-white py-8 md:py-16 px-2 md:px-16 xl:px-24">

      {/* 🔥 HEADING */}
    <h2 className="text-center text-4xl md:text-5xl font-feast mb-6 md:mb-12 tracking-wider">
  
  {/* HOW TO (Red + White Stroke) */}
  <span className="text-[#FF0000] stroke-text">
    HOW TO
  </span>

  {" "}

  {/* BUY (White) */}
  <span className="text-white">
    BUY
  </span>

</h2>

      {/* 🔥 MAIN GRID */}
      <div className="grid lg:grid-cols-2 gap-10 items-center">

        {/* 🔥 LEFT BOX */}
        <div className="relative p-6 md:p-8 bg-black ">

          {/* SVG BORDER (same style as your button) */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 400 500"
            preserveAspectRatio="none"
          >
            <defs>
              <filter id="roughBorder2">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.9"
                  numOctaves="3"
                  seed="3"
                  result="noise"
                />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" />
              </filter>
            </defs>

            <rect
              x="4"
              y="4"
              width="392"
              height="492"
              fill="none"
              stroke="#FF0000"
              strokeWidth="3"
              filter="url(#roughBorder2)"
            />

            <rect
              x="4"
              y="4"
              width="392"
              height="492"
              fill="none"
              stroke="#FF0000"
              strokeWidth="1"
              opacity="0.4"
              filter="url(#roughBorder2)"
            />
          </svg>

          {/* 🔥 STEPS */}
          <div className="relative z-10 space-y-6">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-4 items-start">

                {/* ICON */}
                <img
                  src={stepIcon}
                  alt=""
                  className="w-10 h-10 md:w-14 md:h-16 mt-1 object-contain"
                />

                {/* TEXT */}
                <div>
                  <h3 className="font-murder text-[#FF0000] text-2xl md:text-4xl tracking-wide">
                    {step.title}
                  </h3>

                  <p className="font-murder text-2xl md:text-3xl text-gray-300">
                    {step.desc}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* 🔥 RIGHT IMAGE */}
   <div className="relative flex justify-center p-6 md:p-8 bg-black ">

  {/* 🔥 SAME GRUNGE BORDER */}
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none"
    viewBox="0 0 400 500"
    preserveAspectRatio="none"
  >
    <defs>
      <filter id="roughBorder3">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.9"
          numOctaves="3"
          seed="3"
          result="noise"
        />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" />
      </filter>
    </defs>

    <rect
      x="4"
      y="4"
      width="392"
      height="492"
      fill="none"
      stroke="#FF0000"
      strokeWidth="3"
      filter="url(#roughBorder3)"
    />

    <rect
      x="4"
      y="4"
      width="392"
      height="492"
      fill="none"
      stroke="#FF0000"
      strokeWidth="1"
      opacity="0.4"
      filter="url(#roughBorder3)"
    />
  </svg>

  {/* IMAGE */}
  <img
    src={zombie}
    alt="zombie"
    className="relative z-10 max-w-[250px] md:max-w-[375px] object-contain"
  />
</div>

      </div>
    </section>
  );
};

export default HowToBuy;