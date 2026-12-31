"use server";

import { updateTag } from "next/cache";
import serverData from "../services/serverData";
import { PUBLIC_TAGS, type PublicTag } from "../utils/cache";

export async function revalidateAction(tags: PublicTag[]) {
  if (!Array.isArray(tags) || !tags.length || tags.length > PUBLIC_TAGS.length ||
      !tags.every(tag => PUBLIC_TAGS.includes(tag))) {
    throw new Error("Invalid cache tags");
  }

  // Server actions are callable independently of the original mutation.
  const result = await serverData<{ success: boolean }>({
    endpoint: "/auth/admin-access", authenticated: true,
  });
  if (result?.success !== true) throw new Error("Admin access required");
  for (const tag of new Set(tags)) updateTag(tag);
}
