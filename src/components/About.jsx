import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const aboutRef = useRef(null);

 useLayoutEffect(() => {
  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      paused: true,
    });

    tl.fromTo(
      ".about-label",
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
        ".about-heading",
        {
          y: 70,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.out",
        },
        "-=0.3"
      )
      .fromTo(
        ".about-text",
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.4"
      )
      .fromTo(
        ".about-link",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.3"
      )
      .fromTo(
        ".about-feature",
        {
          x: 60,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.5"
      );

    ScrollTrigger.create({
      trigger: aboutRef.current,
      onEnter: () => tl.play(),
      once: true,
    });
  }, aboutRef);

  return () => ctx.revert();
}, []);

  return (
    <section
      ref={aboutRef}
      id="about"
      className="relative overflow-hidden bg-[#050805] px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-20">
          <p className="about-label mb-4 text-sm uppercase tracking-[0.25em] text-[#54d83f]">
            About Me
          </p>

          <h2 className="about-heading max-w-4xl text-2xl font-medium leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            I turn ideas into{" "}
            <span className="text-[#54d83f]">
              interactive
            </span>{" "}
            digital experiences.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="about-text text-lg leading-8 text-white/60">
              I'm Sahar, a frontend web developer who enjoys building modern,
              responsive and interactive websites.
            </p>

            <p className="about-text mt-6 text-lg leading-8 text-white/60">
              I work with React, JavaScript, Tailwind CSS and GSAP to create
              interfaces that are not only functional, but also feel alive.
            </p>

            <a
              href="#projects"
              className="about-link mt-10 inline-flex items-center gap-3 text-sm font-medium text-[#54d83f] transition hover:gap-5"
            >
              Explore my work
              <span>→</span>
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:grid-cols-1">
            <div className="about-feature border-t border-white/10 pt-5">
              <span className="text-sm text-white/30">01</span>
              <h3 className="mt-2 text-xl text-white">
                Frontend Development
              </h3>
            </div>

            <div className="about-feature border-t border-white/10 pt-5">
              <span className="text-sm text-white/30">02</span>
              <h3 className="mt-2 text-xl text-white">
                Interactive Experiences
              </h3>
            </div>

            <div className="about-feature border-t border-white/10 pt-5">
              <span className="text-sm text-white/30">03</span>
              <h3 className="mt-2 text-xl text-white">
                Creative Problem Solving
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;