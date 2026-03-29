import { FaWhatsapp } from "react-icons/fa";
import { contactInfo } from "../data/siteData";

function StickyJoinButton() {
  return (
    <div className="fixed bottom-5 right-5 z-[60]">
      <a
        href={contactInfo.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-[0_18px_50px_rgba(37,211,102,0.35)] transition hover:scale-105 hover:bg-[#20c15b]"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}

export default StickyJoinButton;
