import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FaSearchPlus, FaTimes } from "react-icons/fa";
import { galleryImages } from "../data/siteData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <Reveal as="section" id="gallery" className="section-shell section-spacing">
      <SectionHeading
        tag="Gallery"
        title="A training space that looks as strong as it feels."
        description="Explore the energy, equipment, and atmosphere behind Paul&apos;s Fitness Gym through a premium, immersive gallery."
      />

      <div className="mt-14 columns-1 gap-5 sm:columns-2 xl:columns-3">
        {galleryImages.map((image, index) => (
          <motion.button
            key={image.src}
            type="button"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            onClick={() => setSelectedImage(image)}
            className="group relative mb-5 block w-full overflow-hidden rounded-[2rem] border border-white/10"
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="w-full object-cover transition duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_25%,rgba(7,7,7,0.82)_100%)] opacity-90" />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
              <p className="text-left text-sm font-medium text-white sm:text-base">{image.alt}</p>
              <span className="rounded-full border border-white/15 bg-white/10 p-3 text-white">
                <FaSearchPlus />
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedImage ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              type="button"
              aria-label="Close preview"
              className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/10 p-3 text-white"
              onClick={() => setSelectedImage(null)}
            >
              <FaTimes />
            </button>
            <motion.img
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-h-[85vh] w-full max-w-5xl rounded-[2rem] object-cover"
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Reveal>
  );
}

export default GallerySection;
