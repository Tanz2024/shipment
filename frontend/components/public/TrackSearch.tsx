"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TrackSearch({ variant = "default" }: { variant?: "default" | "inverse" }) {
  const router = useRouter();
  const [trackingNumber, setTrackingNumber] = useState("");

  const handleTrack = () => {
    if (!trackingNumber.trim()) {
      return;
    }
    router.push(`/track/${trackingNumber.trim()}`);
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-4 sm:flex-row">
      <input
        value={trackingNumber}
        onChange={(event) => setTrackingNumber(event.target.value)}
        placeholder="Tracking number"
        className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-4 text-base"
      />
      <button
        onClick={handleTrack}
        className={
          variant === "inverse"
            ? "rounded-2xl bg-white px-6 py-4 text-sm font-semibold text-cactus hover:bg-cactus-tint"
            : "rounded-2xl bg-cactus px-6 py-4 text-sm font-semibold text-white hover:bg-cactus-dark"
        }
      >
        Track
      </button>
    </div>
  );
}
