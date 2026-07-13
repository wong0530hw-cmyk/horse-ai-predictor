import Link from "next/link";

type RaceCardProps = {
  country: string;
  racecourse: string;
  race: string;
  time: string;
  distance: string;
  surface: string;
  grade: string;
};

export default function RaceCard({
  country,
  racecourse,
  race,
  time,
  distance,
  surface,
  grade,
}: RaceCardProps) {
  const gradeColor =
    grade === "G1"
      ? "bg-red-500"
      : grade === "G2"
      ? "bg-blue-500"
      : "bg-green-500";

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-5 transition hover:border-blue-500 hover:bg-slate-750 hover:shadow-xl">

      <div className="flex items-start justify-between">

        <div>

          <div className="flex items-center gap-3">

            <span className="text-2xl">
              {country}
            </span>

            <h3 className="text-xl font-bold">
              {racecourse}
            </h3>

            <span
              className={`rounded-full px-3 py-1 text-xs font-bold text-white ${gradeColor}`}
            >
              {grade}
            </span>

          </div>

          <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-300">

            <span>🏁 {race}</span>

            <span>🕒 {time}</span>

            <span>📏 {distance}</span>

            <span>🌱 {surface}</span>

          </div>

        </div>

        <Link
          href="/japan"
          className="rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700"
        >
          开始分析 →
        </Link>

      </div>

    </div>
  );
}