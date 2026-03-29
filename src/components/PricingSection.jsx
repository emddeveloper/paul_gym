import { FaCheck, FaFire } from "react-icons/fa";
import { pricingPlans } from "../data/siteData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function PricingSection({ onOpenModal }) {
  return (
    <Reveal as="section" id="pricing" className="section-shell section-spacing">
      <SectionHeading
        tag="Membership Plans"
        title="Pricing that turns interest into action."
        description="Choose the membership that matches your training style. Every plan is designed to move new visitors toward commitment with clear value and visible benefits."
        align="center"
      />

      <div className="mt-14 grid gap-6 xl:grid-cols-3">
        {pricingPlans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-[2rem] border p-8 shadow-glow ${
              plan.isPopular
                ? "border-ember/40 bg-gradient-to-b from-white/10 to-white/5"
                : "border-white/10 bg-white/[0.04]"
            }`}
          >
            {plan.isPopular ? (
              <span className="absolute right-6 top-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-neon to-ember px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-white">
                <FaFire />
                Most Popular
              </span>
            ) : null}

            <p className="text-sm uppercase tracking-[0.28em] text-white/45">{plan.name}</p>
            <div className="mt-6 flex items-end gap-2">
              <span className="text-5xl font-semibold text-white">{plan.price}</span>
              <span className="pb-2 text-sm text-white/55">{plan.period}</span>
            </div>
            <p className="mt-4 text-base leading-7 text-white/62">{plan.description}</p>

            <div className="mt-8 space-y-4">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3 text-white/78">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/15 text-sm text-emerald-300">
                    <FaCheck />
                  </span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <button className="btn-primary mt-10 w-full" onClick={onOpenModal}>
              Join {plan.name.replace(" Plan", "")}
            </button>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

export default PricingSection;
