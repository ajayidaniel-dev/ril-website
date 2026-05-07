"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-1 items-center py-24">
      <Container className="max-w-lg space-y-4 text-center">
        <h1 className="text-2xl font-semibold text-foreground">
          Something went wrong
        </h1>
        <p className="text-sm text-muted-foreground">
          {error.message || "An unexpected error occurred."}
        </p>
        <Button type="button" onClick={() => reset()}>
          Try again
        </Button>
      </Container>
    </div>
  );
}
