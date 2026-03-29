import { motion } from "framer-motion";
import { trainers } from "../data/siteData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function TrainersSection() {
  return (
    <Reveal as="section" className="section-shell section-spacing">
      <SectionHeading
        tag="Expert Trainers"
        title="Meet the coaches behind the motivation."
        description="Members stay consistent when trainers combine expert guidance, approachable energy, and real attention to individual goals."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {trainers.map((trainer, index) => (
          <motion.article
            key={trainer.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="group glass-panel overflow-hidden rounded-[2rem]"
          >
            <div className="overflow-hidden">
              <img
                src={trainer.image}
                alt={trainer.name}
                loading="lazy"
                className="h-[360px] w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-white/45">{trainer.role}</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">{trainer.name}</h3>
            </div>
          </motion.article>
        ))}
      </div>
    </Reveal>
  );
}

export default TrainersSection;
