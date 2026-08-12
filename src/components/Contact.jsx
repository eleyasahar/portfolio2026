import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const contactRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        ".contact-label",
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
          ".contact-heading",
          {
            y: 80,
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
          ".contact-description",
          {
            y: 40,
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
          ".contact-card",
          {
            y: 70,
            opacity: 0,
            scale: 0.97,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.3"
        );
    }, contactRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={contactRef}
      id="contact"
      className="bg-[#050805] px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">

        <div className="max-w-4xl">
          <p className="contact-label mb-5 text-sm uppercase tracking-[0.25em] text-[#54d83f]">
            Contact
          </p>

          <h2 className="contact-heading text-5xl font-medium leading-[1] tracking-tight text-white sm:text-6xl md:text-6xl">
            Let's build
            <br />
            something
            <span className="text-[#54d83f]"> great.</span>
          </h2>

          <p className="contact-description mt-6 max-w-xl text-lg leading-8 text-white/50">
            Have a project, idea or opportunity in mind?
            I'd love to hear from you.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-4">

          <a
            href="mailto:saharjamal876@gmail.com"
            className="contact-card group rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition duration-500 hover:border-[#54d83f]/40"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-white/30">
              Email
            </p>

            <div className="mt-5 flex items-center justify-between">
              <span className="text-lg text-white group-hover:text-[#54d83f]">
                saharjamal876@gmail.com
              </span>

              <span className="text-xl text-white/30 group-hover:text-[#54d83f]">
                ↗
              </span>
            </div>
          </a>

          <a
            href="https://wa.me/918650677761"
            target="_blank"
            rel="noreferrer"
            className="contact-card group rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition duration-500 hover:border-[#54d83f]/40"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-white/30">
              WhatsApp
            </p>

            <div className="mt-5 flex items-center justify-between">
              <span className="text-lg text-white group-hover:text-[#54d83f]">
                +91 86506 77761
              </span>

              <span className="text-xl text-white/30 group-hover:text-[#54d83f]">
                ↗
              </span>
            </div>
          </a>

          <a
            href="https://github.com/eleyasahar"
            target="_blank"
            rel="noreferrer"
            className="contact-card group rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition duration-500 hover:border-[#54d83f]/40"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-white/30">
              GitHub
            </p>

            <div className="mt-5 flex items-center justify-between">
              <span className="text-lg text-white group-hover:text-[#54d83f]">
                github.com/eleyasahar
              </span>

              <span className="text-xl text-white/30 group-hover:text-[#54d83f]">
                ↗
              </span>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/sahar-jamal-46b151193?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
            className="contact-card group rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition duration-500 hover:border-[#54d83f]/40"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-white/30">
              LinkedIn
            </p>

            <div className="mt-5 flex items-center justify-between">
              <span className="text-lg text-white group-hover:text-[#54d83f]">
                linkedin.com/in/your-linkedin
              </span>

              <span className="text-xl text-white/30 group-hover:text-[#54d83f]">
                ↗
              </span>
            </div>
          </a>

        </div>

        <div className="contact-card mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#54d83f]/20 bg-[#54d83f]/[0.03] p-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#54d83f]">
              Resume
            </p>

            <h3 className="mt-3 text-2xl font-medium text-white">
              Want to know more about me?
            </h3>

            <p className="mt-2 text-sm text-white/40">
              Download my resume and explore my experience and skills.
            </p>
          </div>

          <a
            href="cvsahar.pdf"
            download
            className="shrink-0 rounded-full bg-[#54d83f] px-7 py-3 text-sm font-semibold text-black transition duration-300 hover:scale-105 hover:bg-[#65e94e]"
          >
            Download Resume ↓
          </a>
        </div>

      </div>
    </section>
  );
};

export default Contact;