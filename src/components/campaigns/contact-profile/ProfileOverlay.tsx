import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { CircleUser, PlayCircle, X } from "lucide-react";
import { toast } from "sonner";
import ChatInterface, { type SeededTopic } from "@/components/ChatInterface";
import CoMarketerButton from "@/components/campaigns/CoMarketerButton";
import EngagementInsights from "./EngagementInsights";
import EngagementTab from "./EngagementTab";
import MergedProfilesPanel from "./MergedProfilesPanel";
import OverviewTab from "./OverviewTab";
import PropertiesTab from "./PropertiesTab";
import ZenoProfileCard from "./ZenoProfileCard";
import { ProfileProvider } from "./ProfileContext";
import type { ProfileData } from "./profile.data";

type Tab = "Overview" | "Zeno intelligence" | "Engagement" | "User properties";

/** Opening turn of the Zeno chat, summarised from what the profile shows. */
const askCustomer = ({ profile: p }: ProfileData): SeededTopic => ({
  prompt: `Tell me about ${p.name}`,
  reply: `${p.name} is a high-engagement ${p.persona[0].toLowerCase().replace(/s$/, "")} with an affinity for ${p.affinities.join(" and ").toLowerCase()}. Total spend is ${p.insights[2].value} at an average order value of ${p.insights[3].value}, with a predicted CLTV of ${p.insights[0].value}. ${p.propensities[3].label.replace("Likely", "Likelihood")} is ${p.propensities[3].level.toLowerCase()}, while ${p.propensities[1].label.replace("Likely", "likelihood")} is ${p.propensities[1].level.toLowerCase()}.`,
});

/** Full-screen "Profile details" overlay opened from the All contacts list. */
export default function ProfileOverlay({
  data,
  onClose,
}: {
  data: ProfileData;
  onClose: () => void;
}) {
  // Only some contacts have a Zeno intelligence tab, right after Overview.
  const tabs: Tab[] = data.zenoTab
    ? ["Overview", "Zeno intelligence", "Engagement", "User properties"]
    : ["Overview", "Engagement", "User properties"];
  const [tab, setTab] = useState<Tab>("Overview");
  const [toTimeline, setToTimeline] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [mergedOpen, setMergedOpen] = useState(false);
  const [enabledAgents, setEnabledAgents] = useState<Set<string>>(new Set());

  // Each tab opens at its top, unless "View user timeline" asked for the timeline.
  useEffect(() => {
    if (toTimeline) {
      document
        .getElementById("profile-timeline")
        ?.scrollIntoView({ block: "start" });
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
          onEscapeKeyDown={(e) => {
            if (mergedOpen) {
              e.preventDefault();
              setMergedOpen(false);
            }
          }}
          onOpenAutoFocus={(e) => e.preventDefault()}
          className="fixed inset-0 z-50 flex flex-col bg-[#F4F8FF] outline-none data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom-8 data-[state=open]:fade-in"
        >
          <ProfileProvider value={data}>
            <header className="shrink-0 bg-white px-8 pt-3 shadow-[0px_4px_4px_0px_rgba(221,226,238,0.62)]">
              <div className="flex items-center justify-between gap-4 border-b border-[#DDE2EE] pb-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-[5px] bg-[#F0F0F4] text-[#6F6F8D]">
                    <CircleUser className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <Dialog.Title className="font-manrope text-lg font-bold text-[#17173A]">
                    Profile details
                  </Dialog.Title>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      toast("The customer profiles walkthrough will play here.")
                    }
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
              <div className="flex items-end justify-between gap-4">
                <nav className="flex gap-8 pt-3">
                  {tabs.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => goTo(t)}
                      className={`relative min-w-[110px] pb-2.5 text-center font-manrope text-sm ${
                        t === tab
                          ? "font-bold text-[#2F68E5]"
                          : "font-medium text-[#6F6F8D] hover:text-[#17173A]"
                      }`}
                    >
                      {t}
                      {t === tab && (
                        <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[#2F68E5]" />
                      )}
                    </button>
                  ))}
                </nav>
                <CoMarketerButton
                  label="Ask Zeno about this customer"
                  onClick={() => {
                    setChatOpen(true);
                  }}
                  className="mb-1.5 shrink-0"
                />
              </div>
            </header>

            <div className="flex min-h-0 flex-1">
              <div
                ref={body}
                className="scroll-slim min-h-0 min-w-0 flex-1 overflow-y-auto px-8 py-6"
              >
                {tab === "Overview" && (
                  <OverviewTab
                    onTab={goTo}
                    onMerged={() => {
                      setMergedOpen(true);
                    }}
                  />
                )}
                {tab === "Zeno intelligence" && (
                  <div className="flex flex-col gap-6">
                    <EngagementInsights />
                    <ZenoProfileCard />
                  </div>
                )}
                {tab === "Engagement" && <EngagementTab />}
                {tab === "User properties" && <PropertiesTab />}
              </div>
              {chatOpen && (
                <aside className="flex h-full w-[474px] max-w-full shrink-0 justify-end overflow-hidden py-2 pr-2">
                  <ChatInterface
                    initialExpanded={false}
                    docked
                    conversationVariant="campaigns"
                    initialTopic={askCustomer(data)}
                    enabledAgents={enabledAgents}
                    setEnabledAgents={setEnabledAgents}
                    onCloseInterface={() => setChatOpen(false)}
                  />
                </aside>
              )}
            </div>
            {mergedOpen && (
              <MergedProfilesPanel onClose={() => setMergedOpen(false)} />
            )}
          </ProfileProvider>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
