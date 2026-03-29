import { useMemo, useState } from "react";
import { FaCalculator } from "react-icons/fa";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function BmiCalculatorSection() {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);

  const bmi = useMemo(() => {
    const heightInMeters = height / 100;
    return weight / (heightInMeters * heightInMeters);
  }, [height, weight]);

  const category = useMemo(() => {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Healthy Range";
    if (bmi < 30) return "Overweight";
    return "Obese";
  }, [bmi]);

  return (
    <Reveal as="section" className="section-shell section-spacing">
      <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <SectionHeading
          tag="BMI Calculator"
          title="Give visitors an instant, useful fitness interaction."
          description="A quick BMI tool helps users engage before they commit. It creates value up front while guiding them toward a conversation with the gym."
        />

        <div className="glass-panel rounded-[2rem] p-6 shadow-glow sm:p-8">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-neon/20 to-ember/20 text-xl text-ember">
              <FaCalculator />
            </span>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-white/45">Instant Check</p>
              <h3 className="text-2xl font-semibold text-white">Body Mass Index</h3>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-white/65">Height (cm)</span>
              <input
                type="range"
                min="120"
                max="220"
                value={height}
                onChange={(event) => setHeight(Number(event.target.value))}
                className="mt-4 w-full"
              />
              <div className="mt-2 text-2xl font-semibold text-white">{height} cm</div>
            </label>

            <label className="block">
              <span className="text-sm font-medium text-white/65">Weight (kg)</span>
              <input
                type="range"
                min="35"
                max="160"
                value={weight}
                onChange={(event) => setWeight(Number(event.target.value))}
                className="mt-4 w-full"
              />
              <div className="mt-2 text-2xl font-semibold text-white">{weight} kg</div>
            </label>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-white/45">Your BMI</p>
              <p className="mt-3 text-4xl font-semibold text-white">{bmi.toFixed(1)}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-white/45">Category</p>
              <p className="mt-3 text-2xl font-semibold text-gradient">{category}</p>
            </div>
          </div>

          <p className="mt-6 text-sm leading-7 text-white/55">
            BMI is a simple estimate and not a full health diagnosis. Use it as a starting point,
            then pair it with a trainer-led plan for better insight.
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export default BmiCalculatorSection;
