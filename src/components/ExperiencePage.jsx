import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    year: "2021 — Present",
    role: "Assistant Teacher",
    company: "Daffodil Islamic Academy",
    description:
      "Worked as an Assistant Teacher, developing strong communication, teamwork, planning and problem-solving skills.",
    type: "Professional Experience",
  },
  {
    year: "2024",
    role: "Quality Control Intern",
    company: "CIAN Pvt. Ltd.",
    description:
      "Completed a 4-week internship in Quality Control and gained practical experience working in a professional environment.",
    type: "Internship",
  },
  {
    year: "2024 — Present",
    role: "Frontend Developer / Learner",
    company: "Independent Projects",
    description:
      "Building responsive and interactive web experiences using JavaScript, React, Tailwind CSS and GSAP.",
    type: "Development",
  },
];

const ExperiencePage = () => {
  const experienceRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: experienceRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        ".experience-label",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
        }
      )
        .fromTo(
          ".experience-heading",
          {
            y: 60,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power4.out",
          },
          "-=0.3"
        )
        .fromTo(
          ".experience-line",
          {
            scaleY: 0,
            transformOrigin: "top",
          },
          {
            scaleY: 1,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .fromTo(
          ".experience-item",
          {
            x: -80,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
          },
          "-=0.8"
        )
        .fromTo(
          ".experience-dot",
          {
            scale: 0,
            opacity: 0,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.2,
            ease: "back.out(1.7)",
          },
          "-=1"
        );
    }, experienceRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={experienceRef}
      id="experience"
      className="bg-[#050805] px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">

        <div className="mb-20">
          <p className="experience-label mb-4 text-sm uppercase tracking-[0.25em] text-[#54d83f]">
            Experience
          </p>

          <h2 className="experience-heading max-w-3xl text-4xl font-medium leading-tight text-white sm:text-5xl md:text-6xl">
            Where I've{" "}
            <span className="text-[#54d83f]">
              grown.
            </span>
          </h2>
        </div>

        <div className="relative">

          <div className="experience-line absolute left-[7px] top-0 hidden h-full w-px bg-white/10 md:block" />

          <div className="space-y-14">
            {experiences.map((experience, index) => (
              <div
                key={index}
                className="experience-item relative grid gap-8 md:grid-cols-[180px_1fr]"
              >
                <div className="text-sm font-medium text-white/40">
                  {experience.year}
                </div>

                <div className="experience-dot absolute left-0 top-1 hidden h-[15px] w-[15px] rounded-full border-2 border-[#54d83f] bg-[#050805] shadow-[0_0_15px_#54d83f] md:block" />

                <div className="border-t border-white/10 pt-6 md:pl-10 md:pt-0">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#54d83f]">
                    {experience.type}
                  </p>

                  <h3 className="mt-3 text-2xl font-medium text-white sm:text-3xl">
                    {experience.role}
                  </h3>

                  <p className="mt-2 text-white/40">
                    {experience.company}
                  </p>

                  <p className="mt-5 max-w-2xl leading-7 text-white/50">
                    {experience.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default ExperiencePage;