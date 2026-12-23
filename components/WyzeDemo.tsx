"use client";

import { useState } from "react";

import {
  kitsInStock,
  limitingParts,
  sellOneKit,
  type Part,
} from "@/lib/kits";

const startingParts: Part[] = [
  { name: "Hub", perKit: 1, stock: 14 },
  { name: "Sensor", perKit: 2, stock: 18 },
  { name: "Camera", perKit: 1, stock: 11 },
];

function clampStock(stock: number): number {
  return Math.max(0, Math.min(99, stock));
}

const buttonClass =
  "h-11 w-11 cursor-pointer rounded border border-ink bg-transparent text-[22px] leading-none text-ink";

export default function WyzeDemo() {
  const [parts, setParts] = useState(startingParts);

  const kits = kitsInStock(parts);
  const limiting = limitingParts(parts).join(", ").toLowerCase();

  const changeStock = (index: number, delta: number) => {
    setParts((current) =>
      current.map((part, i) =>
        i === index ? { ...part, stock: clampStock(part.stock + delta) } : part,
      ),
    );
  };

  return (
    <div className="w-full max-w-[600px]">
      <p
        className="text-[clamp(32px,4vw,50px)] leading-[1.1] font-semibold tracking-[-0.02em]"
        aria-live="polite"
      >
        {kits === 0
          ? "Kit sold out"
          : `${kits} ${kits === 1 ? "kit" : "kits"} in stock`}
      </p>
      <p className="mt-1.5 mb-5 text-[17px]">
        Limited by: {limiting}. Change a part and watch the kit follow.
      </p>
      {parts.map((part, index) => (
        <div
          key={part.name}
          className="flex items-center justify-between gap-3 border-t border-ink py-2.5"
        >
          <div className="min-w-0">
            <span className="block leading-[1.3] font-semibold">
              {part.name}
            </span>
            <span className="text-[15px]">{part.perKit} per kit</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => changeStock(index, -1)}
              aria-label={`Remove one ${part.name.toLowerCase()}`}
              className={buttonClass}
            >
              −
            </button>
            <span className="w-[46px] text-center font-semibold tabular-nums">
              {part.stock}
            </span>
            <button
              type="button"
              onClick={() => changeStock(index, 1)}
              aria-label={`Add one ${part.name.toLowerCase()}`}
              className={buttonClass}
            >
              +
            </button>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() => setParts(sellOneKit)}
        className="mt-3.5 min-h-12 cursor-pointer rounded bg-ink px-[22px] font-semibold text-white"
      >
        Sell one kit
      </button>
    </div>
  );
}
