import React from "react";
import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[lausanne500] flex items-center justify-center gap-2">
      <p className="absolute lg:w-[21vw] w-64 lg:right-5 right-2 bottom-25 lg:bottom-40 font-[lausanne500] lg:text-sm text-xs lg:leading-relaxed leading-tight">
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        K72 is an agency that builds brands from every angle. Today, tomorrow
        and years from now. We think the best sparks fly when comfort zones get
        left behind and friction infuses our strategies, brands and
        communications with real feeling. We’re transparent, honest and say what
        we mean, and when we believe in something, we’re all in.{" "}
      </p>

      <div className="lg:border-3 border-3 hover:border-[#D3FD50] hover:text-[#d3FD50] lg:h-[8vw] flex item-center px-4 lg:px-8 border-white rounded-full uppercase">
        <Link className="lg:text-[6.5vw] text-[8vw]" to="/projects">
          Work
        </Link>
      </div>
      <div className="lg:border-3 border-3 hover:border-[#D3FD50] hover:text-[#d3FD50] lg:h-[8vw] flex item-center px-4 lg:px-8 border-white rounded-full uppercase">
        <Link className="lg:text-[6.5vw] text-[8vw]" to="/agency">
          Agency
        </Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
