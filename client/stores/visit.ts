import { create } from "zustand";
import type { VisitAction } from "../types/nurse";

type VisitStore = { action: VisitAction | null; select: (action: VisitAction | null) => void };

export const useVisit = create<VisitStore>((set) => ({
  action: null,
  select: (action) => set({ action }),
}));
