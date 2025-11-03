import { create } from "zustand";

type CounterState = {
  count: number;
};

type CounterActions = {
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  set: (value: number) => void;
};

export type CounterStore = CounterState & CounterActions;

export const useCounterStore = create<CounterStore>((set) => ({
  count: 0,
  increment: () => set((s) => ({ count: s.count + 1 })),
  decrement: () => set((s) => ({ count: s.count - 1 })),
  reset: () => set({ count: 0 }),
  set: (value: number) => set({ count: value }),
}));
