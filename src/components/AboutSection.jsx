import { FaMapMarkerAlt, FaRegCalendarAlt, FaStar } from "react-icons/fa";
import { aboutFeatureImage } from "../data/siteData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const highlights = [
  {
    icon: FaRegCalendarAlt,
    title: "Established in 2023",
    text: "A fast-growing name in fitness with a strong local reputation.",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Prime Howrah Location",
    text: "Near Ranihati More, Nabaghara, with convenient access from NH16 Road.",
  },
  {
    icon: FaStar,
    title: "Highly Rated Atmosphere",
    text: "Known for excellent equipment, spacious interiors, and member satisfaction.",
  },
];

function AboutSection() {
  return (
    <Reveal as="section" id="about" className="section-shell section-spacing">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="relative">
          <div className="absolute -left-4 -top-4 h-32 w-32 rounded-full bg-neon/25 blur-3xl" />
          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-4 shadow-glow">
            <img
              src={aboutFeatureImage}
              alt="Interior of Paul's Fitness Gym"
              className="h-[560px] w-full rounded-[1.5rem] object-cover"
              loading="lazy"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-[1.5rem] border border-white/10 bg-black/55 p-6 backdrop-blur-md">
              <p className="text-sm uppercase tracking-[0.32em] text-white/45">Why Members Stay</p>
              <p className="mt-3 text-xl font-semibold text-white">
                Spacious layout, modern equipment, and trainer support that feels personal.
              </p>
            </div>
          </div>
        </div>

        <div>
          <SectionHeading
            tag="About Paul's Fitness Gym"
            title="Built for serious progress and a better training experience."
            description="Paul&apos;s Fitness Gym is one of the fastest growing fitness centers in Howrah, known for its spacious layout, modern equipment, and expert trainers. Whether you&apos;re a beginner or athlete, we help you achieve your fitness goals."
          />

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/68">
            Located near Ranihati More, Nabaghara, this gym has quickly become one of the
            best-rated fitness spaces in the area. Every detail is designed around customer
            satisfaction, confidence, and practical results that members can feel week after week.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div key={title} className="glass-panel rounded-3xl p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-neon/20 to-ember/20 text-ember">
                  <Icon />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default AboutSection;
