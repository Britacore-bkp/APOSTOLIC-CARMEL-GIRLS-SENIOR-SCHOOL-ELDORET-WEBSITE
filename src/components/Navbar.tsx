import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const aboutLinks = [
  { href: "/#about", label: "About Us" },
  { href: "/life-at-carmel", label: "Life at ACGSS" },
  { href: "/life-at-carmel#facilities", label: "Our Facilities" },
  { href: "/staff", label: "Staff" },
  { href: "/alumni", label: "Alumni" },
];

const curriculaLinks = [
  { href: "/curricula", label: "Curricula" },
  { href: "/life-at-carmel#activities", label: "Co-Curricular" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const solid = scrolled || !isHome || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        solid ? "glass shadow-soft border-b border-border/60 py-3" : "bg-transparent py-5"
      )}
    >
      <nav aria-label="Main navigation" className="container flex items-center justify-between gap-2">
        <Link
          to="/"
          className={cn(
            "flex items-center gap-3 font-display text-xl md:text-2xl font-semibold tracking-tight transition-colors leading-tight",
            solid ? "text-primary" : "text-white"
          )}
        >
          <span className="w-12 h-12 inline-flex items-center justify-center shrink-0">
            <img
              src="/logo.png"
              alt="Apostolic Carmel Girls' Senior School, Eldoret logo"
              className="max-w-full max-h-full object-contain"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </span>
          <span>
            <span className="text-[maroon]">Apostolic Carmel</span><span className="text-accent">.</span>
            <span className={cn("block text-[10px] sm:text-[12px] tracking-[0.12em] sm:tracking-[0.2em] uppercase font-sans font-medium opacity-70 text-[maroon]")}>
              Girls' Senior School Eldoret
            </span>
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-7">
          <li>
            <Link
              to="/"
              className={cn(
                "text-sm font-medium relative group transition-colors",
                solid ? "text-foreground/80 hover:text-primary" : "text-white/90 hover:text-white"
              )}
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          </li>
          <NavDropdown
            id="about"
            label="About"
            items={aboutLinks}
            solid={solid}
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
          />
          <NavDropdown
            id="curricula"
            label="Curricula"
            items={curriculaLinks}
            solid={solid}
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
          />
          <li>
            <Link
              to="/#events"
              className={cn(
                "text-sm font-medium relative group transition-colors",
                solid ? "text-foreground/80 hover:text-primary" : "text-white/90 hover:text-white"
              )}
            >
              Events & News
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          </li>
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/admissions"
            className={cn(
              "inline-flex items-center px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
              "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            )}
          >

            Admissions
          </Link>
          <Link
            to="/join-our-community"
            className={cn(
              "inline-flex items-center px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
              solid
                ? "bg-accent text-accent-foreground hover:bg-accent/90 hover:shadow-elegant"
                : "bg-accent text-accent-foreground hover:bg-accent/90"
            )}
          >
           Vacancies
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className={cn("lg:hidden p-2", solid ? "text-primary" : "text-white")}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        hidden={!open}
        className={cn(
          "lg:hidden bg-background overflow-y-auto overscroll-contain",
          open ? "max-h-[calc(100dvh-100px)] mt-4" : "max-h-0"
        )}
      >
        <ul className="container flex flex-col gap-1 pb-4">
          <li>
            <Link to="/admissions" onClick={() => setOpen(false)} className="block rounded-full bg-primary px-5 py-3 text-center font-semibold text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              Admissions
            </Link>
          </li>
          <li>
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="block py-3 px-4 rounded-lg text-foreground hover:bg-secondary transition-colors"
            >
              Home
            </Link>
          </li>
          <MobileGroup label="About" items={aboutLinks} onNavigate={() => setOpen(false)} />
          <MobileGroup label="Curricula" items={curriculaLinks} onNavigate={() => setOpen(false)} />
          <li>
            <Link
              to="/#events"
              onClick={() => setOpen(false)}
              className="block py-3 px-4 rounded-lg text-foreground hover:bg-secondary transition-colors"
            >
              Events & News
            </Link>
          </li>
          <li><Link
            to="/join-our-community"
            onClick={() => setOpen(false)}
            className="mx-4 inline-flex items-center justify-center px-5 py-3 rounded-full bg-accent text-accent-foreground font-medium"
          >
            Vacancies
          </Link></li>
        </ul>
      </div>
    </header>
  );
};

const NavDropdown = ({
  id,
  label,
  items,
  solid,
  activeMenu,
  setActiveMenu,
}: {
  id: string;
  label: string;
  items: { href: string; label: string }[];
  solid: boolean;
  activeMenu: string | null;
  setActiveMenu: (id: string | null) => void;
}) => {
  const isOpen = activeMenu === id;

  return (
    <li
      className="relative"
      onMouseEnter={() => setActiveMenu(id)}
      onMouseLeave={() => setActiveMenu(null)}
    >
      <button
        type="button"
        onClick={() => setActiveMenu(isOpen ? null : id)}
        className={cn(
          "group inline-flex items-center gap-1.5 text-sm font-medium transition-colors",
          solid ? "text-foreground/80 hover:text-primary" : "text-white/90 hover:text-white"
        )}
        aria-expanded={isOpen}
      >
        {label}
        <ChevronDown size={15} className={cn("transition-transform duration-300", isOpen && "rotate-180")} />
        <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
      </button>

      <div
        className={cn(
          "absolute left-1/2 top-full mt-4 w-56 -translate-x-1/2 rounded-xl border border-border/70 bg-card/95 p-2 shadow-elegant backdrop-blur transition-all duration-300",
          isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        )}
      >
        {items.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            onClick={() => setActiveMenu(null)}
            className="block rounded-lg px-4 py-3 text-sm font-medium text-foreground/80 hover:bg-secondary hover:text-primary transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </li>
  );
};

const MobileGroup = ({
  label,
  items,
  onNavigate,
}: {
  label: string;
  items: { href: string; label: string }[];
  onNavigate: () => void;
}) => (
  <li className="py-2">
    <p className="px-4 pb-1 text-xs font-semibold tracking-widest uppercase text-accent">{label}</p>
    <div className="grid gap-1">
      {items.map((item) => (
        <Link
          key={item.href}
          to={item.href}
          onClick={onNavigate}
          className="block rounded-lg px-4 py-2.5 text-sm text-foreground/80 hover:bg-secondary hover:text-primary transition-colors"
        >
          {item.label}
        </Link>
      ))}
    </div>
  </li>
);
