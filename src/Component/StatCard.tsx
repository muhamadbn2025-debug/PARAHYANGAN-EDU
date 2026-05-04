// components/StatCard.tsx
interface Props {
  label: string;
  value: string | number;
  color: string;
}

export default function StatCard({ label, value, color }: Props) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition">
      <p className="text-gray-400 text-sm mb-1">{label}</p>
      <p className={`text-3xl font-bold ${color}`}>{value}</p>
    </div>
  );
}