import { ArrowUpRight, ChevronRight, CircleUser } from "lucide-react";
import sparkle from "/campaign-assets/ic-sparkle-ai.gif";
import { ACTIVITIES, PROFILE } from "./profile.data";
import { ActivityList, Card, LinkButton } from "./shared";

const chip = "rounded-full border px-4 py-1.5 font-manrope text-[13px] font-semibold";
const neutralChip = `${chip} border-[#DDE2EE] bg-[#F6F6F6] text-[#17173A]`;
const heading = "mb-3 font-manrope text-sm font-bold text-[#17173A]";

/** Half-circle gauge for a propensity score (0–1). */
function Gauge({ fill, color, face }: { fill: number; color: string; face: string }) {
  const arc = "M 14 80 A 66 66 0 0 1 146 80";
  return (
    <svg viewBox="0 0 160 92" className="mx-auto w-full max-w-[180px]" aria-hidden="true">
      <path d={arc} fill="none" stroke="#E7EDFF" strokeWidth="12" strokeLinecap="round" />
      <path d={arc} fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" pathLength={100} strokeDasharray={`${fill * 100} 100`} />
      <circle cx="80" cy="68" r="22" fill="#F4F8FF" />
      <text x="80" y="75" textAnchor="middle" fontSize="19">{face}</text>
    </svg>
  );
}

export default function OverviewTab({ onTab }: { onTab: (tab: "Engagement" | "User properties", toTimeline?: boolean) => void }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card
          icon={<CircleUser className="h-4 w-4" />}
          title="User profile"
          action={
            <LinkButton onClick={() => onTab("User properties")}>
              View full profile <ChevronRight className="h-3.5 w-3.5" />
            </LinkButton>
          }
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="grid size-[72px] shrink-0 place-items-center rounded-full bg-[#2F68E5] font-manrope text-xl font-bold text-white">
              {PROFILE.initials}
            </span>
            <div>
              <p className="font-manrope text-lg font-bold text-[#17173A]">{PROFILE.name}</p>
              <p className="font-manrope text-xs text-[#6F6F8D]">{PROFILE.customerId}</p>
            </div>
          </div>
          <dl className="flex flex-col gap-3">
            {PROFILE.summary.map(([label, value]) => (
              <div key={label} className="flex gap-8">
                <dt className="w-[150px] shrink-0 font-manrope text-[13px] font-medium text-[#6F6F8D]">{label}:</dt>
                <dd className="min-w-0 font-manrope text-[13px] font-semibold text-[#17173A]">{value}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <section className="flex flex-col">
          <h2 className="mb-3 font-manrope text-[15px] font-bold text-[#17173A]">Key insights</h2>
          <div className="grid flex-1 grid-cols-2 gap-4">
            {PROFILE.insights.map((i) => (
              <div
                key={i.label}
                className="flex min-h-[132px] flex-col items-center justify-center gap-2 rounded-lg border border-[#DDE2EE] bg-white text-center shadow-[0px_5px_10px_0px_rgba(23,23,58,0.05)]"
              >
                <p className="font-manrope text-[13px] font-semibold text-[#17173A]">{i.label}</p>
                <p className="font-manrope text-2xl font-bold text-[#17173A]">{i.value}</p>
                {"trend" in i && (
                  <p className="flex items-center gap-0.5 font-manrope text-[13px] font-semibold text-[#00C48C]">
                    <ArrowUpRight className="h-3.5 w-3.5" /> {i.trend}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      <Card
        icon={<img src={sparkle} alt="" className="h-4 w-4" />}
        title="Zeno intelligence"
        action={
          <LinkButton onClick={() => onTab("Engagement")}>
            View insights <ChevronRight className="h-3.5 w-3.5" />
          </LinkButton>
        }
        bodyClassName="flex flex-col gap-6"
      >
        <div>
          <h3 className={heading}>Affinities</h3>
          <div className="flex flex-wrap gap-2">
            {PROFILE.affinities.map((a) => (
              <span key={a} className={`${chip} border-[#80E0C2] bg-[#ECFDF3] text-[#00815C]`}>{a}</span>
            ))}
          </div>
        </div>
        <div>
          <h3 className={heading}>User traits</h3>
          <div className="flex flex-wrap gap-2">
            {PROFILE.traits.map((t) => <span key={t} className={neutralChip}>{t}</span>)}
          </div>
        </div>
        <div>
          <h3 className={heading}>Key propensity</h3>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {PROFILE.propensities.map((p) => (
              <figure key={p.label} className="rounded-lg border border-[#DDE2EE] p-3">
                <figcaption className="font-manrope text-xs font-semibold text-[#17173A]">{p.label}</figcaption>
                <div className="mt-3">
                  <Gauge fill={p.fill} color={p.color} face={p.face} />
                </div>
                <p className="text-center font-manrope text-base font-bold text-[#6979F8]">{p.level}</p>
              </figure>
            ))}
          </div>
        </div>
        <div>
          <h3 className={heading}>Persona</h3>
          <div className="flex flex-wrap gap-2">
            {PROFILE.persona.map((p) => <span key={p} className={neutralChip}>{p}</span>)}
          </div>
        </div>
      </Card>

      <Card
        title="Latest activity"
        action={
          <LinkButton onClick={() => onTab("Engagement", true)}>
            View user timeline <ChevronRight className="h-3.5 w-3.5" />
          </LinkButton>
        }
      >
        <p className="mb-3 font-manrope text-xs text-[#6F6F8D]">Upcoming activities</p>
        <ActivityList items={ACTIVITIES} />
      </Card>
    </div>
  );
}
