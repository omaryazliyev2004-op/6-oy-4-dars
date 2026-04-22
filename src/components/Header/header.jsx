import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white">
      <div className="max-w-[1140px] mx-auto px-4 py-6 flex items-center justify-between">
        <Link to="/">
          <img src="/img/logo.svg" alt="logo" />
        </Link>

        <nav className="hidden lg:flex items-center gap-10 text-[16px] text-[#4F5665]">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "text-[#F53838] transition" : "hover:text-[#F53838] transition"
            }
          >
            About
          </NavLink>
          <NavLink
            to="/features"
            className={({ isActive }) =>
              isActive ? "text-[#F53838] transition" : "hover:text-[#F53838] transition"
            }
          >
            Features
          </NavLink>
          <NavLink
            to="/pricing"
            className={({ isActive }) =>
              isActive ? "text-[#F53838] transition" : "hover:text-[#F53838] transition"
            }
          >
            Pricing
          </NavLink>
          <NavLink
            to="/testimonials"
            className={({ isActive }) =>
              isActive ? "text-[#F53838] transition" : "hover:text-[#F53838] transition"
            }
          >
            Testimonials
          </NavLink>
          <NavLink
            to="/help"
            className={({ isActive }) =>
              isActive ? "text-[#F53838] transition" : "hover:text-[#F53838] transition"
            }
          >
            Help
          </NavLink>
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <button className="text-[#0B132A] font-medium hover:text-[#F53838] transition">
            Sign In
          </button>
          <button className="px-6 py-2 border border-[#F53838] text-[#F53838] rounded-full hover:bg-[#F53838] hover:text-white transition">
            Sign Up
          </button>
        </div>

        <div className="lg:hidden">
          <button type="button" onClick={() => setIsOpen(!isOpen)}>
            <svg
              className="w-6 h-6 text-[#0B132A]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden max-w-[1140px] mx-auto px-4 pb-6 flex flex-col gap-3">
          <NavLink
            to="/"
            end
            onClick={() => setIsOpen(false)}
            className="text-[#4F5665] hover:text-[#F53838] transition"
          >
            About
          </NavLink>
          <NavLink
            to="/features"
            onClick={() => setIsOpen(false)}
            className="text-[#4F5665] hover:text-[#F53838] transition"
          >
            Features
          </NavLink>
          <NavLink
            to="/pricing"
            onClick={() => setIsOpen(false)}
            className="text-[#4F5665] hover:text-[#F53838] transition"
          >
            Pricing
          </NavLink>
          <NavLink
            to="/testimonials"
            onClick={() => setIsOpen(false)}
            className="text-[#4F5665] hover:text-[#F53838] transition"
          >
            Testimonials
          </NavLink>
          <NavLink
            to="/help"
            onClick={() => setIsOpen(false)}
            className="text-[#4F5665] hover:text-[#F53838] transition"
          >
            Help
          </NavLink>
        </div>
      )}
    </header>
  );
}
