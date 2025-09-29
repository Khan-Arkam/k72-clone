import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[lausanne300] mt-110 lg:mt-0 pt-5 text-center">
      <div className="lg:text-[9.5vw] text-[12vw] justify-center flex items-center uppercase lg:leading-[9vw] leading-[11vw]">
        The spark for
      </div>
      <div className="lg:text-[9.5vw] text-[12vw] justify-center flex items-start uppercase lg:leading-[10vw] leading-[12vw]">
        {" "}
        all{" "}
        <div className="h-[7vw] w-[16vw] rounded-full overflow-hidden">
          {" "}
          <Video />{" "}
        </div>
        things
      </div>
      <div className="lg:text-[9.5vw] text-[12vw] justify-center flex items-center uppercase lg:leading-[9vw] leading-[11vw]">
        creative
      </div>
    </div>
  );
};

export default HomeHeroText;
