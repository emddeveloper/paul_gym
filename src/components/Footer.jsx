import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { brandLogo, navLinks } from "../data/siteData";

function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <div className="glass-panel inline-flex items-center gap-3 rounded-2xl px-3 py-2">
            <img
              src={brandLogo}
              alt="Paul's Fitness Gym logo"
              className="h-11 w-11 rounded-xl object-cover"
            />
            <p className="text-sm uppercase tracking-[0.32em] text-white/45">Paul&apos;s Fitness Gym</p>
          </div>
          <h3 className="mt-3 font-display text-3xl font-semibold text-white">
            Train Hard. Stay Strong.
          </h3>
          <p className="mt-4 max-w-xl text-white/58">
            A premium fitness destination in Howrah focused on strength, consistency, and member-first support.
          </p>
        </div>

        <div className="flex flex-col gap-6 lg:items-end">
          <div className="flex flex-wrap gap-5">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-white/65 transition hover:text-white">
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex gap-3">
            {[FaInstagram, FaFacebookF, FaYoutube].map((Icon, index) => (
              <a
                key={index}
                href="/"
                onClick={(event) => event.preventDefault()}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/75 transition hover:border-ember/30 hover:text-white"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
