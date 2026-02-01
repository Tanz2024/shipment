const timeline = [
  { label: "Picked up", detail: "Denver, CO", time: "Oct 14, 09:12" },
  { label: "Departed hub", detail: "Cheyenne, WY", time: "Oct 14, 13:40" },
  { label: "In transit", detail: "North Platte, NE", time: "Oct 14, 18:05" },
  { label: "Arriving", detail: "Kansas City, MO", time: "Oct 15, 06:20" }
];

export default function TrackingTimeline() {
  return (
    <div className="space-y-3">
      {timeline.map((event) => (
        <div key={event.label} className="flex items-center justify-between rounded-2xl bg-forest-50 px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-forest-900">{event.label}</p>
            <p className="text-xs text-steel/70">{event.detail}</p>
          </div>
          <span className="text-xs text-forest-600">{event.time}</span>
        </div>
      ))}
    </div>
  );
}
