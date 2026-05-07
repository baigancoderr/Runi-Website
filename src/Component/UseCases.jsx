import React, { useEffect, useRef } from "react";
import zombie from "../assets/Usecase/CenterUse.png";

const data = [
  {
   title: ["ZOMBIE MEME", " ECONOMY"],
    desc: "RUNI turns memes into a powerful growth engine where users earn rewards through content creation and viral engagement.Community-driven raids on social platforms fuel organic visibility and expansion.",
    note: " In RUNI, virality isn't hype—it's value.",
  },
  {
     title: ["BUYBACK &", "PRICE SUPPORT"],
    desc: "RUNI turns memes into a powerful growth engine where users earn rewards through content creation and viral engagement.Community-driven raids on social platforms fuel organic visibility and expansion.",
    note: "A smart survival strategy built to protect and grow investor confidence.",
  },
  {
    title: ["ZOMBIE GAMING", "PROTOCOL"],
    desc: "RUNI introduces a Play-to-Earn zombie survival game where players earn tokens by completing missions.Users can kill zombies, progress through levels, and upgrade NFT-powered characters.",
    note: "  Play. Kill. Earn. Repeat the survival cycle.",
  },
  {
    title: ["NFT" , "ECOSYSTEM"],
    desc: "The ecosystem includes unique zombie NFTs such as characters, skins, and power-ups.These NFTs offer staking rewards, in-game advantages, and marketplace trading opportunities.",
    note: " Own your undead army and turn collectibles into earning assets.",
  },
  {
    title: ["COMMUNITY", "REWARDS"],
    desc: "RUNI rewards active participants through weekly contests, meme competitions, and engagement incentives.Airdrops are distributed to loyal holders and top contributors within the community.",
    note: "  The more you engage, the more you earn.",
  },
  {
    title: ["TOKEN", "BURN SYSTEM"],
    desc: "Regular token burns are executed to reduce circulating supply and increase scarcity.This deflationary mechanism is integrated with ecosystem activity and buyback strategies.",
    note: "  We burn supply so the value can rise.",
  },
  {
    title: ["FUTURE", "EXPANSION"],
    desc: "RUNI is expanding into a Zombie Metaverse, branded merchandise, and DAO governance.This long-term vision transforms RUNI into a multi-layered digital and cultural ecosystem.",
    note: "  This is not the end—it’s just the beginning.",
  },
];

const UseCases = () => {
  const outerRef = useRef(null);
  const svgRef = useRef(null);

  const drawJaggedBorder = () => {
    const box = outerRef.current;
    const svg = svgRef.current;
    if (!box || !svg) return;

    const W = box.offsetWidth;
    const H = box.offsetHeight;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

    const sw = 3;
    const jag = 8;
    const step = 28;
    const m = sw;

    const jaggedPath = (x1, y1, x2, y2, axis) => {
      let pts = [];
      if (axis === "h") {
        const dir = x2 > x1 ? 1 : -1;
        const len = Math.abs(x2 - x1);
        const steps = Math.max(2, Math.floor(len / step));
        pts.push([x1, y1]);
        for (let i = 1; i < steps; i++) {
          const t = i / steps;
          const x = x1 + dir * t * len;
          const offset = (i % 2 === 0 ? 1 : -1) * jag;
          pts.push([x, y1 + offset]);
        }
        pts.push([x2, y2]);
      } else {
        const dir = y2 > y1 ? 1 : -1;
        const len = Math.abs(y2 - y1);
        const steps = Math.max(2, Math.floor(len / step));
        pts.push([x1, y1]);
        for (let i = 1; i < steps; i++) {
          const t = i / steps;
          const y = y1 + dir * t * len;
          const offset = (i % 2 === 0 ? 1 : -1) * jag;
          pts.push([x1 + offset, y]);
        }
        pts.push([x2, y2]);
      }
      return pts
        .map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`))
        .join(" ");
    };

    const top    = jaggedPath(m, m, W - m, m, "h");
    const right  = jaggedPath(W - m, m, W - m, H - m, "v");
    const bottom = jaggedPath(W - m, H - m, m, H - m, "h");
    const left   = jaggedPath(m, H - m, m, m, "v");

    const fullPath = `${top} ${right.replace("M", "L")} ${bottom.replace("M", "L")} ${left.replace("M", "L")} Z`;

    svg.innerHTML = `<path d="${fullPath}" fill="none" stroke="#BC1616" stroke-width="${sw}" stroke-linejoin="round"/>`;
  };

  useEffect(() => {
    drawJaggedBorder();

    const observer = new ResizeObserver(() => drawJaggedBorder());
    if (outerRef.current) observer.observe(outerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="use-cases" className=" text-white py-4 px-2 md:px-10 xl:px-10 text-center">

      {/* ZOMBIE IMAGE */}
      <div className="flex justify-center mb-[-140px] relative z-0">
        <img src={zombie} alt="" className="w-70 md:w-100" />
      </div>

      {/* MAIN BOX */}
      <div className="relative bg-[#080808] max-w-7xl border border-[#BC1616]   mx-auto rounded-md md:rounded-2xl  overflow-hidden " ref={outerRef}>

        {/* SVG JAGGED BORDER */}
        

        {/* INNER CONTENT */}
        <div className="relative bg-[#080808] pt-10 md:pt-10   pb-4 md:pb-10 px-3 md:px-10 rounded-md md:rounded-2xl " style={{ zIndex: 2 }}>

          {/* HEADING */}
        <h2 className="text-center text-4xl md:text-5xl font-feast mb-8 lg:mb-16 tracking-widest">

  {/* ROAD (Red + Strong Stroke) */}
  <span className="text-[#FF0000] stroke-strong">
    USE
  </span>

  {/* MAP (White) */}
  <span className="text-white">
    CASES
  </span>

</h2>

          {/* GRID */}
        <div className="grid md:grid-cols-2 gap-6 text-left">
  {data.map((item, i) => {
    const isLast = i === data.length - 1;
    const isOdd = data.length % 2 !== 0;

    return (
      <div
        key={i}
        className={`
          w-full flex
          ${isOdd && isLast ? "md:col-span-2 justify-center" : ""}
        `}
      >
        {/* CARD */}
        <div className="max-w-[500px] w-full">

          {/* 🔥 DOT + TITLE CENTER */}
       <div className="flex items-left justify-left gap-2">

  {/* DOT */}
  <span className="text-white text-2xl">•</span>

  {/* TITLE */}
  <h3 className="font-feast text-lg md:text-3xl relative inline-block">

  <span className="block transform translate-y-[-2px] md:translate-y-[-4px]">
    {item.title[0]}{" "}
    <span className="text-[#FF0000]">
      {item.title[1]}
    </span>
  </span>

  {/* UNDERLINE */}
  <span className="absolute left-0 top-full mt-1 w-[60%] h-[2px] bg-[#FF0000] rotate-[-3deg] origin-left"></span>

</h3>

</div>

          {/* 🔥 DESCRIPTION */}
          <p className="font-murder text-2xl md:text-2xl mt-4  text-left">
            {item.desc}
          </p>

          {/* 🔥 NOTE */}
          <p
            className="font-murder text-xl md:text-2xl mt-3 text-left"
            style={{
              background:
                "linear-gradient(89.75deg, #FFFFFF 0.22%, #FF0000 70.05%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {item.note}
          </p>

        </div>
      </div>
    );
  })}
</div>

        </div>
      </div>

    </section>
  );
};

export default UseCases;