const Loader = () => {
  return (
    <>
      <style>
        {`
          @keyframes rotation {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }

          @keyframes rotationBack {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(-360deg);
            }
          }
        `}
      </style>

      <div className="relative w-18 h-18 animate-[rotation_2s_linear_infinite] rounded-full border-[5px] border-white border-b-white border-r-white border-t-white border-l-white border-dotted">

        {/* INNER CIRCLE */}
        <div
          className="
            absolute inset-0 m-auto
            w-10 h-10
            rounded-full
            border-[5px]
            border-[#FF0000]
            border-dotted
            animate-[rotationBack_1s_linear_infinite]
          "
        />
      </div>
    </>
  );
};

export default Loader;