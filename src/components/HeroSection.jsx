import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { heroBackgroundImage, heroImages, heroStats } from "../data/siteData";
import AnimatedCounter from "./AnimatedCounter";

function HeroSection({ onOpenModal, bannerOffset = 0 }) {
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 400], [0, 90]);
  const contentY = useTransform(scrollY, [0, 400], [0, 40]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroImages.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  const activeImage = heroImages[activeIndex];
  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + heroImages.length) % heroImages.length);
  };
  const showNext = () => {
    setActiveIndex((current) => (current + 1) % heroImages.length);
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] overflow-hidden pb-12 sm:pb-16"
      style={{ paddingTop: `${bannerOffset + 92}px` }}
    >
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 scale-110 bg-cover bg-center"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url('${heroBackgroundImage}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,7,0.55)_0%,rgba(7,7,7,0.75)_45%,rgba(7,7,7,0.96)_100%)]" />
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="grid-overlay absolute inset-0 opacity-20" />
      </motion.div>

      <div className="section-shell relative z-10 flex min-h-[calc(100svh-4rem)] items-start lg:items-center">
        <div className="grid w-full gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10">
          <motion.div
            style={{ y: contentY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="section-tag">Premium Fitness Experience</span>
            <h1 className="mt-5 font-display text-[2.8rem] font-semibold leading-[0.95] text-white min-[420px]:text-5xl sm:mt-6 sm:text-6xl lg:text-7xl">
              Transform Your Body.
              <br />
              <span className="text-gradient">Build Your Strength.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-white/72 sm:mt-6 sm:text-lg sm:leading-8">
              Join Paul&apos;s Fitness Gym, where fitness meets passion. Train in a high-energy
              atmosphere with powerful equipment, expert support, and a community that keeps
              momentum high.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
              <button className="btn-primary w-full sm:w-auto" onClick={onOpenModal}>
                Join Now
              </button>
              <a className="btn-secondary w-full sm:w-auto" href="#pricing">
                View Plans
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-last glass-panel rounded-[2rem] p-3 shadow-glow sm:p-4"
          >
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-[1.5rem]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage.src}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    src={activeImage.src}
                    alt={activeImage.alt}
                    className="h-[300px] w-full object-cover min-[420px]:h-[340px] sm:h-[460px] lg:h-[500px]"
                    loading="eager"
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,7,0.08)_0%,rgba(7,7,7,0.78)_100%)]" />

                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3 sm:p-5">
                  <span className="rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 sm:text-xs sm:tracking-[0.24em]">
                    {activeImage.tag}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label="Previous hero image"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/35 text-sm text-white transition hover:bg-black/50 sm:h-11 sm:w-11 sm:text-base"
                    >
                      <FaArrowLeft />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next hero image"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/35 text-sm text-white transition hover:bg-black/50 sm:h-11 sm:w-11 sm:text-base"
                    >
                      <FaArrowRight />
                    </button>
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                  <p className="max-w-md text-lg font-semibold text-white sm:text-2xl">
                    Real gym energy, premium ambience, focused results in every frame.
                  </p>
                  <p className="mt-2 hidden max-w-lg text-sm leading-6 text-white/72 sm:block sm:text-base">
                    Explore the full training atmosphere of Paul&apos;s Fitness Gym through a live hero
                    slider built from your real gym photos.
                  </p>
                </div>
              </div>

              <div className="hidden gap-3 overflow-x-auto pb-1 sm:flex">
                {heroImages.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View hero image ${index + 1}`}
                    className={`relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl border transition sm:h-24 sm:w-28 ${
                      index === activeIndex
                        ? "border-ember shadow-glow"
                        : "border-white/10 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(7,7,7,0.65)_100%)]" />
                    <span className="absolute bottom-2 left-2 rounded-full bg-black/45 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/85">
                      {image.tag}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                {heroImages.map((image, index) => (
                  <button
                    key={`${image.src}-dot`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-2.5 rounded-full transition ${
                      index === activeIndex ? "w-10 bg-ember" : "w-2.5 bg-white/25"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          <div className="mt-1 grid gap-3 min-[480px]:grid-cols-3 lg:col-span-2 lg:mt-0 lg:gap-4">
            {heroStats.map((stat) => (
              <AnimatedCounter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
