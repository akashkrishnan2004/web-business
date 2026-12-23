import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { navLinks } from "../Data/Data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const link = ({ isActive }) =>
    `py-2 font-medium hover:underline ${isActive ? "text-brand underline underline-offset-8" : "text-ink"}`;

  return (
    <header className="sticky top-0 z-50 bg-brand p-3" onKeyDown={(e) => e.key === "Escape" && close()}>
      <nav aria-label="Main" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 rounded-2xl bg-mist px-5 py-3">
        <Link to="/" onClick={close} className="flex items-center gap-2 text-lg font-extrabold text-ink">
          <span aria-hidden="true" className="rounded-lg bg-brand px-2 text-white">AA</span>
          DOUBLE AA STACK
        </Link>
        <button onClick={() => setOpen(!open)} className="rounded-lg p-2 text-ink lg:hidden" aria-label="Menu" aria-expanded={open} aria-controls="menu">
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
        <div id="menu" className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-8`}>
          {navLinks.map((item) => (
            <NavLink key={item.id} to={item.path} end={item.path === "/"} onClick={close} className={link}>
              {item.label}
            </NavLink>
          ))}
          <Link to="/contact" onClick={close} className="flex w-fit items-center gap-2 rounded-lg border-2 border-ink bg-brand px-5 py-2 font-bold text-white">
            Let’s Talk <ArrowRight size={17} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
