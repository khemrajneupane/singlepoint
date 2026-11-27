import { useEffect, useState } from "react";
import { company, hero } from "../components/Content";
import Button from "./Button";

export default function Header() {
  const [visible, setVisible] = useState(true);
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(hero.cta.subject)}`;

  useEffect(() => {
    let previousY = window.scrollY;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let revealFrame: number | undefined;

    const updateHeader = () => {
      const currentY = window.scrollY;
      const isAtTop = currentY < 24;
      const scrollDifference = currentY - previousY;

      if (isAtTop) {
        if (hideTimer) window.clearTimeout(hideTimer);
        hideTimer = undefined;
        setVisible(true);
      } else if (Math.abs(scrollDifference) > 8) {
        if (scrollDifference < 0) {
          if (hideTimer) window.clearTimeout(hideTimer);
          hideTimer = undefined;
          if (revealFrame) window.cancelAnimationFrame(revealFrame);
          revealFrame = window.requestAnimationFrame(() => setVisible(true));
        } else {
          if (hideTimer) window.clearTimeout(hideTimer);
          hideTimer = window.setTimeout(() => setVisible(false), 140);
        }
      }

      previousY = currentY;
    };

    const updateFromPointer = (event: MouseEvent) => {
      if (event.clientY <= 48) {
        if (hideTimer) window.clearTimeout(hideTimer);
        hideTimer = undefined;
        setVisible(true);
      }
    };

    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("mousemove", updateFromPointer, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("mousemove", updateFromPointer);
      if (hideTimer) window.clearTimeout(hideTimer);
      if (revealFrame) window.cancelAnimationFrame(revealFrame);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-transform duration-500 ease-in-out ${
        visible
          ? "translate-y-0 border-fjord/10 bg-birch/90 shadow-[0_8px_30px_rgba(20,48,74,0.08)] backdrop-blur-xl"
          : "-translate-y-full border-transparent"
      }`}
    >
      <div className="mx-auto flex min-h-20 max-w-6xl items-center justify-between gap-4 px-6">
        <a
          href="/"
          aria-label={`${company.name} home`}
          className="group inline-flex items-center gap-3 font-display text-[1.08rem] font-bold tracking-tight text-fjord no-underline"
        >
          <span
            className="relative flex size-9 items-center justify-center rounded-full border border-fjord/20"
            aria-hidden="true"
          >
            <span className="size-3 rounded-full bg-lingon transition-transform group-hover:scale-75" />
          </span>
          {company.name}
        </a>
        <nav aria-label="Primary navigation" className="flex items-center gap-5 sm:gap-7">
          <a
            href="#about"
            className="hidden font-medium text-fjord hover:text-lingon md:inline"
          >
            About
          </a>
          <a
            href="#services"
            className="hidden font-medium text-fjord hover:text-lingon md:inline"
          >
            Services
          </a>
          <a
            href="#method"
            className="hidden font-medium text-fjord hover:text-lingon sm:inline"
          >
            How we work
          </a>
          <a
            href="#packages"
            className="hidden font-medium text-fjord hover:text-lingon lg:inline"
          >
            Packages
          </a>
          <Button href={mailto} small>
            {hero.cta.label}
          </Button>
        </nav>
      </div>
    </header>
  );
}
