"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { commands } from "@/lib/data";
import { cn } from "@/lib/utils";

type CommandPaletteProps = {
  isOpen?: boolean;
  onClose?: () => void;
};

export default function CommandPalette({
  isOpen: controlledOpen,
  onClose,
}: CommandPaletteProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const isOpen = controlledOpen ?? internalOpen;

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return commands;
    }
    return commands.filter((item) => item.label.toLowerCase().includes(normalized));
  }, [query]);

  const closePalette = useCallback((): void => {
    if (controlledOpen === undefined) {
      setInternalOpen(false);
    }
    setQuery("");
    setSelectedIndex(0);
    onClose?.();
  }, [controlledOpen, onClose]);

  const openPalette = useCallback((): void => {
    if (controlledOpen === undefined) {
      setInternalOpen(true);
    }
  }, [controlledOpen]);

  const executeCommand = useCallback(
    (index: number): void => {
      const command = filtered[index];
      if (!command) {
        return;
      }

      if (command.section) {
        document.getElementById(command.section)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else if (command.url) {
        if (command.url.endsWith(".pdf")) {
          window.location.href = command.url;
        } else {
          window.open(command.url, "_blank", "noopener,noreferrer");
        }
      }

      closePalette();
    },
    [closePalette, filtered],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      const isToggle = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      if (isToggle) {
        event.preventDefault();
        if (isOpen) {
          closePalette();
        } else {
          openPalette();
        }
        return;
      }

      if (!isOpen) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        closePalette();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
      } else if (event.key === "Enter") {
        event.preventDefault();
        executeCommand(selectedIndex);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closePalette, executeCommand, filtered.length, isOpen, openPalette, selectedIndex]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[260] bg-[rgba(2,2,10,0.8)] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closePalette}
        >
          <motion.div
            className="absolute left-1/2 top-24 w-[92vw] max-w-md -translate-x-1/2 rounded-2xl border border-[var(--b-mid)] bg-elevated p-3"
            initial={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            onClick={(event) => event.stopPropagation()}
          >
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="mb-3 w-full rounded-xl border border-[var(--b-mid)] bg-base px-3 py-2 font-mono text-sm text-t-primary outline-none"
              placeholder="Type a command..."
            />
            <div className="max-h-80 overflow-y-auto">
              {filtered.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => executeCommand(index)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left transition",
                    index === selectedIndex
                      ? "border-l-2 border-accent bg-[var(--b-subtle)] text-t-primary"
                      : "text-t-secondary hover:bg-[var(--b-subtle)]",
                  )}
                >
                  <span className="font-mono text-xs">{item.icon}</span>
                  <span className="text-sm">{item.label}</span>
                </button>
              ))}
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-t-muted">No commands found.</p>
              ) : null}
            </div>
            <div className="mt-3 border-t border-[var(--b-subtle)] pt-2 text-center font-mono text-[11px] text-t-muted">
              ↑↓ Navigate &nbsp; ↵ Execute &nbsp; Esc Close
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
