import { useMemo, useState } from "react";
import {
  Calendar,
  ChevronDown,
  Info,
  ListFilter,
  Search,
  ShoppingCart,
} from "lucide-react";
import { toast } from "sonner";
import { IconCampaigns, IconJourney } from "@/components/campaigns/EngageL2";
import IconButton from "@/components/campaigns/IconButton";
import { useProfile } from "./ProfileContext";
import { AnonTag, CHANNEL_ICONS, LinkButton } from "./shared";

type Filter = "All" | "Purchases & events" | "Messages";
const FILTERS: Filter[] = ["All", "Purchases & events", "Messages"];
const PAGE = 8;

type Entry = {
  at: number;
  kind: "activity" | "message";
  title: string;
  /** Second line for activities; messages build their own. */
  detail?: string;
  time: string;
  anon?: string;
  channel?: string;
  source?: "Campaign" | "Journey";
  campaign?: string;
  message?: string;
  destination?: string;
};

const day = (ms: number) =>
  new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

/** Purchases, payments and message events of one contact in a single newest-first feed. */
export default function ActivityFeedCard() {
  const d = useProfile();
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [all, setAll] = useState(false);

  const entries = useMemo<Entry[]>(() => {
    const acts = [...d.activities, ...d.olderActivities].map((a): Entry => ({
      at: Date.parse(`${a.date ?? ""} ${a.time}`.toUpperCase()) || 0,
      kind: "activity",
      title: a.title,
      detail: a.detail,
      time: a.time,
      anon: a.anon,
    }));
    const msgs = d.messageHistory.map((m): Entry => ({
      at: Date.parse(m.time) || 0,
      kind: "message",
      title: `${m.channel} · ${m.event}`,
      time: m.time.replace(/^.*?\d{4} /, ""),
      anon: m.anon,
      channel: m.channel,
      source: m.source,
      campaign: m.campaign,
      message: m.message,
      destination: m.destination,
    }));
    return [...acts, ...msgs].sort((a, b) => b.at - a.at);
  }, [d]);

  const q = query.trim().toLowerCase();
  const list = entries
    .filter(
      (e) =>
        filter === "All" || (filter === "Messages") === (e.kind === "message"),
    )
    .filter(
      (e) =>
        !q ||
        `${e.title} ${e.detail ?? ""} ${e.campaign ?? ""} ${e.destination ?? ""}`
          .toLowerCase()
          .includes(q),
    );
  const shown = all || q ? list : list.slice(0, PAGE);

  // Group by calendar day, keeping newest-first order.
  const groups: { label: string; items: Entry[] }[] = [];
  shown.forEach((e) => {
    const label = day(e.at);
    const last = groups[groups.length - 1];
    if (last?.label === label) last.items.push(e);
    else groups.push({ label, items: [e] });
  });

  return (
    <section
      id="profile-timeline"
      className="scroll-mt-4 rounded-lg border border-[#DDE2EE] bg-white shadow-[0px_5px_10px_0px_rgba(23,23,58,0.05)]"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDE2EE] px-6 py-3">
        <h2 className="font-manrope text-base font-bold text-[#17173A]">
          Activity
        </h2>
        <div className="flex items-center gap-2">
          <label className="flex h-8 w-[260px] items-center gap-2 rounded-[8px] border border-[#DDE2EE] bg-white px-3 focus-within:border-[#2F68E5]">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search activity"
              className="min-w-0 flex-1 bg-transparent font-manrope text-[13px] text-[#17173A] outline-none placeholder:text-[#9494AE]"
            />
            <Search className="h-4 w-4 text-[#6F6F8D]" strokeWidth={1.8} />
          </label>
          <IconButton
            label="Filter activity"
            onClick={() => toast("Activity filters will open here.")}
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
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label="Activity type"
            className="flex rounded-lg bg-[#F0F2F8] p-0.5"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={f === filter}
                onClick={() => setFilter(f)}
                className={`h-7 rounded-md px-3 font-manrope text-xs font-semibold ${
                  f === filter
                    ? "bg-white text-[#2F68E5] shadow-sm"
                    : "text-[#6F6F8D] hover:text-[#17173A]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <p className="flex flex-1 items-center gap-2 rounded-lg bg-[#EDF1FF] px-3 py-1.5 font-manrope text-xs font-medium text-[#17173A]">
            <Info
              className="h-4 w-4 shrink-0 text-[#2F68E5]"
              strokeWidth={1.8}
            />
            Message events are shown for the past 30 days.
          </p>
        </div>

        {groups.length ? (
          groups.map((g) => (
            <div key={g.label} className="mb-2 last:mb-0">
              <p className="mb-3 mt-2 font-manrope text-xs font-semibold text-[#6F6F8D]">
                {g.label}
              </p>
              <ol>
                {g.items.map((e, i) => {
                  const Icon = e.channel ? CHANNEL_ICONS[e.channel] : null;
                  const Source =
                    e.source === "Journey" ? IconJourney : IconCampaigns;
                  return (
                    <li
                      key={`${e.at}-${e.title}-${i}`}
                      className="relative flex gap-3 pb-4"
                    >
                      <span
                        aria-hidden
                        className="absolute left-5 top-10 h-[calc(100%-40px)] w-px bg-[#DDE2EE]"
                      />
                      <span
                        className={`grid size-10 shrink-0 place-items-center rounded-lg border ${
                          e.kind === "message"
                            ? "border-[#DDE2EE] bg-[#F4F6FB] text-[#6F6F8D]"
                            : "border-[#2F68E5] bg-[#EDF1FF] text-[#2F68E5]"
                        }`}
                      >
                        {Icon ? (
                          <Icon className="h-4 w-4" strokeWidth={1.8} />
                        ) : (
                          <ShoppingCart className="h-4 w-4" strokeWidth={2} />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="flex flex-wrap items-center gap-2 font-manrope text-sm font-semibold text-[#17173A]">
                          {e.title}
                          {e.anon && <AnonTag id={e.anon} />}
                        </p>
                        {e.kind === "activity" ? (
                          <p className="mt-1 max-w-[720px] font-manrope text-xs leading-[18px] text-[#6F6F8D]">
                            {e.detail}
                          </p>
                        ) : (
                          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-manrope text-xs leading-[18px] text-[#6F6F8D]">
                            <Source
                              aria-hidden
                              className="h-3.5 w-3.5 shrink-0"
                            />
                            <LinkButton
                              onClick={() =>
                                toast(`${e.campaign} will open here.`)
                              }
                            >
                              {e.campaign}
                            </LinkButton>
                            <span aria-hidden>·</span>
                            {e.message}
                            <span aria-hidden>·</span>
                            {e.destination}
                          </p>
                        )}
                      </div>
                      <time className="shrink-0 font-manrope text-xs font-medium text-[#6F6F8D]">
                        {e.time}
                      </time>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))
        ) : (
          <p className="py-6 text-center font-manrope text-sm text-[#6F6F8D]">
            Nothing matches your search.
          </p>
        )}

        {!q && list.length > PAGE && (
          <button
            type="button"
            onClick={() => setAll((m) => !m)}
            className="mt-2 flex items-center gap-1 font-manrope text-[13px] font-semibold text-[#2F68E5] hover:underline"
          >
            {all ? "View less" : "View more"}
            <ChevronDown className={`h-3.5 w-3.5 ${all ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>
    </section>
  );
}
