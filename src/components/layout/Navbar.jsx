import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import CrownIcon from "../../utils/CrownIcon";

const navItemClass = ({ isActive }) =>
  `relative font-medium transition-colors duration-300
   ${
     isActive
       ? "text-yellow-400"
       : "text-white hover:text-yellow-400"
   }
   after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full
   after:origin-left after:scale-x-0 after:bg-yellow-400 after:transition-transform after:duration-300
   hover:after:scale-x-100
   ${isActive ? "after:scale-x-100" : ""}`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 z-50 w-full bg-black/80 backdrop-blur">
      <div className="container mx-auto flex items-center justify-between py-4 px-4">

        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-2 text-yellow-400 text-xl font-serif"
        >
          <CrownIcon className="w-8 h-8 text-gold" />
          KFB Events
        </NavLink>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10">
          <NavLink to="/" className={navItemClass}>Home</NavLink>
          <NavLink to="/about" className={navItemClass}>About</NavLink>
          <NavLink to="/services" className={navItemClass}>Services</NavLink>
          <NavLink to="/gallery" className={navItemClass}>Gallery</NavLink>
          <NavLink to="/contact" className={navItemClass}>Contact</NavLink>
        </ul>

        {/* Desktop Button */}
        <button
          onClick={() => navigate("/contact")}
          className="btn-gold hidden md:block"
        >
          Book Your Event
        </button>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-2xl text-white"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* Mobile Menu */}
        {open && (
          <div className="absolute top-full left-0 w-full bg-black border-t border-gray-800 md:hidden">
            <ul className="flex flex-col items-center gap-6 py-8">
              <NavLink to="/" onClick={() => setOpen(false)} className={navItemClass}>
                Home
              </NavLink>

              <NavLink to="/about" onClick={() => setOpen(false)} className={navItemClass}>
                About
              </NavLink>

              <NavLink to="/services" onClick={() => setOpen(false)} className={navItemClass}>
                Services
              </NavLink>

              <NavLink to="/gallery" onClick={() => setOpen(false)} className={navItemClass}>
                Gallery
              </NavLink>

              <NavLink to="/contact" onClick={() => setOpen(false)} className={navItemClass}>
                Contact
              </NavLink>

              <button
                onClick={() => {
                  setOpen(false);
                  navigate("/contact");
                }}
                className="btn-gold w-11/12"
              >
                Book Your Event
              </button>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
