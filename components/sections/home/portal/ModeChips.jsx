"use client";

import { useRef } from "react";

const NEXT_KEYS = ["ArrowRight", "ArrowDown"];
const PREV_KEYS = ["ArrowLeft", "ArrowUp"];

// The four start paths as small chips inside the idea box (radio group:
// one tab stop, arrow keys move and select). Always a 2x2 grid; phones use
// short labels.
export default function ModeChips({ modes, selectedKey, onSelect, label }) {
  const refs = useRef([]);

  const handleKeyDown = (e, index) => {
    const step = NEXT_KEYS.includes(e.key) ? 1 : PREV_KEYS.includes(e.key) ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + modes.length) % modes.length;
    onSelect(modes[next].key);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="grid grid-cols-2 gap-1.5 sm:grid-cols-[repeat(2,max-content)]"
    >
      {modes.map((mode, i) => {
        const Icon = mode.icon;
        const isSelected = mode.key === selectedKey;
        return (
          <button
            key={mode.key}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(mode.key)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            className={[
              "inline-flex h-[34px] cursor-pointer items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full border px-2.5 text-[12.5px] font-medium transition-colors sm:px-[13px] sm:text-[13.5px]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]",
              isSelected
                ? "border-[#2563eb] bg-[#EEF3FC] text-[#093CAD]"
                : "border-[#E3E8F2] bg-white text-slate-600 hover:border-[#B9C9EE] hover:text-[#0B1B3A]",
            ].join(" ")}
          >
            <Icon className="h-3.5 w-3.5 shrink-0 sm:h-[15px] sm:w-[15px]" aria-hidden="true" />
            <span className="sm:hidden">{mode.chipShort}</span>
            <span className="max-sm:hidden">{mode.chip}</span>
          </button>
        );
      })}
    </div>
  );
}
