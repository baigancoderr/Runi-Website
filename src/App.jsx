import { useEffect, useState } from "react";
import "./index.css";

import Navbar from "./Component/Navbar";
import Hero from "./Component/Hero";
import HowToBuy from "./Component/HowToBuy";
import Roadmap from "./Component/Roadmap";
import Usecase from "./Component/UseCases";
import RuniStory from "./Component/RuniStory";
import JoinSection from "./Component/JoinSection";
import Tokenomics from "./Component/Tokenomics";
import Loader from "./utils/Loader";

import leftSvg from "./assets/left.svg";
import rightSvg from "./assets/right.svg";

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    // fake loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);

  }, []);

  // 🔥 LOADER SCREEN
  if (loading) {
    return (
      <div className="w-full h-screen bg-black flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <Hero />

      {/* WRAPPER START */}
      <div className="relative">

        {/* LEFT SVG */}
        <img
          src={leftSvg}
          alt=""
          className="
            hidden lg:block 
            absolute left-[-10%] top-[-110px] 
            h-[108%] 
            object-cover 
            z-[0]
            pointer-events-none
          "
        />

        {/* CONTENT */}
        <RuniStory />
        <Tokenomics />
        <HowToBuy />
        <Roadmap />

      </div>
      {/* WRAPPER END */}

      <Usecase />
      <JoinSection />
    </>
  );
}

export default App;