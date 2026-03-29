import { FaClock, FaUsers } from "react-icons/fa";
import { slots } from "../data/siteData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function TimingSection() {
  return (
    <Reveal as="section" className="section-shell section-spacing">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeading
          tag="Timings & Slots"
          title="Flexible training windows for every routine."
          description="Whether you want quiet early sessions or high-energy evening workouts, Paul&apos;s Fitness Gym gives members clear timing options that fit real schedules."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {slots.map((slot) => (
            <div key={slot.label} className="glass-panel rounded-[2rem] p-6">
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-neon/20 to-ember/20 text-ember">
                  {slot.badge === "Peak Hours" ? <FaUsers /> : <FaClock />}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                    slot.badge === "Peak Hours"
                      ? "bg-amber-500/15 text-amber-300"
                      : "bg-emerald-500/15 text-emerald-300"
                  }`}
                >
                  {slot.badge}
                </span>
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-white">{slot.label}</h3>
              <p className="mt-3 text-white/65">{slot.time}</p>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default TimingSection;
