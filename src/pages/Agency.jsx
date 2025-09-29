import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React, { useRef, useEffect } from "react";

const Agency = () => {
  gsap.registerPlugin(ScrollTrigger);

  const imageDivRef = useRef(null);
  const imageRef = useRef(null);
  const intervalRef = useRef(null);

  const imageArray = [
    "https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg",
  ];

  useGSAP(() => {
    ScrollTrigger.matchMedia({
      "(min-width: 1024px)": () => {
        gsap.to(imageDivRef.current, {
          scrollTrigger: {
            trigger: imageDivRef.current,
            start: "top 0%",
            end: "top -140%",
            pin: true,
            pinSpacing: true,
            pinReparent: true,
            pinType: "transform",
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (elem) => {
              let imageIndex;

              if (elem.progress < 1) {
                imageIndex = Math.floor(elem.progress * imageArray.length);
              } else {
                imageIndex = imageArray.length - 1;
              }
              imageRef.current.src = imageArray[imageIndex];
            },
          },
        });
      },

      "(max-width: 1023px)": () => {
        let index = 0;
        intervalRef.current = setInterval(() => {
          index = (index + 1) % imageArray.length;
          if (imageRef.current) {
            imageRef.current.src = imageArray[index];
          }
        }, 2000);
      },
    });

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  });

  return (
    <div>
      <div id="page1" className="py-1 text-black">
        <div
          ref={imageDivRef}
          className="absolute overflow-hidden lg:h-[20vw] h-[45vw] lg:rounded-2xl rounded-xl lg:w-[14.5vw] w-[30vw] lg:top-45 top-35 lg:left-[30vw] left-[30vw]"
        >
          <img
            ref={imageRef}
            src={imageArray[0]}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative font-[lausanne500]">
          <div className="lg:mt-[55vh] mt-[35vh]">
            <h1 className="lg:text-[40vh] text-[23vw] text-center uppercase leading-[17vw]">
              SEVEN7Y <br />
              TWO
            </h1>
          </div>
          <div className="lg:pl-[40%] lg:mt-5 mt-4 font-[lausanne300] p-3">
            <p className="lg:text-5xl text-xl leading-tight">
              We’re inquisitive and open-minded, and we make sure creativity
              crowds out ego from every corner. A brand is a living thing, with
              values, a personality and a story. If we ignore that, we can
              achieve short-term success, but not influence that goes the
              distance. We bring that vision to every brand story we help tell.
            </p>
          </div>
        </div>
      </div>
      <div id="page2" className="h-screen"></div>
    </div>
  );
};

export default Agency;
