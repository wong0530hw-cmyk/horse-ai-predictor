import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold mb-2">
          🏇 Horse AI Predictor
        </h1>

        <p className="text-slate-400 mb-10">
          AI Horse Racing Analysis System
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <Link
            href="/japan"
            className="rounded-2xl bg-green-600 p-8 hover:bg-green-700 transition"
          >
            <h2 className="text-3xl font-bold">🇯🇵</h2>

            <p className="mt-4 text-xl">
              日本赛马
            </p>
          </Link>

          <Link
            href="/hongkong"
            className="rounded-2xl bg-red-600 p-8 hover:bg-red-700 transition"
          >
            <h2 className="text-3xl font-bold">🇭🇰</h2>

            <p className="mt-4 text-xl">
              香港赛马
            </p>
          </Link>

          <Link
            href="/australia"
            className="rounded-2xl bg-blue-600 p-8 hover:bg-blue-700 transition"
          >
            <h2 className="text-3xl font-bold">🇦🇺</h2>

            <p className="mt-4 text-xl">
              澳洲赛马
            </p>
          </Link>

        </div>

        <div className="mt-12 rounded-2xl bg-slate-900 p-8">

          <h2 className="text-3xl font-bold mb-6">
            ⭐ 今日 AI 精选
          </h2>

          <div className="space-y-3">

            <div className="flex justify-between bg-slate-800 rounded-xl p-4">
              <span>🥇 3号 马</span>
              <span className="text-green-400">38%</span>
            </div>

            <div className="flex justify-between bg-slate-800 rounded-xl p-4">
              <span>🥈 7号 马</span>
              <span className="text-yellow-400">22%</span>
            </div>

            <div className="flex justify-between bg-slate-800 rounded-xl p-4">
              <span>🥉 5号 马</span>
              <span className="text-orange-400">15%</span>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
}