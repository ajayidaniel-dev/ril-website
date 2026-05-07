"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Container } from "@/components/ui/container";
import { useState } from "react";

export function InputDemo() {
  const [value, setValue] = useState("");

  return (
    <Container className="py-12">
      <div className="mx-auto max-w-md space-y-4 rounded-lg border border-border bg-card p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-foreground">UI primitives</h2>
        <p className="text-sm text-muted-foreground">
          Client component example: controlled input with shared styles.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            placeholder="Type something…"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-label="Demo input"
          />
          <Button
            type="button"
            variant="secondary"
            onClick={() => setValue("")}
          >
            Clear
          </Button>
        </div>
      </div>
    </Container>
  );
}
