"use client";

import { Select } from "radix-ui";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type SelectOption = {
  value: string;
  label: string;
};

export function FilterSelect({
  id,
  label,
  value,
  onValueChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  options: SelectOption[];
}) {
  return (
    <div className="grid min-w-36 gap-1.5">
      <label
        id={`${id}-label`}
        htmlFor={id}
        className="font-display text-xs tracking-[0.14em] text-muted-foreground uppercase"
      >
        {label}
      </label>
      <Select.Root value={value} onValueChange={onValueChange}>
        <Select.Trigger
          id={id}
          aria-labelledby={`${id}-label`}
          className="flex h-10 items-center justify-between gap-2 rounded-md border border-border bg-black/30 px-3 text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Select.Value />
          <Select.Icon>
            <ChevronDown className="size-4 text-muted-foreground" aria-hidden />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content
            position="popper"
            sideOffset={6}
            className="z-50 max-h-72 overflow-hidden rounded-md border border-border bg-[#10151f] shadow-xl"
          >
            <Select.Viewport className="p-1">
              {options.map((option) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  className={cn(
                    "relative flex cursor-pointer items-center rounded px-8 py-2 text-sm outline-none data-[highlighted]:bg-white/10",
                  )}
                >
                  <Select.ItemIndicator className="absolute left-2">
                    <Check className="size-4 text-primary" aria-hidden />
                  </Select.ItemIndicator>
                  <Select.ItemText>{option.label}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}
