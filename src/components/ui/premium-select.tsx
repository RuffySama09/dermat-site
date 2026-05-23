"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import {
  KeyboardEvent,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState
} from "react";
import { cn } from "@/lib/utils";

type PremiumSelectOption = {
  label: string;
  value: string;
};

type PremiumSelectProps = {
  id: string;
  name: string;
  value: string;
  options: PremiumSelectOption[];
  onChange: (value: string) => void;
  className?: string;
};

export function PremiumSelect({
  id,
  name,
  value,
  options,
  onChange,
  className
}: PremiumSelectProps) {
  const generatedId = useId();
  const listboxId = `${id || generatedId}-listbox`;
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      options.findIndex((option) => option.value === value)
    )
  );

  const selected = useMemo(
    () => options.find((option) => option.value === value) || options[0],
    [options, value]
  );

  useEffect(() => {
    const nextIndex = options.findIndex((option) => option.value === value);
    if (nextIndex >= 0) {
      setActiveIndex(nextIndex);
    }
  }, [options, value]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  function selectOption(index: number) {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    setOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => Math.min(index + 1, options.length - 1));
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => Math.max(index - 1, 0));
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open) {
        selectOption(activeIndex);
      } else {
        setOpen(true);
      }
    }

    if (event.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <input type="hidden" name={name} value={selected.value} />
      <button
        id={id}
        role="combobox"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={
          open ? `${listboxId}-option-${activeIndex}` : undefined
        }
        onClick={() => setOpen((current) => !current)}
        onKeyDown={handleKeyDown}
        className={cn(
          "group flex h-12 w-full items-center justify-between gap-3 rounded-lg border border-charcoal/10 bg-ivory/68 px-4 text-left text-sm text-charcoal shadow-sm outline-none backdrop-blur-xl transition focus:border-gold/40 focus:ring-4 focus:ring-gold/10",
          open && "border-gold/40 ring-4 ring-gold/10"
        )}
      >
        <span className="truncate">{selected.label}</span>
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-charcoal/42 transition duration-300",
            open && "rotate-180 text-gold"
          )}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.ul
            id={listboxId}
            role="listbox"
            tabIndex={-1}
            initial={{ opacity: 0, y: 8, scale: 0.98, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 8, scale: 0.98, filter: "blur(8px)" }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-[70] max-h-72 overflow-auto rounded-lg border border-charcoal/10 bg-ivory/96 p-1 shadow-premium backdrop-blur-2xl"
          >
            {options.map((option, index) => {
              const isSelected = option.value === selected.value;
              const isActive = index === activeIndex;

              return (
                <li
                  id={`${listboxId}-option-${index}`}
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectOption(index)}
                    className={cn(
                      "flex min-h-11 w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm transition",
                      isActive
                        ? "bg-gold/10 text-gold"
                        : "text-charcoal/70 hover:bg-charcoal/5"
                    )}
                  >
                    <span className="leading-5">{option.label}</span>
                    {isSelected ? <Check className="size-4" /> : null}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
