"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api/client";

export default function ShipmentForm() {
  const router = useRouter();
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderAddress, setSenderAddress] = useState("");
  const [senderCity, setSenderCity] = useState("");
  const [senderState, setSenderState] = useState("");
  const [senderPostal, setSenderPostal] = useState("");

  const [receiverName, setReceiverName] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [receiverAddress, setReceiverAddress] = useState("");
  const [receiverCity, setReceiverCity] = useState("");
  const [receiverState, setReceiverState] = useState("");
  const [receiverPostal, setReceiverPostal] = useState("");

  const [weight, setWeight] = useState("");
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");

  const [service, setService] = useState("EXPRESS");
  const [pickupWindow, setPickupWindow] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async () => {
    setIsSaving(true);
    try {
      await apiFetch("/shipments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender: {
            name: senderName,
            phone: senderPhone,
            line1: senderAddress,
            city: senderCity,
            state: senderState,
            postalCode: senderPostal,
            country: "USA"
          },
          receiver: {
            name: receiverName,
            phone: receiverPhone,
            line1: receiverAddress,
            city: receiverCity,
            state: receiverState,
            postalCode: receiverPostal,
            country: "USA"
          },
          package: {
            weightKg: weight ? Number(weight) : undefined,
            lengthCm: length ? Number(length) : undefined,
            widthCm: width ? Number(width) : undefined,
            heightCm: height ? Number(height) : undefined
          },
          service,
          pickupWindow: pickupWindow ? { start: new Date(pickupWindow) } : undefined
        })
      });
      router.push("/portal/shipments");
    } catch {
      setIsSaving(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
      <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Sender</p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <input
              value={senderName}
              onChange={(event) => setSenderName(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="Sender name"
            />
            <input
              value={senderPhone}
              onChange={(event) => setSenderPhone(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="Sender phone"
            />
            <input
              value={senderAddress}
              onChange={(event) => setSenderAddress(event.target.value)}
              className="md:col-span-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="Pickup address"
            />
            <input
              value={senderCity}
              onChange={(event) => setSenderCity(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="City"
            />
            <input
              value={senderState}
              onChange={(event) => setSenderState(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="State"
            />
            <input
              value={senderPostal}
              onChange={(event) => setSenderPostal(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="Postal code"
            />
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Receiver</p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <input
              value={receiverName}
              onChange={(event) => setReceiverName(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="Receiver name"
            />
            <input
              value={receiverPhone}
              onChange={(event) => setReceiverPhone(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="Receiver phone"
            />
            <input
              value={receiverAddress}
              onChange={(event) => setReceiverAddress(event.target.value)}
              className="md:col-span-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="Delivery address"
            />
            <input
              value={receiverCity}
              onChange={(event) => setReceiverCity(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="City"
            />
            <input
              value={receiverState}
              onChange={(event) => setReceiverState(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="State"
            />
            <input
              value={receiverPostal}
              onChange={(event) => setReceiverPostal(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="Postal code"
            />
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Package</p>
          <div className="mt-3 grid gap-3 md:grid-cols-4">
            <input
              value={weight}
              onChange={(event) => setWeight(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="Weight (kg)"
            />
            <input
              value={length}
              onChange={(event) => setLength(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="Length (cm)"
            />
            <input
              value={width}
              onChange={(event) => setWidth(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="Width (cm)"
            />
            <input
              value={height}
              onChange={(event) => setHeight(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="Height (cm)"
            />
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Service type</p>
            <select
              value={service}
              onChange={(event) => setService(event.target.value)}
              className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
            >
              <option value="EXPRESS">Express</option>
              <option value="STANDARD">Standard</option>
              <option value="INTERNATIONAL">International</option>
            </select>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Pickup schedule</p>
            <input
              value={pickupWindow}
              onChange={(event) => setPickupWindow(event.target.value)}
              className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="2025-10-16T09:00:00"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Confirm summary</p>
        <div className="space-y-2 text-sm text-slate-600">
          <p>Pickup: {senderAddress || "—"}, {senderCity || "—"} {senderState || ""}</p>
          <p>Delivery: {receiverAddress || "—"}, {receiverCity || "—"} {receiverState || ""}</p>
          <p>Service: {service}</p>
          <p>
            Package: {weight || "—"} kg, {length || "—"} x {width || "—"} x {height || "—"} cm
          </p>
          <p>Pickup window: {pickupWindow || "—"}</p>
        </div>
        <button
          onClick={handleSubmit}
          disabled={isSaving}
          className="w-full rounded-full bg-cactus px-4 py-3 text-sm font-semibold text-white hover:bg-cactus-dark"
        >
          {isSaving ? "Creating..." : "Confirm shipment"}
        </button>
      </div>
    </div>
  );
}
