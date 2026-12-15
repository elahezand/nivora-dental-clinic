import type { NurseState } from "../../types/nurse";

// Register each transparent WebM as its production clip becomes available.
export const animationAssets: Record<NurseState, string | null> = {
  idle: null,
  greeting: null,
  waving: null,
  pointing: null,
  explaining: null,
  confirmation: null,
};
