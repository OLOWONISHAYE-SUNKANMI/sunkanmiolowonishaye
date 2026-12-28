"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface CustomSelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id?: string;
  name?: string;
  label: string;
  value: string;
  options: readonly CustomSelectOption[];
  placeholder?: string;
  required?: boolean;
  optionalTag?: boolean;
  invalid?: boolean;
  onChange: (value: string) => void;
}

export default function CustomSelect({
  id,
  name,
  label,
  value,
  options,
  placeholder = "Select an option...",
  required = false,
  optionalTag = false,
  invalid = false,
  onChange,
}: CustomSelectProps) {
  const autoId = useId();
  const selectId = id || autoId;
  const listboxId = `${selectId}-listbox`;

  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        const idx = options.findIndex((o) => o.value === value);
        setHighlightedIndex(idx >= 0 ? idx : 0);
      }
      return next;
    });
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        const idx = options.findIndex((o) => o.value === value);
        setHighlightedIndex(idx >= 0 ? idx : 0);
        setOpen(true);
      } else {
        setHighlightedIndex((prev) => (prev + 1) % options.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        const idx = options.findIndex((o) => o.value === value);
        setHighlightedIndex(idx >= 0 ? idx : options.length - 1);
        setOpen(true);
      } else {
        setHighlightedIndex((prev) => (prev - 1 + options.length) % options.length);
      }
    } else if (e.key === "Enter" || e.key === " ") {
      if (open && highlightedIndex >= 0 && options[highlightedIndex]) {
        e.preventDefault();
        onChange(options[highlightedIndex].value);
        setOpen(false);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <label
        htmlFor={selectId}
        className="block text-xs font-medium text-[#05080c] mb-1.5"
      >
        <span>{label}</span>
        {required && <span className="text-[#05080c]">*</span>}
        {optionalTag && (
          <span className="text-[#8a8a8a] font-normal ml-1">(Optional)</span>
        )}
      </label>

      {/* Hidden input for standard form semantics */}
      {name && <input type="hidden" name={name} value={value} />}

      <button
        id={selectId}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-invalid={invalid}
        onClick={handleToggle}
        onKeyDown={handleTriggerKeyDown}
        className={`flex h-[46px] w-full items-center justify-between gap-3 rounded-[12px] border px-4 text-left text-sm transition-all focus:outline-none ${
          invalid
            ? "border-red-500 bg-red-50/40 text-[#05080c]"
            : open
            ? "border-[#05080c] bg-white text-[#05080c] ring-4 ring-[#05080c]/[0.06]"
            : "border-[#e2e2e5] bg-[#fafafa] text-[#05080c] hover:border-[#b8b8be] hover:bg-white"
        }`}
      >
        <span
          className={`truncate ${
            selectedOption ? "text-[#05080c] font-normal" : "text-[#8e8e93]"
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#5b5b5b] transition-transform duration-200 ${
            open ? "rotate-180 text-[#05080c]" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={label}
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 max-h-64 overflow-y-auto rounded-[14px] border border-black/10 bg-white p-1.5 shadow-[0_20px_50px_rgba(5,8,12,0.14)] animate-ignitex-panel"
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isHighlighted = idx === highlightedIndex;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlightedIndex(idx)}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-[10px] px-3.5 py-2.5 text-sm transition-colors ${
                  isSelected
                    ? "bg-[#05080c] text-white font-medium"
                    : isHighlighted
                    ? "bg-[#f2f2f4] text-[#05080c]"
                    : "text-[#05080c] hover:bg-[#f5f5f5]"
                }`}
              >
                <span className="leading-snug">{opt.label}</span>
                {isSelected && <Check className="h-4 w-4 shrink-0 text-white" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
