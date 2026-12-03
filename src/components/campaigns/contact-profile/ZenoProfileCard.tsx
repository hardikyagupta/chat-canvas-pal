import { ChevronRight } from "lucide-react";
import sparkle from "/campaign-assets/ic-sparkle-ai.gif";
import { useProfile } from "./ProfileContext";
import { Card, LinkButton } from "./shared";

const chip =
  "rounded-full border px-4 py-1.5 font-manrope text-[13px] font-semibold";
const neutralChip = `${chip} border-[#DDE2EE] bg-[#F6F6F6] text-[#17173A]`;
const heading = "mb-3 font-manrope text-sm font-bold text-[#17173A]";

/** Half-circle gauge for a propensity score (0–1). */
function Gauge({
  fill,
  color,
  face,
}: {
  fill: number;
  color: string;
  face: string;
}) {
  const arc = "M 14 80 A 66 66 0 0 1 146 80";
  return (
    <svg
      viewBox="0 0 160 92"
      className="mx-auto w-full max-w-[180px]"
      aria-hidden="true"
    >
      <path
        d={arc}
        fill="none"
        stroke="#E7EDFF"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d={arc}
        fill="none"
        stroke={color}
        strokeWidth="12"
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray={`${fill * 100} 100`}
      />
      <circle cx="80" cy="68" r="22" fill="#F4F8FF" />
      <text x="80" y="75" textAnchor="middle" fontSize="19">
        {face}
      </text>
    </svg>
  );
}

/** Interests, traits, predicted behaviours and persona. "View insights" shows only when a handler is given. */
export default function ZenoProfileCard({
  onViewInsights,
}: {
  onViewInsights?: () => void;
}) {
  const d = useProfile();
  return (
    <Card
      icon={<img src={sparkle} alt="" className="h-4 w-4" />}
      title="Customer insights"
      action={
        onViewInsights && (
          <LinkButton onClick={onViewInsights}>
            View insights <ChevronRight className="h-3.5 w-3.5" />
          </LinkButton>
        )
      }
      bodyClassName="flex flex-col gap-6"
    >
      <div>
        <h3 className={heading}>Interests</h3>
        <div className="flex flex-wrap gap-2">
          {d.profile.affinities.map((a) => (
            <span
              key={a}
              className={`${chip} border-[#80E0C2] bg-[#ECFDF3] text-[#00815C]`}
            >
              {a}
            </span>
          ))}
        </div>
      </div>
      <div>
        <h3 className={heading}>Customer traits</h3>
        <div className="flex flex-wrap gap-2">
          {d.profile.traits.map((t) => (
            <span key={t} className={neutralChip}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <div>
        <h3 className={heading}>Predicted behaviours</h3>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {d.profile.propensities.map((p) => (
            <figure
              key={p.label}
              className="rounded-lg border border-[#DDE2EE] p-3"
            >
              <figcaption className="font-manrope text-xs font-semibold text-[#17173A]">
                {p.label}
              </figcaption>
              <div className="mt-3">
                <Gauge fill={p.fill} color={p.color} face={p.face} />
              </div>
              <p className="text-center font-manrope text-base font-bold text-[#6979F8]">
                {p.level}
              </p>
            </figure>
          ))}
        </div>
      </div>
      <div>
        <h3 className={heading}>Customer persona</h3>
        <div className="flex flex-wrap gap-2">
          {d.profile.persona.map((p) => (
            <span key={p} className={neutralChip}>
              {p}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}
