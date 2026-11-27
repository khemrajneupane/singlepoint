import { audience } from "./Content";

export default function Audience() {
  return (
    <section id={audience.id} className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid gap-10 border-t border-fjord/20 pt-8 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="mb-3 font-display text-lg font-bold text-fjord">Who we help</p>
          <h2 className="m-0 max-w-md font-display text-4xl leading-tight font-bold tracking-tight text-fjord">
            {audience.title}
          </h2>
        </div>
        <div>
          <p className="mb-8 max-w-xl text-lg">{audience.intro}</p>
          <div className="grid gap-px overflow-hidden rounded-sm bg-fjord/15 sm:grid-cols-3">
            {audience.items.map((item) => (
              <article key={item.name} className="bg-birch p-5">
                <h3 className="mb-3 font-display text-lg font-bold text-fjord">
                  {item.name}
                </h3>
                <p className="m-0 text-[0.95rem] leading-relaxed">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
