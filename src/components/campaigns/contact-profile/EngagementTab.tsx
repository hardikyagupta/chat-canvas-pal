import { useState, type ReactNode } from "react";
import {
  AppWindow,
  Calendar,
  ChevronDown,
  Clock,
  Crown,
  ListFilter,
  Mail,
  MessageSquare,
  MessageSquareText,
  Monitor,
  MousePointerClick,
  Phone,
  Search,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import sparkle from "/campaign-assets/ic-sparkle-ai.gif";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import IconButton from "@/components/campaigns/IconButton";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ACTIVITIES, CAMPAIGN_CLICKS, HEATMAP, OLDER_ACTIVITIES, REACHABILITY, type Reach } from "./profile.data";
import { ActivityList, Card } from "./shared";

const CHANNEL_ICONS: Record<string, LucideIcon> = {
  "App push": Smartphone,
  Email: Mail,
  "In-app": AppWindow,
  SMS: MessageSquare,
  "Web push": Monitor,
  WhatsApp: Phone,
  RCS: MessageSquareText,
};
const REACH: Record<Reach, { color: string; label: string }> = {
  yes: { color: "#00C48C", label: "Opted in" },
  no: { color: "#F05C5C", label: "Opted out" },
  unknown: { color: "#FFCF5C", label: "Not active" },
};
const HEAT: Record<string, string> = { L: "#E1E8FB", M: "#8BA3DB", A: "#8FB0F5", H: "#2F55B0" };
const HOURS: [string, number][] = [["0:00", 2], ["6:00", 6], ["12:00", 10], ["18:00", 14], ["24:00", 18]];
const HEAT_GRID = "grid grid-cols-[40px_repeat(19,minmax(0,1fr))] items-center gap-1.5";
const sub = "font-manrope text-sm font-bold text-[#17173A]";

/** Hover label for a focusable marker: near-black bubble with a pointer. */
function Hint({
  label,
  side = "top",
  className,
  children,
}: {
  label: string;
  side?: "top" | "bottom";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Tooltip delayDuration={100}>
      <TooltipTrigger asChild>
        <span tabIndex={0} role="img" aria-label={label} className={className}>
          {children}
        </span>
      </TooltipTrigger>
      <TooltipContent
        side={side}
        sideOffset={4}
        className="z-[60] overflow-visible rounded-[4px] border-0 bg-[#191919] p-[10px] font-manrope text-xs font-normal leading-none text-white shadow-[0px_5px_15px_rgba(23,23,58,0.15)]"
      >
        {label}
        <TooltipPrimitive.Arrow className="fill-[#191919]" width={16} height={8} />
      </TooltipContent>
    </Tooltip>
  );
}

