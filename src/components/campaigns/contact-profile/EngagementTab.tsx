import { useState, type ReactNode } from "react";
import { Calendar, ChevronDown, Crown, ListFilter, Search } from "lucide-react";
import { toast } from "sonner";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import IconButton from "@/components/campaigns/IconButton";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { type Reach } from "./profile.data";
import { useProfile } from "./ProfileContext";
import ActivityFeedCard from "./ActivityFeedCard";
import EngagementInsights from "./EngagementInsights";
import MessageHistoryCard from "./MessageHistoryCard";
import { ActivityList, Card, CHANNEL_ICONS } from "./shared";

const REACH: Record<Reach, { color: string; label: string }> = {
  yes: { color: "#00C48C", label: "Opted in" },
  no: { color: "#F05C5C", label: "Opted out" },
  unknown: { color: "#FFCF5C", label: "Not active" },
};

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
        <TooltipPrimitive.Arrow
          className="fill-[#191919]"
          width={16}
          height={8}
        />
      </TooltipContent>
    </Tooltip>
  );
}

export default function EngagementTab() {
  const d = useProfile();
  const [query, setQuery] = useState("");
  const [more, setMore] = useState(false);

  const q = query.trim().toLowerCase();
  const timeline = (
    more || q ? [...d.activities, ...d.olderActivities] : d.activities
  ).filter((a) => !q || `${a.title} ${a.detail}`.toLowerCase().includes(q));

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h2 className="mb-3 font-manrope text-base font-bold text-[#17173A]">
          Reachability
        </h2>
        <ul className="flex flex-wrap gap-4">
          {d.reachability.map((r) => {
            const Icon = CHANNEL_ICONS[r.channel];
            return (
              <li
                key={r.channel}
                className="relative flex h-14 items-center gap-3 rounded-lg border border-[#DDE2EE] bg-white px-4"
              >
                <Icon className="h-4 w-4 text-[#6F6F8D]" strokeWidth={1.8} />
                <span className="font-manrope text-sm font-bold text-[#17173A]">
                  {r.channel}
                </span>
                {/* Status indicator: a solid dot inside a tinted halo of the same colour. */}
                <Hint
                  label={REACH[r.reach].label}
                  side="bottom"
                  className="relative grid size-4 place-items-center rounded-full"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full opacity-20"
                    style={{ background: REACH[r.reach].color }}
                  />
                  <span
                    aria-hidden
                    className="size-2.5 rounded-full"
                    style={{ background: REACH[r.reach].color }}
                  />
                </Hint>
                {r.preferred && (
                  <Hint
                    label="Preferred channel"
                    className="absolute -right-1.5 -top-2 rounded-full"
                  >
                    <Crown
                      aria-hidden
                      className="h-4 w-4 rotate-12 fill-[#FFCF5C] text-[#E7B231]"
                    />
                  </Hint>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Contacts with their own Zeno intelligence tab show these there instead. */}
      {!d.zenoTab && <EngagementInsights />}

      {d.combinedActivity ? (
        <ActivityFeedCard />
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <section
            id="profile-timeline"
            className="min-w-0 scroll-mt-4 rounded-lg border border-[#DDE2EE] bg-white shadow-[0px_5px_10px_0px_rgba(23,23,58,0.05)]"
          >
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDE2EE] px-6 py-3">
              <h2 className="font-manrope text-base font-bold text-[#17173A]">
                Timeline
              </h2>
              <div className="flex items-center gap-2">
                <label className="flex h-8 w-[260px] items-center gap-2 rounded-[8px] border border-[#DDE2EE] bg-white px-3 focus-within:border-[#2F68E5]">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search timeline"
                    className="min-w-0 flex-1 bg-transparent font-manrope text-[13px] text-[#17173A] outline-none placeholder:text-[#9494AE]"
                  />
                  <Search
                    className="h-4 w-4 text-[#6F6F8D]"
                    strokeWidth={1.8}
                  />
                </label>
                <IconButton
                  label="Filter timeline"
                  onClick={() => toast("Timeline filters will open here.")}
                >
                  <ListFilter className="h-4 w-4" strokeWidth={1.8} />
                </IconButton>
                <IconButton
                  label="Pick dates"
                  onClick={() => toast("The date picker will open here.")}
                >
                  <Calendar className="h-4 w-4" strokeWidth={1.8} />
                </IconButton>
              </div>
            </header>
            <div className="px-6 py-4">
              <p className="mb-3 font-manrope text-xs text-[#6F6F8D]">
                Upcoming activities
              </p>
              {timeline.length ? (
                <ActivityList items={timeline} />
              ) : (
                <p className="py-6 text-center font-manrope text-sm text-[#6F6F8D]">
                  No activity matches “{query}”.
                </p>
              )}
              {!q && (
                <button
                  type="button"
                  onClick={() => setMore((m) => !m)}
                  className="mt-4 flex items-center gap-1 font-manrope text-[13px] font-semibold text-[#2F68E5] hover:underline"
                >
                  {more ? "View less" : "View more"}
                  <ChevronDown
                    className={`h-3.5 w-3.5 ${more ? "rotate-180" : ""}`}
                  />
                </button>
              )}
            </div>
          </section>

          <MessageHistoryCard />
        </div>
      )}
    </div>
  );
}
