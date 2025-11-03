import type { Example } from "../model/example.types";
import { api } from "shared/api";

export const exampleApi = {
  getExample: (id: string): Promise<Example> => api.get(`/examples/${id}`),
};
