type AiPickCardProps = {
  number: number;
  horse: string;
  probability: number;
};

export default function AiPickCard({
  number,
  horse,
  probability,
}: AiPickCardProps) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-slate-800 p-4 hover:bg-slate-700 transition">
      <div>
        <div className="text-lg font-bold">
          #{number} {horse}
        </div>

        <div className="text-sm text-slate-400">
          AI 推荐
        </div>
      </div>

      <div className="text-2xl font-bold text-green-400">
        {probability}%
      </div>
    </div>
  );
}