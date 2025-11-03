import { CounterStoreDemo } from "features/counter-store";

export const ExampleHero = () => {
  return (
    <section className="bg-white p-6 border rounded-xl">
      <h2 className="mb-2 font-semibold text-xl">Welcome</h2>
      <p className="mb-4 text-gray-600">
        This is your FSD starter. Try the counter:
      </p>
      <CounterStoreDemo />
    </section>
  );
};
