export default function JapanPage() {
  return (
    <div className="space-y-6">

      {/* 页面标题 */}
      <div className="rounded-2xl bg-slate-900 p-6 shadow-lg">
        <h1 className="text-3xl font-bold">
          🇯🇵 Tokyo Racecourse
        </h1>

        <p className="mt-2 text-slate-400">
          Tokyo 11R · G1 · Turf · 1600m
        </p>
      </div>

      {/* AI 推荐 */}
      <div className="rounded-2xl bg-slate-900 p-6 shadow-lg">
        <h2 className="mb-4 text-xl font-bold">
          ⭐ AI 推荐
        </h2>

        <div className="rounded-xl bg-slate-800 p-4">
          <div className="flex justify-between">
            <div>
              <div className="text-lg font-bold">
                1. Do Deuce
              </div>

              <div className="text-slate-400">
                Jockey：Yutaka Take
              </div>
            </div>

            <div className="text-right">
              <div className="text-3xl font-bold text-green-400">
                38%
              </div>

              <div className="text-sm text-slate-400">
                AI Win Probability
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 出马表 */}
      <div className="rounded-2xl bg-slate-900 p-6 shadow-lg">
        <h2 className="mb-4 text-xl font-bold">
          🏇 Runner List
        </h2>

        <table className="w-full">

          <thead>
            <tr className="border-b border-slate-700">

              <th className="py-3 text-left">No</th>

              <th className="text-left">Horse</th>

              <th className="text-left">Jockey</th>

              <th className="text-right">Rating</th>

            </tr>
          </thead>

          <tbody>

            <tr className="border-b border-slate-800">
              <td className="py-3">1</td>
              <td>Do Deuce</td>
              <td>Yutaka Take</td>
              <td className="text-right">108</td>
            </tr>

            <tr className="border-b border-slate-800">
              <td className="py-3">2</td>
              <td>Equinox</td>
              <td>C. Lemaire</td>
              <td className="text-right">110</td>
            </tr>

            <tr>
              <td className="py-3">3</td>
              <td>Liberty Island</td>
              <td>Kawada</td>
              <td className="text-right">106</td>
            </tr>

          </tbody>

        </table>
      </div>

    </div>
  );
}