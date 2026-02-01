const steps = ["Booked", "At origin yard", "At port", "On vessel", "Delivered"];

export default function StatusTimeline() {
  return (
    <div className="space-y-3">
      {steps.map((step, index) => (
        <div key={step} className="flex items-center gap-3">
          <span
            className={`h-3 w-3 rounded-full ${
              index < 3 ? "bg-forest-700" : "bg-forest-200"
            }`}
          />
          <p className="text-sm text-steel/70">{step}</p>
        </div>
      ))}
    </div>
  );
}
