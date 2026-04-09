import { useActor as useActorBase } from "@caffeineai/core-infrastructure";
import { createActor } from "../backend";
import type { backendInterface } from "../backend.d";

/**
 * Hook that provides the backend actor for calling canister methods.
 * Supports both anonymous and authenticated (Internet Identity) usage.
 */
export function useActor(): {
  actor: backendInterface | null;
  isFetching: boolean;
} {
  return useActorBase(createActor);
}
