import { Clock } from "lucide-react";
import sparkle from "/campaign-assets/ic-sparkle-ai.gif";
import { useProfile } from "./ProfileContext";
import { Card } from "./shared";

const HEAT: Record<string, string> = {
  L: "#E1E8FB",
  M: "#8BA3DB",
  A: "#8FB0F5",
  H: "#2F55B0",
};
const HOURS: [string, number][] = [
  ["0:00", 2],
  ["6:00", 6],
  ["12:00", 10],
  ["18:00", 14],
  ["24:00", 18],
];
const HEAT_GRID =
  "grid grid-cols-[40px_repeat(19,minmax(0,1fr))] items-center gap-1.5";
const sub = "font-manrope text-sm font-bold text-[#17173A]";

/** Peak-hour label, day-by-hour heatmap and legend for the current contact. */
export function ActivityHeatmap({ showPeak = true }: { showPeak?: boolean }) {
  const d = useProfile();
  return (
    <>
      {showPeak && (
        <p className="mb-3 font-manrope text-base font-bold text-[#2F68E5]">
          Wednesday, 12-2 pm
        </p>
      )}
      <div className={HEAT_GRID}>
        {HOURS.map(([h, col]) => (
          <span
            key={h}
            className="whitespace-nowrap text-center font-manrope text-[11px] text-[#17173A]"
            style={{ gridColumn: col + 1, gridRow: 1 }}
          >
            {h}
          </span>
        ))}
      </div>
      <div className="mt-2 flex flex-col gap-1.5">
        {d.heatmap.map(([day, cells]) => (
          <div key={day} className={HEAT_GRID}>
            <span className="font-manrope text-[11px] text-[#17173A]">
              {day}
            </span>
            {cells.split("").map((c, i) => (
              <span
                key={i}
                className="aspect-square max-h-5 rounded-[2px]"
                style={{ background: HEAT[c] }}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-center gap-8">
        {[
          ["Low", HEAT.L],
          ["Medium", HEAT.M],
          ["High", HEAT.H],
        ].map(([label, color]) => (
          <span
            key={label}
            className="flex items-center gap-2 font-manrope text-[11px] text-[#17173A]"
          >
            <span
              className="size-4 rounded-[2px]"
              style={{ background: color }}
            />{" "}
            {label}
          </span>
        ))}
      </div>
    </>
  );
}

/** "Activity patterns" heatmap and "Engagement insights" summary, shared by the Engagement and Zeno intelligence tabs. */
export default function EngagementInsights() {
  const d = useProfile();
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card icon={<Clock className="h-4 w-4" />} title="Activity patterns">
        <ActivityHeatmap />
      </Card>

      <Card
        icon={<img src={sparkle} alt="" className="h-4 w-4" />}
        title="Engagement insights"
        bodyClassName="flex flex-col gap-5"
      >
        <div>
          <h3 className={sub}>Overall engagement</h3>
          <p className="mt-1 font-manrope text-xs text-[#6F6F8D]">
            Based on historical interaction patterns
          </p>
          <p className="mt-2 font-manrope text-lg font-bold text-[#00C48C]">
            High
          </p>
        </div>
        <div>
          <h3 className={`${sub} mb-3`}>Preferred days</h3>
          <div className="flex flex-wrap gap-2">
            {["Email – Thursday", "APN – Wednesday"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-[#80E0C2] bg-[#ECFDF3] px-4 py-1.5 font-manrope text-[13px] font-semibold text-[#00815C]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 className={`${sub} mb-3`}>Preferred time</h3>
          <div className="flex flex-wrap gap-2">
            {["Email – 14:00", "APN – 12:00"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-[#DDE2EE] bg-[#F6F6F6] px-4 py-1.5 font-manrope text-[13px] font-semibold text-[#17173A]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
