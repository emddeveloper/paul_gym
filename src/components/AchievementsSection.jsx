import { achievements, testimonials } from "../data/siteData";
import AnimatedCounter from "./AnimatedCounter";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function AchievementsSection() {
  return (
    <Reveal as="section" className="section-shell section-spacing">
      <SectionHeading
        tag="Achievements & Trust"
        title="The social proof new members look for before they commit."
        description="High ratings, strong reviews, visible transformations, and supportive member experiences help turn a gym search into a visit."
        align="center"
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {achievements.map((item) => (
          <AnimatedCounter
            key={item.label}
            value={item.value}
            suffix={item.suffix}
            decimals={item.value % 1 !== 0 ? 1 : 0}
            label={item.label}
          />
        ))}
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <div key={testimonial.author} className="glass-panel rounded-[2rem] p-6">
            <p className="text-lg leading-8 text-white/80">&quot;{testimonial.quote}&quot;</p>
            <p className="mt-6 text-sm uppercase tracking-[0.24em] text-white/45">{testimonial.author}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

export default AchievementsSection;
