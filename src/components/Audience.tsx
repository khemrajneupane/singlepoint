import Apartment from "@mui/icons-material/Apartment";
import RocketLaunch from "@mui/icons-material/RocketLaunch";
import WorkOutlined from "@mui/icons-material/WorkOutlined";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import { audience } from "./Content";

const audienceIcons = [RocketLaunch, WorkOutlined, Apartment];

export default function Audience() {
  return (
    <Box
      component="section"
      id={audience.id}
      className="mx-auto max-w-6xl px-6 py-16"
    >
      <Box className="grid items-stretch gap-8 border-t border-fjord/20 pt-8 md:grid-cols-[3fr_1fr] md:gap-8">
        <Box className="flex min-w-0 flex-col">
          <Box className="flex flex-col justify-center">
            <Box
              component="p"
              className="mb-3 font-display text-sm font-bold tracking-[0.16em] text-lingon uppercase"
            >
              Who we help
            </Box>
            <Box
              component="h2"
              className="m-0 max-w-md font-display text-4xl leading-tight font-bold tracking-tight text-fjord"
            >
              {audience.title}
            </Box>
            <Box
              className="mt-5 h-1 w-16 rounded-full bg-lingon"
              aria-hidden="true"
            />
          </Box>
          <Box className="mt-8 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audience.items.map((item, index) => {
              const Icon = audienceIcons[index];
              return (
                <Card
                  component="article"
                  key={item.name}
                  variant="outlined"
                  elevation={0}
                  className="group relative overflow-hidden rounded-lg border-fjord/15 bg-white/45 transition-[transform,border-color,box-shadow,background-color] duration-300 hover:-translate-y-1 hover:border-fjord/30 hover:bg-white/75 hover:shadow-[0_16px_36px_rgba(20,48,74,0.10)]"
                  sx={{
                    borderRadius: 2,
                    borderColor: "rgba(20, 48, 74, 0.15)",
                    backgroundColor: "rgba(255, 255, 255, 0.45)",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      inset: "0 auto 0 0",
                      width: "4px",
                      backgroundColor: "#b3263e",
                      transform: "scaleY(0)",
                      transformOrigin: "bottom",
                      transition: "transform 300ms ease",
                    },
                    "&:hover::before": { transform: "scaleY(1)" },
                    "@media (prefers-reduced-motion: reduce)": {
                      transition: "none",
                      "&::before": { transition: "none" },
                    },
                  }}
                >
                  <Box className="flex h-full flex-col p-5 sm:p-6">
                    <Box className="mb-5 flex items-center justify-between">
                      <Box className="flex size-12 items-center justify-center rounded-full bg-fjord/5 text-fjord transition-colors duration-300 group-hover:bg-fjord group-hover:text-birch">
                        <Icon aria-hidden="true" />
                      </Box>
                      <Box
                        component="span"
                        className="font-[cursive] text-2xl font-bold text-lingon"
                        aria-hidden="true"
                      >
                        0{index + 1}
                      </Box>
                    </Box>
                    <Box
                      component="h3"
                      className="mb-3 font-display text-xl font-bold leading-tight text-fjord"
                    >
                      {item.name}
                    </Box>
                    <Box
                      component="p"
                      className="m-0 text-[0.975rem] leading-relaxed text-ink/80"
                    >
                      {item.text}
                    </Box>
                  </Box>
                </Card>
              );
            })}
          </Box>
        </Box>
        <Box className="flex min-w-0">
          <Box
            component="p"
            className="m-0 flex min-h-48 w-full items-center rounded-lg border-b-2 border-b-lingon/40 bg-fjord/[0.04] px-5 py-6 font-display text-lg leading-relaxed font-semibold text-fjord shadow-[0_12px_18px_-18px_rgba(20,48,74,0.65)] sm:px-7 sm:py-8 sm:text-xl md:min-h-full md:rounded-l-none md:border-b-0 md:border-l-2 md:border-l-lingon/40 md:pl-7 lg:text-2xl"
          >
            {audience.intro}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
