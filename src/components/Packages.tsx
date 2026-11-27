import { company, packages } from "./Content";
import Button from "./Button";

export default function Packages() {
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent("Discuss a package")}`;

  return (
    <section id={packages.id} className="bg-fjord py-20 text-birch">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-3 max-w-2xl font-display text-4xl leading-tight font-bold tracking-tight">
          {packages.title}
        </h2>
        <p className="mb-12 max-w-xl text-lg text-birch/80">{packages.intro}</p>

        <div className="grid gap-5 lg:grid-cols-3">
          {packages.items.map((item) => (
            <article
              key={item.name}
              className={`flex flex-col border p-6 ${
                item.featured
                  ? "border-lingon bg-birch text-fjord"
                  : "border-birch/25 bg-fjord text-birch"
              }`}
            >
              <p className={`mb-5 text-sm font-semibold tracking-[0.16em] ${item.featured ? "text-lingon" : "text-birch/70"}`}>
                {item.name}
              </p>
              <h3 className="mb-5 font-display text-2xl font-bold">{item.tagline}</h3>
              <p className="m-0 font-display text-3xl font-bold">{item.price}</p>
              <p className={`mt-1 text-sm ${item.featured ? "text-ink/70" : "text-birch/70"}`}>
                {item.detail}
              </p>
              <p className="mt-5 border-t border-current/15 pt-5 text-sm font-medium">
                {item.audience}
              </p>
              <ul className="mb-8 mt-4 flex-1 space-y-2 pl-5 text-sm">
                {item.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Button href={mailto}>Discuss this package</Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
