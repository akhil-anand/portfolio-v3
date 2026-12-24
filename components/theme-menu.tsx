"use client";

import { useState } from "react";
import { Check, ChevronDown, Monitor, Moon, Sun, SunMoon } from "lucide-react";
import { DropdownMenu } from "radix-ui";

const themes = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

export function ThemeMenu() {
  const [selected, setSelected] = useState("system");

  function chooseTheme(value: string) {
    document.documentElement.dataset.theme = value;
    setSelected(value);
    try {
      localStorage.setItem("portfolio-theme", value);
    } catch {
      // The choice still applies for this page when storage is blocked.
    }
  }

  return (
    <DropdownMenu.Root
      modal={false}
      onOpenChange={open => {
        if (open) setSelected(document.documentElement.dataset.theme ?? "system");
      }}
    >
      <DropdownMenu.Trigger
        aria-label="Choose theme"
        title="Choose theme"
        className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border px-2.5 hover:bg-surface focus-visible:outline-2 focus-visible:outline-orange-600 sm:px-3"
      >
        <SunMoon size={18} />
        <span className="hidden sm:inline">Theme</span>
        <ChevronDown size={14} className="hidden sm:block" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-50 w-44 rounded-2xl border bg-page p-1.5 shadow-xl"
        >
          <DropdownMenu.RadioGroup value={selected} onValueChange={chooseTheme} aria-label="Theme">
            {themes.map(({ value, label, icon: Icon }) => (
              <DropdownMenu.RadioItem
                key={value}
                value={value}
                className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium outline-none data-highlighted:bg-surface"
              >
                <Icon size={17} /> {label}
                <DropdownMenu.ItemIndicator className="ml-auto text-accent-ink">
                  <Check size={17} />
                </DropdownMenu.ItemIndicator>
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
