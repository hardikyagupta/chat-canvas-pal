import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  History,
  Info,
  ListFilter,
} from "lucide-react";
import { toast } from "sonner";
import { IconCampaigns, IconJourney } from "@/components/campaigns/EngageL2";
import IconButton from "@/components/campaigns/IconButton";
import { type MessageEvent } from "./profile.data";
import { useProfile } from "./ProfileContext";
import { AnonTag, Card, CHANNEL_ICONS, LinkButton } from "./shared";

const COLUMNS: { key: keyof MessageEvent; label: string }[] = [
  { key: "channel", label: "Channel" },
  { key: "event", label: "Event" },
  { key: "time", label: "Time" },
  { key: "campaign", label: "Campaign / Journey" },
  { key: "message", label: "Message sent" },
  { key: "destination", label: "Destination" },
];

/** Messages sent to this contact, newest first; only Time can be re-ordered. */
export default function MessageHistoryCard() {
  const { messageHistory } = useProfile();
  const [oldestFirst, setOldestFirst] = useState(false);

  const rows = [...messageHistory].sort(
    (a, b) =>
      (Date.parse(a.time) - Date.parse(b.time)) * (oldestFirst ? 1 : -1),
  );
  const SortIcon = oldestFirst ? ChevronUp : ChevronDown;

  return (
    <Card
      icon={<History className="h-4 w-4" />}
      title="Message history"
      action={
        <IconButton
          label="Filter message history"
          className="ml-auto"
          onClick={() => toast("Message history filters will open here.")}
        >
          <ListFilter className="h-4 w-4" strokeWidth={1.8} />
        </IconButton>
      }
    >
      <p className="mb-3 flex items-center gap-2 rounded-lg bg-[#EDF1FF] px-3 py-2 font-manrope text-xs font-medium text-[#17173A]">
        <Info className="h-4 w-4 shrink-0 text-[#2F68E5]" strokeWidth={1.8} />
        Events are shown for the past 30 days.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left font-manrope">
          <thead>
            <tr className="border-b border-[#DDE2EE]">
              {COLUMNS.map((c) => (
                <th
                  key={c.key}
                  aria-sort={
                    c.key === "time"
                      ? oldestFirst
                        ? "ascending"
                        : "descending"
                      : undefined
                  }
                  className="whitespace-nowrap px-3 py-3 text-xs font-bold text-[#6F6F8D] first:pl-0"
                >
                  {c.key === "time" ? (
                    <button
                      type="button"
                      onClick={() => setOldestFirst((o) => !o)}
                      className="flex items-center gap-1 font-bold hover:text-[#17173A]"
                    >
                      {c.label}
                      <SortIcon
                        aria-hidden
                        className="h-3.5 w-3.5 text-[#17173A]"
                      />
                    </button>
                  ) : (
                    c.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const ChannelIcon = CHANNEL_ICONS[r.channel];
              const SourceIcon =
                r.source === "Journey" ? IconJourney : IconCampaigns;
              return (
                <tr
                  key={`${r.time}-${r.event}`}
                  className="border-b border-[#EDF0F7] text-[13px] font-medium text-[#17173A] last:border-0"
                >
                  <td className="px-3 py-3 first:pl-0">
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <ChannelIcon
                        aria-hidden
                        className="h-4 w-4 shrink-0 text-[#6F6F8D]"
                        strokeWidth={1.8}
                      />
                      {r.channel}
                    </span>
                  </td>
                  <td className="px-3 py-3">{r.event}</td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {r.time}
                    {r.anon && (
                      <span className="mt-1 block">
                        <AnonTag id={r.anon} />
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-3">
                    <span className="flex items-center gap-2">
                      <span
                        role="img"
                        aria-label={r.source}
                        title={r.source}
                        className="shrink-0 text-[#6F6F8D]"
                      >
                        <SourceIcon className="h-4 w-4" />
                      </span>
                      <LinkButton
                        onClick={() => toast(`${r.campaign} will open here.`)}
                      >
                        {r.campaign}
                      </LinkButton>
                    </span>
                  </td>
                  <td className="px-3 py-3">{r.message}</td>
                  <td className="px-3 py-3">{r.destination}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
