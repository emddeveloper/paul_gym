import { AnimatePresence, motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";

function MembershipModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/80 p-3 pt-24 sm:items-center sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="glass-panel relative w-full max-w-md rounded-[1.5rem] p-4 shadow-glow sm:rounded-[2rem] sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="absolute left-4 top-0 -translate-y-1/2 rounded-full bg-gradient-to-r from-neon to-ember px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white shadow-glow sm:left-6">
              33% Off Yearly Membership
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close membership modal"
              className="absolute right-3 top-3 rounded-full border border-white/10 bg-white/10 p-2.5 text-sm text-white sm:right-5 sm:top-5 sm:p-3"
            >
              <FaTimes />
            </button>

            <span className="section-tag">Membership Offer</span>
            <h3 className="mt-4 pr-10 font-display text-2xl font-semibold text-white sm:mt-5 sm:text-3xl">
              Join Paul&apos;s Fitness Gym
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/65 sm:text-[15px]">
              Fill in your details and we&apos;ll call you back with the best plan.
            </p>

            <form className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-ember sm:rounded-2xl"
              />
              <input
                type="tel"
                placeholder="Mobile Number"
                className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-ember sm:rounded-2xl"
              />
              <select className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-ember sm:col-span-2 sm:rounded-2xl">
                <option>Choose a plan</option>
                <option>Basic Plan</option>
                <option>Standard Plan</option>
                <option>Premium Plan</option>
              </select>
              <button type="button" className="btn-primary mt-1 text-sm sm:col-span-2">
                Request Membership Callback
              </button>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default MembershipModal;
