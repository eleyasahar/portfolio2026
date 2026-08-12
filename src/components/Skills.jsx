import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  {
    number: "01",
    title: "Frontend",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Backend",
    skills: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    number: "03",
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Vite"],
  },
  {
    number: "04",
    title: "Currently Exploring",
    skills: ["GSAP", "Advanced JavaScript", "UI Animation"],
  },
];

const Skills = () => {
  const skillsRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: skillsRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        ".skills-label",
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
          ".skills-heading",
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
          ".skill-card",
          {
            y: 80,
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
        );
    }, skillsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={skillsRef}
      id="skills"
      className="bg-[#050805] px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">

        <div className="mb-20">
          <p className="skills-label mb-4 text-sm uppercase tracking-[0.25em] text-[#54d83f]">
            Skills
          </p>

          <h2 className="skills-heading max-w-3xl text-4xl font-medium leading-tight text-white sm:text-5xl md:text-6xl">
            Tools I use to bring{" "}
            <span className="text-[#54d83f]">
              ideas to life.
            </span>
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {skills.map((item) => (
            <div
              key={item.number}
              className="skill-card group rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition duration-500 hover:border-[#54d83f]/40 hover:bg-[#54d83f]/[0.03]"
            >
              <div className="flex items-start justify-between">
                <span className="text-sm text-white/30">
                  {item.number}
                </span>

                <span className="text-[#54d83f] transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                  ↗
                </span>
              </div>

              <h3 className="mt-10 text-2xl font-medium text-white">
                {item.title}
              </h3>

              <div className="mt-6 flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/60 transition group-hover:border-white/20 group-hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;