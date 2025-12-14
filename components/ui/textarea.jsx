"use client";

import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

const Textarea = forwardRef((props, ref) => {
  const { className, ...rest } = props;

  return (
    <textarea
      ref={ref}
      className={cn(
        "flex min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 text-foreground focus-visible:outline-none focus-visible:ring-2 ring-primary focus-visible:ring-offset-2",
        className
      )}
      {...rest}
    />
  );
});

Textarea.displayName = "Textarea";

export { Textarea };
