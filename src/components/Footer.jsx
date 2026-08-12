import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#050805] px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 md:flex-row md:items-center">

        <a
          href="#home"
          className="font-mono text-lg font-medium text-white"
        >
          eleya<span className="text-[#54d83f]">.exe</span>
        </a>

  
        <p className="text-sm text-white/30">
          © {new Date().getFullYear()} Sahar Jamal. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/eleyasahar"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-white/40 transition hover:text-[#54d83f]"
          >
            GitHub
          </a>
           <a
            href="https://www.instagram.com/reel/Db6Ci7OzFrD/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
            target="_blank"
            rel="noreferrer"
            className="text-sm text-white/40 transition hover:text-[#54d83f]"
          >
            Instagram 
          </a>

          <a
            href="#contact"
            className="text-sm text-white/40 transition hover:text-[#54d83f]"
          >
            Contact
          </a>

          <a
            href="#home"
            className="text-sm text-white/40 transition hover:text-[#54d83f]"
          >
            Back to top ↑
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;