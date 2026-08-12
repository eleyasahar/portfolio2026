import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    title: "Gym",
    category: "Fitness Website",
    description:
      "A modern fitness website built with React, focused on responsive design and an engaging user experience.",
    tech: ["React", "JavaScript", "CSS"],
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsJ2wt8f7Rc8sF8b10sq5CD-JgvHuZyBzwcaHvNYw3GQ&s=10",
    liveLink: "https://subtle-buttercream-fc5260.netlify.app/",
    githubLink: "https://github.com/eleyasahar/gym-react",
  },
  {
    number: "02",
    title: "Orphanage",
    category: "Social Impact",
    description:
      "A responsive website designed for an orphanage to showcase its work, activities and mission.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "https://newlifeorphanage.netlify.app/assets/orphanage.png",
    liveLink: "https://newlifeorphanage.netlify.app/",
    githubLink: "https://github.com/eleyasahar/Newlife-Orphanage-",
  },
  {
    number: "03",
    title: "Sky Mart",
    category: "E-Commerce",
    description:
      "A modern e-commerce interface built with React, featuring product-focused layouts and responsive UI.",
    tech: ["React", "JavaScript", "CSS"],
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
    liveLink: "https://sky-root-project.netlify.app/",
    githubLink: "https://github.com/eleyasahar/sky-root-react",
  },
  {
    number: "04",
    title: "Two Leaves",
    category: "Web Design",
    description:
      "A clean and responsive website built with HTML and CSS with a focus on visual presentation.",
    tech: ["HTML", "CSS"],
    image: "https://www.twoleavestea.com/cdn/shop/files/Nice_Matcha.webp?v=1773826579&width=288",
    liveLink: "https://sparkly-profiterole-a575fe.netlify.app/",
    githubLink: "https://github.com/eleyasahar/twoleaves",
  },
  {
    number: "05",
    title: "VenaHealth",
    category: "Healthcare",
    description:
      "A professional healthcare website designed with a clean interface and responsive layout.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "https://poetic-alfajores-9abd9a.netlify.app/assets/bloodtest.png",
    liveLink: "https://poetic-alfajores-9abd9a.netlify.app/",
    githubLink: "https://github.com/eleyasahar/venahealthcollectioncenter",
  },
  {
    number: "06",
    title: "SpaceX Clone",
    category: "Clone Project",
    description:
      "A frontend recreation inspired by the SpaceX website with responsive layouts and modern visual styling.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "https://spacexclonecss.netlify.app/images/bg5.jpg",
    liveLink: "https://spacexclonecss.netlify.app/",
    githubLink: "https://github.com/eleyasahar/spacexday9",
  },
];

const Projects = () => {
  const projectsRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: projectsRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        "#selected",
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
          "#built",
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
          ".project-intro",
          {
            y: 30,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .fromTo(
          ".project-card",
          {
            y: 80,
            opacity: 0,
            scale: 0.96,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
          },
          "-=0.3"
        );
    }, projectsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={projectsRef}
      id="projects"
      className="bg-[#050805] px-6 py-32"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p
              id="selected"
              className="mb-4 text-sm uppercase tracking-[0.25em] text-[#54d83f]"
            >
              Selected Projects
            </p>

            <h2
              id="built"
              className="max-w-3xl text-4xl font-medium leading-tight tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              Things I've{" "}
              <span className="text-[#54d83f]">built.</span>
            </h2>
          </div>

          <p className="project-intro max-w-sm text-sm leading-6 text-white/40">
            A collection of projects where I experimented with design,
            development and interactive experiences.
          </p>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {projects.map((project) => (
            <article
              key={project.number}
              className="project-card group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] transition-all duration-500 hover:-translate-y-2 hover:border-[#54d83f]/40 hover:bg-[#54d83f]/[0.025]"
            >

              <div className="relative h-56 overflow-hidden bg-[#0b100b]">

                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-110 group-hover:opacity-100"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-white/70 backdrop-blur-md">
                  {project.number}
                </span>

                <span className="absolute bottom-5 left-5 text-xs uppercase tracking-[0.18em] text-[#54d83f]">
                  {project.category}
                </span>

              </div>

              <div className="flex flex-1 flex-col p-6">

                <div>
                  <div className="flex items-start justify-between gap-3">

                    <h3 className="text-2xl font-medium text-white transition duration-300 group-hover:text-[#54d83f]">
                      {project.title}
                    </h3>

                    <span className="text-xl text-white/20 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#54d83f]">
                      ↗
                    </span>

                  </div>

                  <p className="mt-4 text-sm leading-6 text-white/45">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/50 transition duration-300 group-hover:border-white/20 group-hover:text-white/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex gap-3 pt-8">

                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-full bg-[#54d83f] px-4 py-2.5 text-center text-sm font-semibold text-black transition duration-300 hover:scale-[1.03] hover:bg-[#65e94e]"
                  >
                    Live Demo ↗
                  </a>

                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-full border border-white/15 px-4 py-2.5 text-center text-sm text-white transition duration-300 hover:border-[#54d83f] hover:text-[#54d83f]"
                  >
                    GitHub ↗
                  </a>

                </div>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;