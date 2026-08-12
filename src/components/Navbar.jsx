import { useState } from "react";
import gsap from "gsap";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  {name : "Experience", href: "#experience"},
];

const Navbar = () => {
  const [active, setActive] = useState("#home");

  const handleClick = (href) => {
    setActive(href);

    const indicator = document.querySelector(".nav-indicator");

    if (indicator) {
      gsap.fromTo(
        indicator,
        {
          scaleX: 0,
        },
        {
          scaleX: 1,
          duration: 0.4,
          ease: "power3.out",
        }
      );
    }
  };

  return (
    <nav className="fixed left-0 top-0 z-50 w-full bg-[#050805]/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">

        <a
          href="#home"
          onClick={() => handleClick("#home")}
          className="text-lg font-medium tracking-tight text-white"
        >
          eleya<span className="text-[#54d83f]">.exe</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive = active === item.href;

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleClick(item.href)}
                className={`relative py-2 text-sm font-medium transition duration-300 ${
                  isActive
                    ? "text-[#54d83f]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {item.name}

                {isActive && (
                  <span className="nav-indicator absolute -bottom-1 left-0 h-[2px] w-full origin-left rounded-full bg-[#54d83f] shadow-[0_0_10px_#54d83f]" />
                )}
              </a>
            );
          })}
        </div>

        <a
          href="#contact"
          onClick={() => handleClick("#contact")}
          className="rounded-full bg-[#54d83f] px-6 py-3 text-sm font-semibold text-black transition duration-300 hover:scale-105 hover:bg-[#65e94e]"
        >
          Contact me
        </a>

      </div>
    </nav>
  );
};

export default Navbar;