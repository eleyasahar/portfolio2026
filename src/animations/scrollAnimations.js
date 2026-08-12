import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const revealOnScroll = (elements) => {
  gsap.from(elements, {
    y: 70,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: "power3.out",
    scrollTrigger: {
      trigger: elements,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  });
};