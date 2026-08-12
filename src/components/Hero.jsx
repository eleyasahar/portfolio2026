import { useEffect, useRef } from "react";
import gsap from "gsap";

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".hero-small-text", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.inOut",
      })
        .from(
          ".hero-title",
          {
            x: 80,
            opacity: 0,
            duration: 1,
            ease: "expo.out",
          },
          "-=0.4"
        )
        .from(
          ".hero-green-text",
          {
            x: 50,
            opacity: 0,
            duration: 0.8,
            ease: "expo.out",
          },
          "-=0.5"
        )
        .from(
          ".hero-description",
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.3"
        )
        .from(
          ".hero-buttons",
          {
            y: 25,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.2"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050805] px-6 pt-20"
    >
 
      <div className="absolute left-[-10%] top-[15%] h-72 w-72 rounded-full bg-[#54d83f]/10 blur-[120px]" />

      <div className="absolute bottom-[5%] right-[-5%] h-80 w-80 rounded-full bg-[#54d83f]/10 blur-[130px]" />

     
      <div className="relative z-10 mx-auto max-w-5xl text-center">

        <p className="hero-small-text mb-6 text-sm tracking-[0.25em] text-white/60 uppercase">
          Hello, I'm Sahar
        </p>

        <h1 className="hero-title text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl">
          Frontend Developer
        </h1>

        <h2 className="hero-green-text mt-4 text-4xl font-medium tracking-tight text-[#54d83f] sm:text-6xl md:text-7xl">
          & Creative Coder
        </h2>

        <p className="hero-description mx-auto mt-8 max-w-xl text-base leading-7 text-white/50 sm:text-lg">
          I build modern, responsive and interactive web experiences
          with React, JavaScript and GSAP.
        </p>

        <div className="hero-buttons mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="rounded-full bg-[#54d83f] px-7 py-3.5 text-sm font-semibold text-black transition duration-300 hover:scale-105 hover:bg-[#65e94e]"
          >
            View my work
          </a>

          <a
            href="#contact"
            className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-medium text-white transition duration-300 hover:border-[#54d83f] hover:text-[#54d83f]"
          >
            Let's talk
          </a> 
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs tracking-[0.2em] text-white/30 uppercase">
        Scroll ↓
      </div>
    </section>
  );
};

export default Hero;