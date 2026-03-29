"use client";
import * as TanstackQuery from "@tanstack/react-query";
import type { ReactNode } from "react";
import { queryClient } from "@/lib/react-query";

interface Props {
  children: ReactNode;
}

const QueryClientProvider = ({ children }: Props) => {
  const client = queryClient;
  return (
    <TanstackQuery.QueryClientProvider client={client}>
      {children}
    </TanstackQuery.QueryClientProvider>
  );
};

export default QueryClientProvider;
