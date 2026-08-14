"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

/**
 * App-wide TanStack Query provider, mounted once in the root layout.
 *
 * The QueryClient is created inside `useState` (not at module scope) so each
 * request/browser session gets its own instance — sharing one across
 * requests on the server would leak cached data between users.
 */
export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          // 30s stale time: dashboard data doesn't need to refetch on every
          // component mount/focus — avoids redundant calls to our own
          // Route Handlers/Server Actions for data that rarely changes that fast.
          queries: {
            staleTime: 30 * 1000,
          },
        },
      })
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
