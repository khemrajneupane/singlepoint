import { company, hero } from "../components/Content";
import Button from "./Button";

const W = 440;
const H = 300;
const target = { x: 380, y: H / 2 };

function Convergence() {
  const step = H / (hero.areas.length + 1);
  return (
    <svg
      className="h-auto w-full"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${hero.areas.join(", ")} converge into one team`}
    >
      {hero.areas.map((area, i) => {
        const y = step * (i + 1);
        return (
          <g key={area}>
            <text x="0" y={y + 5} className="fill-ink font-body text-[15px]">
              {area}
            </text>
            <path
              d={`M 128 ${y} C 250 ${y}, 270 ${target.y}, ${target.x} ${target.y}`}
              className="fill-none stroke-moss stroke-[1.75]"
            />
          </g>
        );
      })}
      <circle cx={target.x} cy={target.y} r="11" className="fill-lingon" />
    </svg>
  );
}

export default function Hero() {
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(hero.cta.subject)}`;
  return (
    <section
      id="about"
      className="mx-auto grid max-w-6xl items-center gap-x-16 gap-y-12 px-6 pt-28 pb-16 md:grid-cols-[1.1fr_0.9fr] md:pt-32"
    >
      <div>
        <h1 className="mb-5 font-display text-[clamp(2.4rem,5.5vw,4.25rem)] leading-[1.04] font-bold tracking-tight text-fjord">
          {hero.headline}
        </h1>
        <p className="mb-8 max-w-[34rem] text-xl">{hero.intro}</p>
        <Button href={mailto}>{hero.cta.label}</Button>
      </div>
      <Convergence />
    </section>
  );
}
