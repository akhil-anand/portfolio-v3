"use client";

import Image from "next/image";
import { Dialog } from "radix-ui";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import type { Project } from "@/lib/portfolio";

type DemoProps = {
  title: string;
  demo: NonNullable<Project["demo"]>;
  compact?: boolean;
};

export function ProjectDemo({ title, demo, compact }: DemoProps) {
  return (
    <Dialog.Root>
      {compact || !demo.image ? (
        <Dialog.Trigger aria-label={`Try ${title} in an interactive preview`}
          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-medium hover:text-accent-ink">
          <Maximize2 size={15} /> Try demo
        </Dialog.Trigger>
      ) : (
      <Dialog.Trigger
        aria-label={`Try ${title} in an interactive preview`}
        className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl bg-mint p-[6%] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600 md:rounded-3xl"
      >
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${demo.image}`}
          width={1360}
          height={860}
          alt=""
          unoptimized
          className="w-full rounded-lg shadow-[0_12px_28px_-8px_#1c302f44] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
        />
        <span className="absolute right-3 bottom-3 flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-page transition-colors group-hover:bg-orange-700 group-hover:text-white md:right-5 md:bottom-5">
          <Maximize2 size={15} /> Try demo
        </span>
      </Dialog.Trigger>
      )}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 flex h-[92dvh] w-[96vw] max-w-[1500px] -translate-1/2 flex-col overflow-hidden rounded-2xl bg-page shadow-2xl">
          <div className="flex items-center gap-3 px-4 pt-3 md:px-6">
            <Dialog.Title className="m-0 mr-auto text-xl font-semibold tracking-tight">{title}</Dialog.Title>
            <a href={demo.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm font-medium">
              New tab <ArrowUpRight size={16}/>
            </a>
            <Dialog.Close aria-label="Close demo" className="cursor-pointer rounded-full border p-2 hover:bg-surface">
              <X size={20} />
            </Dialog.Close>
          </div>
          <Dialog.Description className="border-b px-4 py-3 text-sm text-muted md:px-6">
            {demo.hint}
          </Dialog.Description>
          <iframe title={`${title} live demo`} className="min-h-0 w-full flex-1 bg-white" src={demo.url} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

