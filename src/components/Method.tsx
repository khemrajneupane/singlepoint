import { method } from "../components/Content";

export default function Method() {
  return (
    <section id={method.id} className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="mb-3 max-w-2xl font-display text-4xl leading-tight font-bold tracking-tight text-fjord">
        {method.title}
      </h2>
      <p className="mb-12 max-w-xl text-lg">{method.intro}</p>

      <ol className="m-0 grid list-none gap-x-6 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-5">
        {method.steps.map((step, i) => (
          <li key={step.name} className="border-t-2 border-moss pt-4">
            <span
              className="font-display text-4xl font-bold text-lingon"
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <h3 className="mt-1 mb-2 font-display text-xl font-bold text-fjord">
              {step.name}
            </h3>
            <p className="m-0 text-[0.975rem]">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
