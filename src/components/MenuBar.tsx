import { useEffect, useRef, useState } from "react";
import { navSections } from "../data/portfolio";

/** ASCII wordmark that scrolls back to the top of the page. */
function Logo() {
  return (
    <a href="#top" aria-label="Aditya Deshpande — back to top" className="ascii-brand">
      <span aria-hidden="true">[AD]</span>
    </a>
  );
}

export default function MenuBar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(navSections[0].id);
  const navRef = useRef<HTMLElement>(null);

  // Close the mobile menu on Escape or outside click.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  // Highlight the section that has reached the top of the viewport.
  useEffect(() => {
    const onScroll = () => {
      const line = 96;
      let current = navSections[0].id;
      for (const s of navSections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      const doc = document.documentElement;
      // At the very bottom the short last section may never reach the top line.
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        current = navSections[navSections.length - 1].id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="menubar">
      <nav
        ref={navRef}
        aria-label="Main"
        className="container-site relative flex h-full items-center justify-between gap-2"
      >
        <Logo />
        <ul className="hidden items-center gap-1 md:flex">
          {navSections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "location" : undefined}
                className={`menubar-link${active === s.id ? " active" : ""}`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="menubar-link md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "[x]" : "[menu]"}
        </button>

        {open && (
          <div id="mobile-menu" className="menu-panel absolute left-0 right-0 top-[calc(100%+2px)] md:hidden">
            <ul>
              {navSections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={active === s.id ? "location" : undefined}
                    className={`menubar-link block w-full px-3 py-2.5${active === s.id ? " active" : ""}`}
                    onClick={() => setOpen(false)}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
