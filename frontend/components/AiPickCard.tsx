type AiPickCardProps = {
  horse: string;
  number: number;
  probability: number;
  jockey: string;
};

export default function AiPickCard({
  horse,
  number,
  probability,
  jockey,
}: AiPickCardProps) {
  return (
    <div className="rounded-xl bg-slate-800 p-4 hover:bg-slate-700 transition">
      <div className="flex items-center justify-between">

        <div>
          <div className="text-lg font-bold">
            #{number} {horse}
          </div>

          <div className="text-sm text-slate-400">
            骑师：{jockey}
          </div>
        </div>

        <div className="text-right">
          <div className="text-2xl font-bold text-green-400">
            {probability}%
          </div>

          <div className="text-xs text-slate-400">
            AI 胜率
          </div>
        </div>

      </div>
    </div>
  );
}