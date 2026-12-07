"use client";

import { Dialog } from "radix-ui";
import type { ReactNode } from "react";

export function FilterDialog({
  trigger,
  title,
  closeLabel,
  children,
}: {
  trigger: string;
  title: string;
  closeLabel: string;
  children: ReactNode;
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="inline-flex h-10 items-center rounded-md border border-border px-3 text-sm md:hidden">
        {trigger}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/70" />
        <Dialog.Content className="fixed inset-x-3 bottom-3 z-50 grid max-h-[80vh] gap-4 overflow-y-auto rounded-xl border border-border bg-[#10151f] p-4 shadow-2xl">
          <div className="flex items-center justify-between gap-3">
            <Dialog.Title className="font-display text-2xl tracking-wide uppercase">
              {title}
            </Dialog.Title>
            <Dialog.Description className="sr-only">{title}</Dialog.Description>
            <Dialog.Close className="rounded-md border border-border px-3 py-1.5 text-sm">
              {closeLabel}
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
