import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "./Container";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Offerings" },
  { href: "#contact", label: "Connect" },
] as const;

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled
          ? "border-white/10 bg-black/60 shadow-[0_1px_0_rgba(255,255,255,0.06)] backdrop-blur"
          : "border-transparent bg-black/40 backdrop-blur"
      }`}
    >
      <Container className="flex items-center justify-between py-4">
        <a
          href="#top"
          className="font-display text-[1.15rem] font-semibold tracking-tight text-gray-100 sm:text-xl"
        >
          Bhakti Circle
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-gray-300 transition-colors hover:text-gray-100"
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark"
          >
            Join
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-gray-100 transition-colors hover:bg-white/10 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-white/10 bg-[#0a0a0a] md:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="rounded-md px-3 py-3 text-base font-medium text-gray-100 transition-colors hover:bg-white/10"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-2 inline-flex items-center justify-center rounded-md bg-brand px-3 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark"
              onClick={() => setOpen(false)}
            >
              Join
            </a>
          </Container>
        </div>
      )}
    </header>
  );
}

export default Navbar;
