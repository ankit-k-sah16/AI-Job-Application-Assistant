import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

interface AppProvidersProps {
  children: ReactNode;
  queryClient?: QueryClient;
}

export function createAppQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 15_000,
        refetchOnWindowFocus: false,
      },
    },
  });
}

export function AppProviders({ children, queryClient }: AppProvidersProps) {
  const [client] = useState<QueryClient>(() => queryClient ?? createAppQueryClient());

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
