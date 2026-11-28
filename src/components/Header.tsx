import { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { company, hero } from "../components/Content";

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
    <Box
      component="header"
      className={`fixed inset-x-0 top-0 z-50 border-b transition-transform duration-500 ease-in-out ${
        visible
          ? "translate-y-0 border-fjord/10 bg-birch/90 shadow-[0_8px_30px_rgba(20,48,74,0.08)] backdrop-blur-xl"
          : "-translate-y-full border-transparent"
      }`}
    >
      <Box className="mx-auto flex min-h-20 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6">
        <a
          href="/"
          aria-label={`${company.name} home`}
          className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-[0.8rem] font-bold tracking-tight text-fjord no-underline sm:gap-3 sm:text-[1.08rem]"
        >
          <span
            className="relative flex size-8 items-center justify-center rounded-full border border-fjord/20 sm:size-9"
            aria-hidden="true"
          >
            <span className="size-3 rounded-full bg-lingon transition-transform group-hover:scale-75" />
          </span>
          {company.name}
        </a>
        <Box component="nav" aria-label="Primary navigation" className="flex shrink-0 items-center gap-2 sm:gap-7">
          <Box component="a" href="#about" className="hidden font-medium text-fjord no-underline hover:text-lingon md:inline">
            About
          </Box>
          <Box component="a" href="#services" className="hidden font-medium text-fjord no-underline hover:text-lingon md:inline">
            Services
          </Box>
          <Box component="a" href="#method" className="hidden font-medium text-fjord no-underline hover:text-lingon sm:inline">
            How we work
          </Box>
          <Box component="a" href="#packages" className="hidden font-medium text-fjord no-underline hover:text-lingon lg:inline">
            Packages
          </Box>
          <Button
            component="a"
            href={mailto}
            size="small"
            variant="contained"
            color="primary"
            sx={{
              flexShrink: 0,
              whiteSpace: "nowrap",
              px: { xs: 0.75, sm: 1.5 },
              py: { xs: 0.75, sm: 0.5 },
              fontSize: { xs: "0.65rem", sm: "0.8125rem" },
            }}
          >
            {hero.cta.label}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
