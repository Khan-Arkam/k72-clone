import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useContext, useEffect, useRef, useState } from "react";
import { NavbarContext } from "../../context/NavContext";
import { Link, useLocation } from "react-router-dom";

const FullScreenNav = () => {
  const fullNavLinksRef = useRef(null);
  const fullScreenRef = useRef(null);
  const [navOpen, setNavOpen] = useContext(NavbarContext);
  const location = useLocation();

  function gsapAnimation() {
    const tl = gsap.timeline();
    tl.to(".fullscreennav", {
      display: "block",
    });
    tl.to(".stairing", {
      delay: 0.2,
      height: "100%",
      stagger: {
        amount: -0.3,
      },
    });
    tl.to(".link", {
      opacity: 1,
      rotateX: 0,
      stagger: {
        amount: 0.3,
      },
    });
    tl.to(".navlink", {
      opacity: 1,
    });
  }
  function gsapAnimationReverse() {
    const tl = gsap.timeline();
    tl.to(".link", {
      opacity: 0,
      rotateX: 90,
      stagger: {
        amount: 0.1,
      },
    });
    tl.to(".stairing", {
      height: 0,
      stagger: {
        amount: 0.1,
      },
    });
    tl.to(".navlink", {
      opacity: 0,
      delay: -0.5,
    });
    tl.to(".fullscreennav", {
      display: "none",
    });
  }

  useGSAP(
    function () {
      if (navOpen) {
        gsapAnimation();
      } else {
        gsapAnimationReverse();
      }
    },
    [navOpen]
  );

  useEffect(() => {
    const links = document.querySelectorAll(".link");

    links.forEach((link) => {
      link.addEventListener("mouseenter", (e) => {
        const { top, bottom } = link.getBoundingClientRect();
        const mouseY = e.clientY;
        const fromTop = mouseY - top;
        const fromBottom = bottom - mouseY;

        if (fromTop < fromBottom) {
          link.classList.add("fill-top");
        } else {
          link.classList.add("fill-bottom");
        }
      });

      link.addEventListener("mouseleave", (e) => {
        const { top, bottom } = link.getBoundingClientRect();
        const mouseY = e.clientY;
        const fromTop = mouseY - top;
        const fromBottom = bottom - mouseY;

        link.classList.remove("fill-top", "fill-bottom");

        if (fromTop < fromBottom) {
          link.classList.add("exit-top");
          setTimeout(() => link.classList.remove("exit-top"), 500);
        } else {
          link.classList.add("exit-bottom");
          setTimeout(() => link.classList.remove("exit-bottom"), 500);
        }
      });
    });
  }, []);

  useEffect(() => {
    setNavOpen(false);
  }, [location, setNavOpen]);

  return (
    <div
      ref={fullScreenRef}
      id="fullscreennav"
      className="fullscreennav text-white hidden h-screen overflow-hidden w-full absolute z-50"
    >
      <div className="h-screen w-full fixed">
        <div className="h-full w-full flex">
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div ref={fullNavLinksRef} className="relative">
        <div className="navlink flex w-full justify-between p-2 items-start">
          <div className="">
            <div className="w-30">
              <a href="https://k72-clone-drab.vercel.app/">
                <svg
                  className="w-full cursor-pointer"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 103 44"
                >
                  <path
                    fill="white"
                    fillRule="evenodd"
                    d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
                  ></path>
                </svg>
              </a>
            </div>
          </div>
          <div
            onClick={() => {
              setNavOpen(false);
            }}
            className="lg:h-28 h-25 w-25 lg:w-28 relative cursor-pointer"
          >
            <div className="lg:h-40 h-34 w-0.5 absolute -rotate-45 origin-top transform bg-[#D3FD50]"></div>
            <div className="lg:h-40 h-34 w-0.5 absolute rotate-45 right-0 origin-top transform bg-[#D3FD50]"></div>
          </div>
        </div>
        <div className="py-26 lg:py-5 lg:mt-0 mt-4">
          <Link to="/projects">
            <div className="link origin-top relative border-t-1 cursor-pointer">
              <h1 className="font-[lausanne500] text-6xl lg:text-[8vw] text-center leading-[0.8] pt-3 uppercase">
                Work
              </h1>
              <div className="moveLink absolute text-black flex top-0 bg-[#D3FD50] h-full">
                <div className="moveX flex items-center">
                  <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                    &nbsp;See Eveything&nbsp;
                  </h2>
                  <img
                    className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-35 object-cover"
                    src="./public/M1.jpg"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                    &nbsp;See Eveything&nbsp;
                  </h2>
                  <img
                    className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-35 object-cover"
                    src="./public/M2.jpg"
                    alt=""
                  />
                </div>
                <div className="moveX flex items-center">
                  <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                    &nbsp;See Eveything&nbsp;
                  </h2>
                  <img
                    className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-35 object-cover"
                    src="./public/M1.jpg"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                    &nbsp;See Eveything&nbsp;
                  </h2>
                  <img
                    className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-35 object-cover"
                    src="./public/M2.jpg"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </Link>

          <Link to="/agency">
            <div className="link origin-top relative border-t-1 cursor-pointer">
              <h1 className="font-[lausanne500] text-6xl lg:text-[8vw] text-center leading-[0.8] pt-3 uppercase">
                Agency
              </h1>
              <div className="moveLink absolute text-black flex top-0 bg-[#D3FD50] h-full">
                <div className="moveX flex items-center">
                  <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                    &nbsp;Know Us&nbsp;
                  </h2>
                  <img
                    className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-30 object-cover object-top"
                    src="./Claire.jpg"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                    &nbsp;Know Us&nbsp;
                  </h2>
                  <img
                    className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-30 object-cover object-top"
                    src="./Meggie.jpg"
                    alt=""
                  />
                </div>
                <div className="moveX flex items-center">
                  <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                    &nbsp;Know Us&nbsp;
                  </h2>
                  <img
                    className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-30 object-cover object-top"
                    src="./Claire.jpg"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                    &nbsp;Know Us&nbsp;
                  </h2>
                  <img
                    className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-30 object-cover object-top"
                    src="./Meggie.jpg"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </Link>

          <div className="link origin-top relative border-t-1 cursor-pointer">
            <h1 className="font-[lausanne500] text-6xl lg:text-[8vw] text-center leading-[0.8] pt-3 uppercase">
              Contact
            </h1>
            <div className="moveLink absolute text-black flex top-0 bg-[#D3FD50] h-full">
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                  &nbsp;Send Us a Fax&nbsp;
                </h2>
                <img
                  className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-35 object-cover"
                  src="./public/W4.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                  &nbsp;Send Us a Fax&nbsp;
                </h2>
                <img
                  className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-35 object-cover"
                  src="./public/W8.jpg"
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                  &nbsp;Send Us a Fax&nbsp;
                </h2>
                <img
                  className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-35 object-cover"
                  src="./public/W4.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                  &nbsp;Send Us a Fax&nbsp;
                </h2>
                <img
                  className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-35 object-cover"
                  src="./public/W8.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top relative border-y-1 cursor-pointer">
            <h1 className="font-[lausanne500] text-6xl lg:text-[8vw] text-center leading-[0.8] pt-3 uppercase">
              Blog
            </h1>
            <div className="moveLink absolute text-black flex top-0 bg-[#D3FD50] h-full">
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                  &nbsp;Read Articles&nbsp;
                </h2>
                <img
                  className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-35 object-cover"
                  src="./public/W14.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                  &nbsp;Read Articles&nbsp;
                </h2>
                <video
                  className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-35 object-cover"
                  src="./public/NavVid.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                ></video>
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                  &nbsp;Read Articles&nbsp;
                </h2>
                <img
                  className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-35 object-cover"
                  src="./public/w14.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[lausanne500] lg:text-[7vw] text-5xl lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
                  &nbsp;Read Articles&nbsp;
                </h2>
                <video
                  className="lg:h-24 h-13 rounded-full shrink-0 lg:w-70 w-35 object-cover"
                  src="./public/NavVid.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                ></video>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullScreenNav;
