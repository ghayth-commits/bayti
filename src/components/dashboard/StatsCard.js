export default function StatsCard({ label, value }) {
  return (
    <div className="card p-4">
      <div className="text-xs text-muted">{label}</div>
      <div className="text-xl font-bold mt-1">{value ?? 0}</div>
    </div>
  );
}