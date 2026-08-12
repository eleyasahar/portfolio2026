import gsap from "gsap";

export const heroAnimation = () => {
  const tl = gsap.timeline();

  tl.from(".hero-small-text", {
    y: 30,
    opacity: 0,
    duration: 0.7,
    ease: "power3.out",
  })
    .from(
      ".hero-title",
      {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      },
      "-=0.3"
    )
    .from(
      ".hero-green-text",
      {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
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

  return tl;
};