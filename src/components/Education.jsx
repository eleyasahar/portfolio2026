import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const education = [
  {
    year: "2019",
    degree: "M.Sc. Industrial Chemistry",
    institute: "RSM Degree College, Dhampur",
    description:
      "Postgraduate studies focused on Industrial Chemistry and scientific concepts.",
  },
  {
    year: "2017",
    degree: "B.Sc. — Zoology & Chemistry",
    institute: "Shakuntala Girls Degree College, Chandpur",
    description:
      "Undergraduate studies with a focus on Zoology and Chemistry.",
  },
  {
    year: "2024",
    degree: "Certificate in Information Technology",
    institute: "Jamia Millia Islamia",
    description:
      "Certification focused on information technology and computer applications.",
  },
  {
    year: "2024 — Present",
    degree: "Full Stack Web Development",
    institute: "EXL AIF",
    description:
      "Learning modern web development technologies including JavaScript, React, Node.js, Express and databases.",
  },
];

const Education = () => {
  const educationRef = useRef(null);

 useLayoutEffect(() => {
  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: educationRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });

    tl.fromTo(
      ".education-label",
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
        ".education-heading",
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
        ".education-card",
        {
          opacity: 0,
          x: (index) => (index % 2 === 0 ? -100 : 100),
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.4"
      );
  }, educationRef);

  return () => ctx.revert();
}, []);

  return (
    <section
      ref={educationRef}
      id="education"
      className="bg-[#050805] px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">

        <div className="mb-20">
          <p className="education-label mb-4 text-sm uppercase tracking-[0.25em] text-[#54d83f]">
            Education
          </p>

          <h2 className="education-heading max-w-3xl text-4xl font-medium leading-tight text-white sm:text-5xl md:text-6xl">
            Learning that{" "}
            <span className="text-[#54d83f]">
              shaped me.
            </span>
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {education.map((item, index) => (
            <article
              key={index}
              className="education-card group rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition duration-500 hover:border-[#54d83f]/30 hover:bg-[#54d83f]/[0.02]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-sm text-[#54d83f]">
                  {item.year}
                </span>

                <span className="text-white/20 transition duration-500 group-hover:text-[#54d83f]">
                  ↗
                </span>
              </div>

              <h3 className="mt-10 text-2xl font-medium text-white">
                {item.degree}
              </h3>

              <p className="mt-3 text-white/40">
                {item.institute}
              </p>

              <p className="mt-6 leading-7 text-white/50">
                {item.description}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;