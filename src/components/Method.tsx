import Box from "@mui/material/Box";
import { method } from "../components/Content";

export default function Method() {
  return (
    <Box component="section" id={method.id} className="mx-auto max-w-6xl px-6 py-20">
      <Box component="h2" className="mb-3 max-w-2xl font-display text-4xl leading-tight font-bold tracking-tight text-fjord">
        {method.title}
      </Box>
      <Box component="p" className="mb-12 max-w-xl text-lg">{method.intro}</Box>

      <Box component="ol" className="relative m-0 grid list-none gap-y-8 p-0 before:absolute before:inset-y-4 before:left-5 before:border-l-2 before:border-moss before:content-[''] lg:grid-cols-5 lg:gap-x-6 lg:gap-y-0 lg:before:inset-y-auto lg:before:top-5 lg:before:right-5 lg:before:left-5 lg:before:border-t-2 lg:before:border-l-0">
        {method.steps.map((step, i) => (
          <Box component="li" key={step.name} className="relative min-w-0 pb-2 pl-14 last:pb-0 lg:pb-0 lg:pl-0">
            <Box
              component="span"
              className="absolute left-0 top-0 flex size-10 items-center justify-center rounded-full border-2 border-moss bg-birch font-[cursive] text-xl leading-none font-bold text-lingon lg:relative lg:z-10 lg:mb-3"
              aria-hidden="true"
            >
              {i + 1}
            </Box>
            <Box component="h3" className="mt-1 mb-2 font-display text-xl font-bold text-fjord">
              {step.name}
            </Box>
            <Box component="p" className="m-0 text-[0.975rem]">{step.text}</Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
