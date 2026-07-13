import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-8">
        🏇 Horse AI
      </h2>

      <nav className="space-y-3">

        <Link
          href="/"
          className="block rounded-lg p-3 hover:bg-slate-700"
        >
          🏠 首页
        </Link>

        <Link
          href="/japan"
          className="block rounded-lg p-3 hover:bg-slate-700"
        >
          🇯🇵 日本赛马
        </Link>

        <Link
          href="/hongkong"
          className="block rounded-lg p-3 hover:bg-slate-700"
        >
          🇭🇰 香港赛马
        </Link>

        <Link
          href="/australia"
          className="block rounded-lg p-3 hover:bg-slate-700"
        >
          🇦🇺 澳洲赛马
        </Link>

      </nav>
    </aside>
  );
}