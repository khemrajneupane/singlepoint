import Facebook from "@mui/icons-material/Facebook";
import Instagram from "@mui/icons-material/Instagram";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { company } from "./Content";

export default function Footer() {
  return (
    <Box component="footer" className="bg-fjord text-birch">
        <Box className="mx-auto max-w-6xl px-6 py-10">
          <Box className="grid grid-cols-2 gap-8 border-b border-birch/20 pb-8 lg:grid-cols-[1.5fr_1fr_1fr]">
            <Box className="col-span-2 min-w-0 lg:col-span-1">
              <a
                href="/"
                aria-label={`${company.name} home`}
                className="inline-flex items-center gap-3 font-display text-xl font-bold text-birch no-underline"
              >
                <span className="flex size-9 items-center justify-center rounded-full border border-birch/30">
                  <span
                    className="size-3 rounded-full bg-lingon"
                    aria-hidden="true"
                  />
                </span>
                {company.name}
              </a>
              <Box
                component="p"
                className="mt-4 max-w-sm text-sm text-birch/70"
              >
                Practical support for startups and SMEs across Finland and the
                Nordic markets.
              </Box>
            </Box>
            <Box
              component="nav"
              aria-label="Footer navigation"
              className="grid min-w-0 content-start gap-3 text-sm"
            >
              <Box
                component="p"
                className="mb-1 font-display font-bold text-birch"
              >
                Explore
              </Box>
              <Box
                component="a"
                className="text-birch/70 no-underline hover:text-birch"
                href="#about"
              >
                About
              </Box>
              <Box
                component="a"
                className="text-birch/70 no-underline hover:text-birch"
                href="#services"
              >
                Services
              </Box>
              <Box
                component="a"
                className="text-birch/70 no-underline hover:text-birch"
                href="#method"
              >
                How we work
              </Box>
              <Box
                component="a"
                className="text-birch/70 no-underline hover:text-birch"
                href="#packages"
              >
                Packages
              </Box>
            </Box>
            <Box
              component="nav"
              aria-label="Legal and support"
              className="grid min-w-0 content-start gap-3 text-sm"
            >
              <Box
                component="p"
                className="mb-1 font-display font-bold text-birch"
              >
                Support
              </Box>
              <Box
                component="a"
                className="text-birch/70 no-underline hover:text-birch"
                href="#contact"
              >
                Contact
              </Box>
              <Box
                component="a"
                className="text-birch/70 no-underline hover:text-birch"
                href="#faq"
              >
                FAQ
              </Box>
              <Box
                component="a"
                className="text-birch/70 no-underline hover:text-birch"
                href="#privacy"
              >
                Privacy policy
              </Box>
              <Box
                component="a"
                className="text-birch/70 no-underline hover:text-birch"
                href="#terms"
              >
                Terms
              </Box>
              <Box
                component="a"
                className="text-birch/70 no-underline hover:text-birch"
                href="#cookies"
              >
                Cookies
              </Box>
            </Box>
          </Box>

          <Box className="flex flex-col gap-5 pt-7 text-sm sm:flex-row sm:items-center sm:justify-between">
            <Box component="p" className="m-0 text-birch/65">
              © 2026 {company.name}. All rights reserved.
            </Box>
            <Box className="flex items-center gap-4">
              <Box
                component="a"
                className="text-birch/80 no-underline hover:text-birch"
                href={`mailto:${company.email}`}
              >
                {company.email}
              </Box>
              <Box className="flex items-center gap-2">
                <Button
                  component="a"
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit us on Facebook"
                  variant="outlined"
                  color="inherit"
                  className="!size-9 !min-w-0 !rounded-full !border-birch/30 !p-0 !text-birch hover:!border-birch hover:!bg-birch hover:!text-fjord"
                >
                  <Facebook fontSize="small" />
                </Button>
                <Button
                  component="a"
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit us on Instagram"
                  variant="outlined"
                  color="inherit"
                  className="!size-9 !min-w-0 !rounded-full !border-birch/30 !p-0 !text-birch hover:!border-birch hover:!bg-birch hover:!text-fjord"
                >
                  <Instagram fontSize="small" />
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
    </Box>
  );
}
