"use client";

import * as React from "react";
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

function ToggleGroup({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      className={cn(
        "inline-flex min-h-[44px] items-center gap-[2px] rounded-[9px] border border-[#e4e4e4] bg-white/88 p-[3px] shadow-[0_1px_2px_#00000005]",
        className,
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Root>
  );
}

function ToggleGroupItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      className={cn(
        "inline-flex h-[36px] items-center justify-center rounded-[6px] px-2.5 text-[13px] font-medium whitespace-nowrap text-[#6b6b6b] transition-colors select-none hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222] disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-[#f6f4ef] data-[state=on]:text-[#111111] data-[state=on]:shadow-[inset_0_0_0_1px_#aba69e]",
        className,
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  );
}

export { ToggleGroup, ToggleGroupItem };
