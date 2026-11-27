import { services } from "../components/Content";
import Card from "./Card";

export default function Services() {
  return (
    <section id={services.id} className="bg-fjord py-20 text-birch">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-3 max-w-2xl font-display text-4xl leading-tight font-bold tracking-tight">
          {services.title}
        </h2>
        <p className="mb-12 max-w-xl text-lg text-birch/80">{services.intro}</p>

        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:grid-cols-6">
          {services.items.map((item, index) => (
            <Card
              key={item.name}
              className={[
                "sm:col-span-1",
                "md:col-span-2",
                index === 3 ? "md:col-start-2" : "",
              ].join(" ")}
            >
              <p
                className="mb-4 text-sm font-semibold tracking-[0.14em] text-lingon"
                aria-hidden="true"
              >
                0{index + 1}
              </p>
              <h3 className="mb-4 font-display text-lg leading-tight font-bold xl:text-xl">
                {item.name}
              </h3>
              <ul className="m-0 max-w-56 list-none space-y-1 p-0 text-xs leading-relaxed text-fjord/75 group-hover:text-birch/80 sm:text-sm">
                {item.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
