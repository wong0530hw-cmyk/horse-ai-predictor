import Link from "next/link";

export default function JapanPage() {
  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">
      <Link href="/" className="text-blue-400 hover:underline">
        ← 返回首页
      </Link>

      <h1 className="text-4xl font-bold mt-6 mb-8">
        🇯🇵 日本赛马
      </h1>

      <div className="grid gap-4">
        <Link
          href="/japan/tokyo"
          className="rounded-xl bg-slate-800 p-5 hover:bg-slate-700"
        >
          🏟 东京竞马场
        </Link>

        <Link
          href="/japan/kyoto"
          className="rounded-xl bg-slate-800 p-5 hover:bg-slate-700"
        >
          🏟 京都竞马场
        </Link>

        <Link
          href="/japan/hanshin"
          className="rounded-xl bg-slate-800 p-5 hover:bg-slate-700"
        >
          🏟 阪神竞马场
        </Link>
      </div>
    </main>
  );
}