import RaceCard from "../race/RaceCard";
import AiPickCard from "../AiPickCard";
import StatisticsCard from "./StatisticsCard";
import { races } from "../../data/races";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* 今日赛事 */}
      <section className="rounded-2xl bg-slate-900 p-6 shadow-lg">
        <h2 className="mb-6 text-2xl font-bold">📅 今日赛事</h2>

        <div className="space-y-4">
          {races.map((race) => (
            <RaceCard
              key={`${race.country}-${race.racecourse}-${race.race}`}
              country={race.country}
              racecourse={race.racecourse}
              race={race.race}
              time={race.time}
              distance={race.distance}
              surface={race.surface}
              grade={race.grade}
            />
          ))}
        </div>
      </section>

      {/* AI 今日精选 */}
      <section className="rounded-2xl bg-slate-900 p-6 shadow-lg">
        <h2 className="mb-6 text-2xl font-bold">⭐ AI 今日精选</h2>

        <div className="space-y-3">
          <AiPickCard
            horse="Beauty Eternal"
            number={3}
            probability={38}
            jockey="Z Purton"
          />

          <AiPickCard
            horse="Ka Ying Rising"
            number={5}
            probability={22}
            jockey="H Bowman"
          />

          <AiPickCard
            horse="Voyage Bubble"
            number={7}
            probability={15}
            jockey="J McDonald"
          />
        </div>
      </section>

      {/* 今日统计 */}
      <section className="rounded-2xl bg-slate-900 p-6 shadow-lg">
        <h2 className="mb-6 text-2xl font-bold">📊 今日统计</h2>

        <div className="grid grid-cols-3 gap-4">
          <StatisticsCard title="日本赛事" value="12" />
          <StatisticsCard title="香港赛事" value="10" />
          <StatisticsCard title="澳洲赛事" value="15" />
        </div>
      </section>
    </div>
  );
}