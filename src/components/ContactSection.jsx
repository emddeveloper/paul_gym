import { FaMapMarkerAlt, FaPhoneAlt, FaRegClock, FaWhatsapp } from "react-icons/fa";
import { contactInfo } from "../data/siteData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function ContactSection() {
  return (
    <Reveal as="section" id="contact" className="section-shell section-spacing">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div>
          <SectionHeading
            tag="Contact"
            title="Visit, enquire, or book your first session."
            description="Make it easy for visitors to take the next step with clear location details, a quick enquiry form, and instant action buttons."
          />

          <div className="mt-8 space-y-4">
            <div className="glass-panel rounded-3xl p-5">
              <div className="flex items-start gap-4">
                <span className="mt-1 text-ember">
                  <FaMapMarkerAlt />
                </span>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-white/45">Address</p>
                  <p className="mt-2 text-white/78">{contactInfo.address}</p>
                </div>
              </div>
            </div>
            <div className="glass-panel rounded-3xl p-5">
              <div className="flex items-start gap-4">
                <span className="mt-1 text-ember">
                  <FaRegClock />
                </span>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-white/45">Timings</p>
                  <p className="mt-2 text-white/78">{contactInfo.timings}</p>
                </div>
              </div>
            </div>
            <div className="glass-panel rounded-3xl p-5">
              <div className="flex items-start gap-4">
                <span className="mt-1 text-ember">
                  <FaPhoneAlt />
                </span>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-white/45">Phone</p>
                  <p className="mt-2 text-white/78">{contactInfo.phoneDisplay}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a className="btn-primary" href={contactInfo.whatsappHref} target="_blank" rel="noreferrer">
              <FaWhatsapp className="mr-2" />
              WhatsApp
            </a>
            <a className="btn-secondary" href={contactInfo.phoneHref}>
              <FaPhoneAlt className="mr-2" />
              Call Now
            </a>
          </div>

          <p className="mt-4 text-sm text-white/45">
            Phone number is set as a placeholder in the code and can be replaced with the official gym contact.
          </p>
        </div>

        <div className="space-y-6">
          <div className="glass-panel rounded-[2rem] p-6">
            <h3 className="text-2xl font-semibold text-white">Send an enquiry</h3>
            <form className="mt-6 grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Your Name"
                className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-ember"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-ember"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-ember sm:col-span-2"
              />
              <textarea
                rows="5"
                placeholder="Tell us about your goal"
                className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-ember sm:col-span-2"
              />
              <button type="button" className="btn-primary sm:col-span-2">
                Submit Enquiry
              </button>
            </form>
          </div>

          <div className="glass-panel overflow-hidden rounded-[2rem] p-2">
            <iframe
              title="Paul's Fitness Gym location"
              src="https://www.google.com/maps?q=Near%20Ranihati%20More%2C%20NH16%20Road%2C%20Nabaghara%2C%20Howrah%2C%20West%20Bengal%20711322&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full rounded-[1.4rem] border-0"
            />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default ContactSection;
