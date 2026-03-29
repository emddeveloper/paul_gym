import { useState } from "react";
import {
  transformationAfterImage,
  transformationBeforeImage,
} from "../data/siteData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function TransformationSection({ onOpenModal }) {
  const [position, setPosition] = useState(52);

  return (
    <Reveal as="section" className="section-shell section-spacing">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <SectionHeading
            tag="Transformation Story"
            title="Show visible proof, not just promises."
            description="This before-and-after comparison adds a strong conversion moment by helping visitors visualize real progress. It turns interest into belief."
          />
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/65">
            From first-day uncertainty to stronger movement, better posture, and improved
            confidence, Paul&apos;s Fitness Gym is designed to make transformation feel achievable.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="btn-primary" onClick={onOpenModal}>
              Start Your Transformation
            </button>
            <a className="btn-secondary" href="#contact">
              Talk to a Trainer
            </a>
          </div>
        </div>

        <div className="glass-panel rounded-[2rem] p-4 shadow-glow">
          <div className="relative overflow-hidden rounded-[1.5rem]">
            <img
              src={transformationAfterImage}
              alt="After transformation"
              className="h-[420px] w-full object-cover"
              loading="lazy"
            />
            <div
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${position}%` }}
            >
              <img
                src={transformationBeforeImage}
                alt="Before transformation"
                className="h-[420px] w-[900px] max-w-none object-cover"
                loading="lazy"
              />
              <div className="absolute inset-y-0 right-0 w-px bg-white/70" />
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent_0%,rgba(7,7,7,0.85)_100%)] p-6">
              <div className="flex items-center justify-between text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
                <span>Before</span>
                <span>After</span>
              </div>
            </div>
          </div>

          <div className="mt-5 px-2">
            <input
              type="range"
              min="0"
              max="100"
              value={position}
              onChange={(event) => setPosition(Number(event.target.value))}
              className="w-full"
              aria-label="Transformation slider"
            />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default TransformationSection;
