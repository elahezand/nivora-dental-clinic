import type { QueryClient, QueryKey } from "@tanstack/react-query";

export const PUBLIC_TAGS = ["doctors", "services", "gallery"] as const;
export type PublicTag = typeof PUBLIC_TAGS[number];

export type Invalidation = {
  tags?: readonly PublicTag[];
  queryKeys?: readonly QueryKey[];
};

export async function invalidate(
  client: QueryClient,
  endpoint: string,
  { tags = [], queryKeys = [[endpoint]] }: Invalidation,
  revalidate: (tags: PublicTag[]) => Promise<void>,
) {
  // A cache failure must not turn a completed write into a retryable mutation.
  const tasks = queryKeys.map(queryKey => client.invalidateQueries({ queryKey }));
  if (tags.length) tasks.push(revalidate([...new Set(tags)]));
  const results = await Promise.allSettled(tasks);
  if (results.some(result => result.status === "rejected")) {
    console.warn("Changes saved, but some cached data could not be refreshed.");
  }
}
