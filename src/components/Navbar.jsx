import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { brandLogo, navLinks } from "../data/siteData";

function Navbar({ onOpenModal, bannerOffset = 0 }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      style={{ top: `${bannerOffset}px` }}
      className={`fixed inset-x-0 z-40 transition duration-300 ${
        scrolled ? "px-4 pt-3" : "px-0 pt-4 sm:pt-5"
      }`}
    >
      <div
        className={`section-shell transition duration-300 ${
          scrolled ? "glass-panel rounded-full py-3 shadow-glow" : "py-3"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3">
            <span className="glass-panel flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl p-1 sm:h-12 sm:w-12">
              <img
                src={brandLogo}
                alt="Paul's Fitness Gym logo"
                className="h-full w-full rounded-xl object-cover"
              />
            </span>
            <div>
              <p className="font-display text-[10px] uppercase tracking-[0.32em] text-white/45 sm:text-sm sm:tracking-[0.35em]">
                Paul&apos;s
              </p>
              <p className="text-base font-semibold text-white sm:text-lg">Fitness Gym</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/70 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <button className="btn-primary" onClick={onOpenModal}>
              Join Now
            </button>
          </div>

          <button
            className="inline-flex rounded-full border border-white/15 bg-white/5 p-3 text-white lg:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="section-shell lg:hidden"
          >
            <div className="glass-panel mt-3 rounded-3xl p-5">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm font-medium text-white/75 transition hover:text-white"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  className="btn-primary mt-2"
                  onClick={() => {
                    setOpen(false);
                    onOpenModal();
                  }}
                >
                  Join Now
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
