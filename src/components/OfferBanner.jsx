import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaBolt, FaTimes } from "react-icons/fa";

function OfferBanner({ onOpenModal, isVisible, onClose, onHeightChange }) {
  const bannerRef = useRef(null);

  useEffect(() => {
    if (!isVisible) {
      onHeightChange?.(0);
      return undefined;
    }

    const element = bannerRef.current;
    if (!element) return undefined;

    const updateHeight = () => onHeightChange?.(element.offsetHeight);
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(element);

    return () => {
      observer.disconnect();
      onHeightChange?.(0);
    };
  }, [isVisible, onHeightChange]);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          ref={bannerRef}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-x-0 top-0 z-50 border-b border-ember/20 bg-gradient-to-r from-neon/95 via-[#1a0c08]/95 to-ember/95 backdrop-blur-xl"
        >
          <div className="section-shell flex flex-col gap-3 py-3 text-sm text-white sm:flex-row sm:items-center">
            <div className="flex min-w-0 flex-1 items-start gap-3 sm:items-center">
              <span className="rounded-full bg-white/10 p-2">
                <FaBolt className="text-roseglow" />
              </span>
              <p className="pr-2 leading-6">
                Limited-time offer:{" "}
                <span className="font-semibold text-white">
                  Free body assessment + starter diet guide
                </span>{" "}
                with selected memberships.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
              <button
                className="btn-secondary !px-4 !py-2.5 text-xs sm:!px-5 sm:text-sm"
                onClick={onOpenModal}
              >
                Claim Offer
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close offer banner"
                className="rounded-full border border-white/15 bg-white/10 p-3 text-white transition hover:bg-white/15"
              >
                <FaTimes />
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default OfferBanner;
