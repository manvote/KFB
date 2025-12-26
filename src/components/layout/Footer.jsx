import { Link } from "react-router-dom";
import {
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import CrownIcon from "../../utils/CrownIcon";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 text-gray-400">
      {/* TOP */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-4">
        {/* BRAND */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <CrownIcon className="w-8 h-8 text-gold" />
            <h3 className="text-gold text-xl font-serif">
              KFB Events
            </h3>
          </div>

          <p className="text-sm leading-relaxed mb-6">
            Crafting royal experiences and unforgettable celebrations with
            luxury, elegance, and excellence.
          </p>

          <div className="flex gap-3">
            <SocialIcon icon={<Instagram size={16} />} />
            <SocialIcon icon={<Facebook size={16} />} />
            <SocialIcon icon={<Twitter size={16} />} />
            <SocialIcon icon={<Linkedin size={16} />} />
          </div>
        </div>

        {/* SERVICES */}
        <div>
          <h4 className="text-gold mb-4 font-medium">
            Services
          </h4>
          <ul className="space-y-3 text-sm">
            <FooterLink to="/services" label="DJ Nights" />
            <FooterLink to="/services" label="Luxury Events" />
            <FooterLink to="/services" label="Corporate Events" />
            <FooterLink to="/services" label="Wedding Events" />
            <FooterLink to="/services" label="Music Concerts" />
          </ul>
        </div>

        {/* COMPANY */}
        <div>
          <h4 className="text-gold mb-4 font-medium">
            Company
          </h4>
          <ul className="space-y-3 text-sm">
            <FooterLink to="/about" label="About Us" />
            <FooterLink to="/services" label="Services" />
            <FooterLink to="/gallery" label="Gallery" />
            <FooterLink to="/contact" label="Contact" />
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-gold mb-4 font-medium">
            Contact Us
          </h4>

          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-gold" />
              +91 98765 43210
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-gold" />
              info@kfbevents.com
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={16} className="text-gold" />
              Mumbai, Maharashtra, India
            </li>
          </ul>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="border-t border-gray-800" />

      {/* BOTTOM */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-sm">
        <p>© 2025 KFB Events. All rights reserved.</p>

        <div className="flex gap-6 mt-3 md:mt-0">
          <span className="hover:text-gold cursor-pointer">
            Privacy Policy
          </span>
          <span className="hover:text-gold cursor-pointer">
            Terms of Service
          </span>
        </div>
      </div>
    </footer>
  );
}

/* ---------- SMALL COMPONENTS ---------- */

function FooterLink({ to, label }) {
  return (
    <li>
      <Link
        to={to}
        className="hover:text-gold transition"
      >
        {label}
      </Link>
    </li>
  );
}

function SocialIcon({ icon }) {
  return (
    <div className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-700 hover:border-gold hover:text-gold transition-all cursor-pointer">
      {icon}
    </div>
  );
}
