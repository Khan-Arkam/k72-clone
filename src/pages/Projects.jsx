import { useGSAP } from "@gsap/react";
import ProjectCard from "../components/projects/ProjectCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const Projects = () => {
  const projects = [
    {
      image1: "W1.jpg",
      image2: "W2.jpg",
    },
    {
      image1: "W3.jpg",
      image2: "W4.jpg",
    },
    {
      image1: "W5.jpg",
      image2: "W6.jpg",
    },
    {
      image1: "W7.jpg",
      image2: "W8.jpg",
    },
    {
      image1: "W9.jpg",
      image2: "W10.jpg",
    },
    {
      image1: "W11.jpg",
      image2: "W12.jpg",
    },
    {
      image1: "W13.jpg",
      image2: "W14.jpg",
    },
    {
      image1: "W15.jpg",
      image2: "W16.jpg",
    },
  ];

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.matchMedia({
      "(min-width: 1024px)": function () {
        gsap.from(".hero", {
          height: "100px",
          stagger: { amount: 0.8 },
          scrollTrigger: {
            trigger: ".works",
            start: "top 110%",
            end: "top -760%",
            scrub: true,
          },
        });
      },

      "(max-width: 1023px)": function () {
        gsap.from(".hero", {
          height: "100px",
          stagger: { amount: 0.5 },
          scrollTrigger: {
            trigger: ".works",
            start: "top 100%",
            end: "top -450%",
            scrub: true,
          },
        });
      },
    });
  });

  return (
    <div className="lg:p-4 p-2">
      <div className="pt-[40vh]">
        <h2 className="font-[lausanne500] lg:text-[13vw] text-7xl uppercase text-black">
          Work
          <sup className="align-super -top-[1em]  font-[lausanne500] text-[3vw]">
            16
          </sup>
        </h2>
      </div>
      <div className="-lg:mt-20 works">
        {projects.map(function (elem, idx) {
          return (
            <div
              key={idx}
              className="hero w-full h-[400px] lg:h-[700px] mb-4 flex lg:flex-row flex-col lg:gap-4 gap-2"
            >
              <ProjectCard image1={elem.image1} image2={elem.image2} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;
