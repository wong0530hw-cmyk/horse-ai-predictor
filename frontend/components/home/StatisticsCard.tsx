type StatisticsCardProps = {
  title: string;
  value: string;
};

export default function StatisticsCard({
  title,
  value,
}: StatisticsCardProps) {
  return (
    <div className="rounded-xl bg-slate-800 p-5 text-center transition hover:bg-slate-700">
      <div className="text-sm text-slate-400">
        {title}
      </div>

      <div className="mt-2 text-3xl font-bold text-green-400">
        {value}
      </div>
    </div>
  );
}