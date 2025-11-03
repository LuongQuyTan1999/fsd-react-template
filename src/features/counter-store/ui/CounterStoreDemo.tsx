import { Button } from "shared/ui/button";
import { useCounterStore } from "../model/counter.store";

export const CounterStoreDemo = () => {
  const count = useCounterStore((s) => s.count);
  const increment = useCounterStore((s) => s.increment);
  const decrement = useCounterStore((s) => s.decrement);
  const reset = useCounterStore((s) => s.reset);

  return (
    <div className="flex items-center gap-2">
      <Button variant="secondary" onClick={decrement}>
        -
      </Button>
      <span className="min-w-10 text-center">{count}</span>
      <Button onClick={increment}>+</Button>
      <Button variant="outline" onClick={reset}>
        Reset
      </Button>
    </div>
  );
};
