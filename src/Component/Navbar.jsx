import { useState } from "react";
import logo from "../assets/runilogo.png";
import rightlogo from "../assets/HeroSection/btn-right.png";
import leftlogo from "../assets/HeroSection/btn-left.png";

const menuItems = [
  { name: "HOME", id: "home" },
  { name: "RUNI STORY", id: "runi-story" },
  { name: "TOKENOMICS", id: "tokenomics" },
  { name: "HOW TO BUY", id: "how-to-buy" },
  { name: "USE CASES", id: "use-cases" },
  { name: "ROADMAP", id: "roadmap" },
  { name: "CONTACT US", id: "contact-us" },
];

const Navbar = () => {
  const [active, setActive] = useState("HOME");
  const [open, setOpen] = useState(false);

  return (
    <div className="absolute top-0 left-0 w-full z-50  px-4 xl:px-20  md:px-10 py-4">
      
      <div className="flex items-center justify-between">

        {/* 🔥 LEFT LOGO */}
        <img
          src={logo}
          alt="logo"
          className="h-10 md:h-10 object-contain"
        />

        {/* 🔥 DESKTOP RIGHT SIDE */}
        <div className="hidden lg:flex items-center gap-4 ">

          {/* MENU */}
        <ul className="flex items-center gap-6 md:gap-4 font-feast text-[16px] xl:text-[20px]">
  {menuItems.map((item) => (
    <li
      key={item.name}
      onClick={() => {
        setActive(item.name);

        document.getElementById(item.id)?.scrollIntoView({
          behavior: "smooth",
        });
      }}
      className="relative cursor-pointer"
    >
      <span
        className={`
          inline-block transition-all duration-300 tracking-wider
          ${active === item.name ? "active-link" : "text-white"}
          hover-link
        `}
      >
        {item.name}
      </span>
    </li>
  ))}
</ul>

          {/* 🔥 BUTTON */}
     <div className="relative inline-block group">

  {/* BUTTON */}
  <button
    className="
      relative z-20 overflow-hidden
      flex items-center gap-2
      px-4 py-2 pr-6
      text-white
      font-murder
      text-2xl
      bg-transparent
      transition-all duration-500
      hover:text-black
    "
  >

    {/* 🔥 HOVER BACKGROUND */}
    <span
      className="
        absolute inset-0
        bg-[#88FF60]
        scale-x-0
        origin-left
        transition-transform duration-500 ease-out
        group-hover:scale-x-100
        z-0
      "
    />

    {/* 🔥 SVG GRUNGE BORDER */}
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-20"
      viewBox="0 0 260 64"
      preserveAspectRatio="none"
    >
      <defs>
        <filter id="roughBorder">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            seed="2"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="3"
          />
        </filter>
      </defs>

      {/* MAIN BORDER */}
      <rect
        x="3"
        y="3"
        width="254"
        height="58"
        rx="4"
        fill="none"
        stroke="#88FF60"
        strokeWidth="3"
        filter="url(#roughBorder)"
      />

      {/* GLOW BORDER */}
      <rect
        x="3"
        y="3"
        width="254"
        height="58"
        rx="4"
        fill="none"
        stroke="#88FF60"
        strokeWidth="1"
        opacity="0.5"
        filter="url(#roughBorder)"
      />
    </svg>

    {/* LEFT ICON */}
    <img
      src={leftlogo}
      alt="icon"
      className="
        h-8 w-8 z-30 object-contain
        transition-transform duration-300
        group-hover:rotate-12 group-hover:scale-110
      "
    />

    {/* TEXT */}
    <span className="z-30">
      JOIN COMMUNITY
    </span>
  </button>

  {/* RIGHT FLOATING IMAGE */}
  <img
    src={rightlogo}
    alt=""
    className="
      absolute right-[-40px] top-[-16px]
      w-16 h-20 
      z-30
      pointer-events-none
      transition-transform duration-500
      group-hover:translate-x-1 group-hover:-translate-y-1
    "
  />

</div>

          
        </div>

        {/* 🔥 MOBILE BUTTON */}
        <div
          className="lg:hidden text-white text-3xl cursor-pointer transition-transform duration-300"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </div>

      </div>

      {/* 🔥 MOBILE MENU */}
      {open && (
        <div className="absolute top-full left-0 w-full bg-black/90 backdrop-blur-md p-6 flex flex-col gap-5 lg:hidden">

      {menuItems.map((item) => (
  <div
    key={item.name}
    onClick={() => {
      setActive(item.name);
      setOpen(false);

      document.getElementById(item.id)?.scrollIntoView({
        behavior: "smooth",
      });
    }}
    className={`
      text-lg font-feast cursor-pointer
      ${active === item.name ? "gradient-text" : "text-white"}
      hover-gradient
    `}
  >
    {item.name}
  </div>
))}

          {/* MOBILE BUTTON */}
          <div className="relative inline-block w-full mt-4">
            <button className="
              relative z-20
              w-full
              flex items-center justify-center gap-2
              px-4 py-3
              text-white
              font-murder
              text-lg
              bg-transparent
              transition-all duration-300
            ">

              {/* 🔥 SVG GRUNGE BORDER */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                viewBox="0 0 260 64"
                preserveAspectRatio="none"
              >
                <defs>
                  <filter id="roughBorderMobile">
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.8"
                      numOctaves="3"
                      seed="2"
                      result="noise"
                    />
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="noise"
                      scale="3"
                    />
                  </filter>
                </defs>

                {/* MAIN BORDER */}
                <rect
                  x="3"
                  y="3"
                  width="254"
                  height="58"
                  rx="4"
                  fill="none"
                  stroke="#88FF60"
                  strokeWidth="3"
                  filter="url(#roughBorderMobile)"
                />

                {/* GLOW BORDER */}
                <rect
                  x="3"
                  y="3"
                  width="254"
                  height="58"
                  rx="4"
                  fill="none"
                  stroke="#88FF60"
                  strokeWidth="1"
                  opacity="0.5"
                  filter="url(#roughBorderMobile)"
                />
              </svg>

              {/* LEFT ICON */}
              <img
                src={leftlogo}
                alt="icon"
                className="h-6 w-6 z-10 object-contain"
              />

              {/* TEXT */}
              <span className="z-10">JOIN COMMUNITY</span>
            </button>
          </div>

        </div>
      )}
    </div>
  );
};

export default Navbar;