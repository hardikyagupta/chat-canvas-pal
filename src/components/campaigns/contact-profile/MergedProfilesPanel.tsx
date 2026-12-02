import { GitMerge, Globe, Smartphone, X } from "lucide-react";
import IconButton from "@/components/campaigns/IconButton";
import { useProfile } from "./ProfileContext";
import type { MergedProfile } from "./profile.data";

/** Each merged profile contributes two moments: when it was first seen and when it was merged in. Newest first. */
const buildEvents = (merged: MergedProfile[], name: string) =>
  merged
    .flatMap((m) => {
      const Icon = m.source.startsWith("Web") ? Globe : Smartphone;
      return [
        {
          key: `${m.id}-merged`,
          id: m.id,
          time: m.mergedOn,
          merged: true,
          Icon,
          text: `was merged into ${name}`,
          note: `${m.events} events carried over to this profile`,
        },
        {
          key: `${m.id}-seen`,
          id: m.id,
          time: m.firstSeen,
          merged: false,
          Icon,
          text: "was first seen",
          note: m.source,
        },
      ];
    })
    .sort((a, b) => Date.parse(b.time) - Date.parse(a.time));

/** Right-hand drawer over a 50% dark backdrop, listing the anonymous profiles merged into this contact. */
export default function MergedProfilesPanel({
  onClose,
}: {
  onClose: () => void;
}) {
  const { profile, mergedProfiles } = useProfile();
  const EVENTS = buildEvents(mergedProfiles, profile.name);
  return (
    <div className="absolute inset-0 z-20 flex justify-end">
      <div
        aria-hidden
        onClick={onClose}
        className="absolute inset-0 bg-black/50 animate-in fade-in"
      />
      <aside
        role="dialog"
        aria-label="Merged profiles"
        className="relative flex h-full w-[min(560px,92vw)] flex-col bg-white shadow-[-8px_0_24px_rgba(23,23,58,0.12)] animate-in slide-in-from-right"
      >
        <header className="flex items-start justify-between gap-3 px-8 pb-4 pt-6">
          <div>
            <h2 className="font-manrope text-lg font-bold text-[#17173A]">
              {mergedProfiles.length} profiles merged
            </h2>
            <p className="mt-1.5 font-manrope text-[13px] leading-5 text-[#6F6F8D]">
              These anonymous profiles were identified as {profile.name} (
              {profile.customerId}). Their activity now appears on this profile.
            </p>
          </div>
          <IconButton label="Close merged profiles" onClick={onClose}>
            <X className="h-4 w-4" />
          </IconButton>
        </header>
        <ol className="scroll-slim min-h-0 flex-1 overflow-y-auto px-8 pb-8 pt-4">
          {EVENTS.map((e, i) => (
            <li key={e.key} className="relative flex gap-4 pb-6 last:pb-0">
              {i < EVENTS.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-4 top-9 h-[calc(100%-36px)] w-px bg-[#DDE2EE]"
                />
              )}
              <span
                className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-full ${
                  e.merged
                    ? "bg-[#00C48C] text-white"
                    : "bg-[#EEF0F5] text-[#6F6F8D]"
                }`}
              >
                {e.merged ? (
                  <GitMerge aria-hidden className="h-4 w-4" strokeWidth={2} />
                ) : (
                  <e.Icon aria-hidden className="h-4 w-4" strokeWidth={1.8} />
                )}
              </span>
              <div className="min-w-0 flex-1 pt-0.5">
                <time className="font-manrope text-xs font-medium text-[#6F6F8D]">
                  {e.time}
                </time>
                <p className="mt-1 font-manrope text-[13px] leading-5 text-[#17173A]">
                  <span className="break-all font-bold">GUID {e.id}</span>{" "}
                  {e.text}
                </p>
                <p className="mt-0.5 font-manrope text-xs text-[#6F6F8D]">
                  {e.note}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}
