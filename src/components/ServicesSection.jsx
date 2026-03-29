import { motion } from "framer-motion";
import { services } from "../data/siteData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function ServicesSection() {
  return (
    <Reveal as="section" id="services" className="section-shell section-spacing">
      <SectionHeading
        tag="Services"
        title="Everything you need for strength, fat loss, endurance, and consistency."
        description="From foundational workouts to specialized transformation plans, Paul&apos;s Fitness Gym combines expert guidance with a premium training floor built for progress."
        align="center"
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {services.map(({ title, description, icon: Icon }, index) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="group glass-panel rounded-[2rem] p-6 transition duration-300 hover:-translate-y-1 hover:border-ember/30 hover:bg-white/[0.08]"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-neon/20 to-ember/20 text-xl text-roseglow transition duration-300 group-hover:scale-110">
              <Icon />
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-white">{title}</h3>
            <p className="mt-3 text-base leading-7 text-white/62">{description}</p>
          </motion.div>
        ))}
      </div>
    </Reveal>
  );
}

export default ServicesSection;
