import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { CircleUser, PlayCircle, X } from "lucide-react";
import { toast } from "sonner";
import EngagementTab from "./EngagementTab";
import OverviewTab from "./OverviewTab";
import PropertiesTab from "./PropertiesTab";

const TABS = ["Overview", "Engagement", "User properties"] as const;
type Tab = (typeof TABS)[number];

/** Full-screen "Profile details" overlay opened from the All contacts list. */
export default function ProfileOverlay({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<Tab>("Overview");
  const [toTimeline, setToTimeline] = useState(false);
  const body = useRef<HTMLDivElement>(null);

  // Each tab opens at its top, unless "View user timeline" asked for the timeline.
  useEffect(() => {
    if (toTimeline) {
      document.getElementById("profile-timeline")?.scrollIntoView({ block: "start" });
      setToTimeline(false);
    } else {
      body.current?.scrollTo({ top: 0 });
    }
  }, [tab]); // eslint-disable-line react-hooks/exhaustive-deps

  const goTo = (next: Tab, timeline = false) => {
    setToTimeline(timeline);
    setTab(next);
  };

  return (
    <Dialog.Root open onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => e.preventDefault()}
          className="fixed inset-0 z-50 flex flex-col bg-[#F4F8FF] outline-none data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom-8 data-[state=open]:fade-in"
        >
          <header className="shrink-0 bg-white px-8 pt-3 shadow-[0px_4px_4px_0px_rgba(221,226,238,0.62)]">
            <div className="flex items-center justify-between gap-4 border-b border-[#DDE2EE] pb-3">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-[5px] bg-[#F0F0F4] text-[#6F6F8D]">
                  <CircleUser className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <Dialog.Title className="font-manrope text-lg font-bold text-[#17173A]">Profile details</Dialog.Title>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => toast("The customer profiles walkthrough will play here.")}
                  className="flex items-center gap-2 font-manrope text-xs font-bold text-[#2F68E5] hover:underline"
                >
                  <PlayCircle className="h-5 w-5" strokeWidth={1.8} />
                  Make most out of customer profiles
                </button>
                <Dialog.Close
                  aria-label="Close"
                  className="grid size-8 place-items-center rounded-[8px] border border-[#DDE2EE] text-[#6F6F8D] hover:bg-[#F4F8FF] hover:text-[#17173A]"
                >
                  <X className="h-4 w-4" />
                </Dialog.Close>
              </div>
            </div>
            <nav className="flex gap-8 pt-3">
              {TABS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => goTo(t)}
                  className={`relative min-w-[110px] pb-2.5 text-center font-manrope text-sm ${
                    t === tab ? "font-bold text-[#2F68E5]" : "font-medium text-[#6F6F8D] hover:text-[#17173A]"
                  }`}
                >
                  {t}
                  {t === tab && <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[#2F68E5]" />}
                </button>
              ))}
            </nav>
          </header>

          <div ref={body} className="scroll-slim min-h-0 flex-1 overflow-y-auto px-8 py-6">
            {tab === "Overview" && <OverviewTab onTab={goTo} />}
            {tab === "Engagement" && <EngagementTab />}
            {tab === "User properties" && <PropertiesTab />}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
