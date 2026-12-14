"use client";

import * as React from "react";
import { Switch as SwitchPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer inline-flex h-[18px] w-[32px] shrink-0 items-center rounded-full border border-transparent bg-[#dcdad6] transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[#1b1918]",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block size-[14px] translate-x-[2px] rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.16)] transition-transform data-[state=checked]:translate-x-[16px]"
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
