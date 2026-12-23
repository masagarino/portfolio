"use client";

import { useState } from "react";

type Choice = "send" | "decline" | null;

export default function OmniDemo() {
  const [choice, setChoice] = useState<Choice>(null);

  const trail = [
    "Payment failure received",
    "Checked for earlier messages",
    choice === "send"
      ? "Email approved and sent"
      : choice === "decline"
        ? "Email declined, nothing sent"
        : "Email drafted, waiting for approval",
  ];

  return (
    <div className="w-full max-w-[560px]">
      <div className="rounded-md bg-white p-[clamp(20px,2.4vw,30px)]">
        <p className="text-[21px] leading-[1.3] font-semibold">
          A customer’s payment failed
        </p>
        <p className="mt-2 mb-5">
          I checked they haven’t been contacted already and drafted an email
          with a new payment link. Send it?
        </p>
        {choice === null ? (
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setChoice("send")}
              className="min-h-12 cursor-pointer rounded bg-ink px-[22px] font-semibold text-white"
            >
              Send email
            </button>
            <button
              type="button"
              onClick={() => setChoice("decline")}
              className="min-h-12 cursor-pointer rounded border border-ink bg-transparent px-[22px] font-semibold text-ink"
            >
              Don’t send
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="font-semibold" aria-live="polite">
              {choice === "send" ? "Email sent" : "Nothing was sent"}
            </p>
            <button
              type="button"
              onClick={() => setChoice(null)}
              className="min-h-12 cursor-pointer underline underline-offset-4"
            >
              Start again
            </button>
          </div>
        )}
      </div>
      <p className="mt-5 mb-1.5 font-semibold">Audit trail</p>
      {trail.map((step) => (
        <p key={step} className="border-t border-ink py-[7px] text-base">
          {step}
        </p>
      ))}
    </div>
  );
}
