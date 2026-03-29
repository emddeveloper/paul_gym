import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

function AnimatedCounter({ value, suffix = "", decimals = 0, label }) {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => latest.toFixed(decimals));
  const inView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!inView) return undefined;

    const controls = animate(motionValue, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
    });

    return () => controls.stop();
  }, [inView, motionValue, value]);

  return (
    <div ref={ref} className="glass-panel rounded-3xl p-5 text-center shadow-glow">
      <div className="text-3xl font-semibold text-white sm:text-4xl">
        <motion.span>{rounded}</motion.span>
        <span className="text-ember">{suffix}</span>
      </div>
      <p className="mt-2 text-sm uppercase tracking-[0.24em] text-white/45">{label}</p>
    </div>
  );
}

export default AnimatedCounter;