export default function EngagementTab() {
  const [query, setQuery] = useState("");
  const [more, setMore] = useState(false);

  const q = query.trim().toLowerCase();
  const timeline = (more || q ? [...ACTIVITIES, ...OLDER_ACTIVITIES] : ACTIVITIES).filter(
    (a) => !q || `${a.title} ${a.detail}`.toLowerCase().includes(q)
  );

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h2 className="mb-3 font-manrope text-base font-bold text-[#17173A]">Reachability</h2>
        <ul className="flex flex-wrap gap-4">
          {REACHABILITY.map((r) => {
            const Icon = CHANNEL_ICONS[r.channel];
            return (
              <li
                key={r.channel}
                className="relative flex h-14 items-center gap-3 rounded-lg border border-[#DDE2EE] bg-white px-4"
              >
                <Icon className="h-4 w-4 text-[#6F6F8D]" strokeWidth={1.8} />
                <span className="font-manrope text-sm font-bold text-[#17173A]">{r.channel}</span>
                {/* Status indicator: a solid dot inside a tinted halo of the same colour. */}
                <Hint label={REACH[r.reach].label} side="bottom" className="relative grid size-4 place-items-center rounded-full">
                  <span aria-hidden className="absolute inset-0 rounded-full opacity-20" style={{ background: REACH[r.reach].color }} />
                  <span aria-hidden className="size-2.5 rounded-full" style={{ background: REACH[r.reach].color }} />
                </Hint>
                {r.preferred && (
                  <Hint label="Preferred channel" className="absolute -right-1.5 -top-2 rounded-full">
                    <Crown aria-hidden className="h-4 w-4 rotate-12 fill-[#FFCF5C] text-[#E7B231]" />
                  </Hint>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card icon={<Clock className="h-4 w-4" />} title="Most active">
          <p className="mb-3 font-manrope text-base font-bold text-[#2F68E5]">Wednesday, 12-2 pm</p>
          <div className={HEAT_GRID}>
            {HOURS.map(([h, col]) => (
              <span key={h} className="whitespace-nowrap text-center font-manrope text-[11px] text-[#17173A]" style={{ gridColumn: col + 1, gridRow: 1 }}>
                {h}
              </span>
            ))}
          </div>
          <div className="mt-2 flex flex-col gap-1.5">
            {HEATMAP.map(([day, cells]) => (
              <div key={day} className={HEAT_GRID}>
                <span className="font-manrope text-[11px] text-[#17173A]">{day}</span>
                {cells.split("").map((c, i) => (
                  <span key={i} className="aspect-square max-h-5 rounded-[2px]" style={{ background: HEAT[c] }} />
                ))}
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-center gap-8">
            {[["Low", HEAT.L], ["Medium", HEAT.M], ["High", HEAT.H]].map(([label, color]) => (
              <span key={label} className="flex items-center gap-2 font-manrope text-[11px] text-[#17173A]">
                <span className="size-4 rounded-[2px]" style={{ background: color }} /> {label}
              </span>
            ))}
          </div>
        </Card>

        <Card icon={<img src={sparkle} alt="" className="h-4 w-4" />} title="Zeno intelligence" bodyClassName="flex flex-col gap-5">
          <div>
            <h3 className={sub}>Overall engagement</h3>
            <p className="mt-1 font-manrope text-xs text-[#6F6F8D]">Based on historical interaction patterns</p>
            <p className="mt-2 font-manrope text-lg font-bold text-[#00C48C]">High</p>
          </div>
          <div>
            <h3 className={`${sub} mb-3`}>Preferred days</h3>
            <div className="flex flex-wrap gap-2">
              {["Email – Thursday", "APN – Wednesday"].map((t) => (
                <span key={t} className="rounded-full border border-[#80E0C2] bg-[#ECFDF3] px-4 py-1.5 font-manrope text-[13px] font-semibold text-[#00815C]">{t}</span>
              ))}
            </div>
          </div>
          <div>
            <h3 className={`${sub} mb-3`}>Preferred time</h3>
            <div className="flex flex-wrap gap-2">
              {["Email – 14:00", "APN – 12:00"].map((t) => (
                <span key={t} className="rounded-full border border-[#DDE2EE] bg-[#F6F6F6] px-4 py-1.5 font-manrope text-[13px] font-semibold text-[#17173A]">{t}</span>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Card icon={<MousePointerClick className="h-4 w-4" />} title="Campaign click performance">
        <div className="flex gap-3">
          <span className="self-center font-manrope text-xs text-[#17173A] [writing-mode:vertical-rl] rotate-180">No. of clicks</span>
          <div className="flex h-[260px] flex-col justify-between py-0 text-right font-manrope text-xs text-[#6F6F8D]">
            {[10, 8, 6, 4, 2, 0].map((n) => <span key={n} className="-my-2 leading-4">{n}</span>)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="relative h-[260px]">
              {[0, 20, 40, 60, 80, 100].map((top) => (
                <span key={top} aria-hidden className="absolute inset-x-0 h-px bg-[#EDF0F7]" style={{ top: `${top}%` }} />
              ))}
              <div className="absolute inset-0 flex items-end">
                {CAMPAIGN_CLICKS.map((c) => (
                  <div key={c.name} className="flex h-full flex-1 items-end justify-center">
                    <span
                      title={`${c.name} (Email): ${c.clicks} clicks`}
                      className="w-8 rounded-t-[3px] bg-[#2F68E5] transition-opacity hover:opacity-80"
                      style={{ height: `${c.clicks * 10}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex">
              {CAMPAIGN_CLICKS.map((c) => (
                <span key={c.name} className="flex-1 px-1 text-center font-manrope text-[11px] leading-4 text-[#6F6F8D]">
                  {c.name}
                  <br />
                  (Email)
                </span>
              ))}
            </div>
            <p className="mt-3 text-center font-manrope text-xs text-[#17173A]">Campaign name</p>
          </div>
        </div>
      </Card>

      <section id="profile-timeline" className="scroll-mt-4 rounded-lg border border-[#DDE2EE] bg-white shadow-[0px_5px_10px_0px_rgba(23,23,58,0.05)]">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDE2EE] px-6 py-3">
          <h2 className="font-manrope text-base font-bold text-[#17173A]">Timeline</h2>
          <div className="flex items-center gap-2">
            <label className="flex h-8 w-[260px] items-center gap-2 rounded-[8px] border border-[#DDE2EE] bg-white px-3 focus-within:border-[#2F68E5]">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search timeline"
                className="min-w-0 flex-1 bg-transparent font-manrope text-[13px] text-[#17173A] outline-none placeholder:text-[#9494AE]"
              />
              <Search className="h-4 w-4 text-[#6F6F8D]" strokeWidth={1.8} />
            </label>
            <IconButton label="Filter timeline" onClick={() => toast("Timeline filters will open here.")}>
              <ListFilter className="h-4 w-4" strokeWidth={1.8} />
            </IconButton>
            <IconButton label="Pick dates" onClick={() => toast("The date picker will open here.")}>
              <Calendar className="h-4 w-4" strokeWidth={1.8} />
            </IconButton>
          </div>
        </header>
        <div className="px-6 py-4">
          <p className="mb-3 font-manrope text-xs text-[#6F6F8D]">Upcoming activities</p>
          {timeline.length ? (
            <ActivityList items={timeline} />
          ) : (
            <p className="py-6 text-center font-manrope text-sm text-[#6F6F8D]">No activity matches “{query}”.</p>
          )}
          {!q && (
            <button type="button" onClick={() => setMore((m) => !m)} className="mt-4 flex items-center gap-1 font-manrope text-[13px] font-semibold text-[#2F68E5] hover:underline">
              {more ? "View less" : "View more"}
              <ChevronDown className={`h-3.5 w-3.5 ${more ? "rotate-180" : ""}`} />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
