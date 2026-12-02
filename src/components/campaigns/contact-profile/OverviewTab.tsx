import { ArrowUpRight, ChevronRight, CircleUser } from "lucide-react";
import { useProfile } from "./ProfileContext";
import ZenoProfileCard from "./ZenoProfileCard";
import { ActivityList, Card, LinkButton, MergedPill } from "./shared";

export default function OverviewTab({
  onTab,
  onMerged,
}: {
  onTab: (
    tab: "Engagement" | "User properties" | "Zeno intelligence",
    toTimeline?: boolean,
  ) => void;
  onMerged: () => void;
}) {
  const d = useProfile();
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
            <span className="relative shrink-0">
              <span className="grid size-[72px] place-items-center rounded-full bg-[#2F68E5] font-manrope text-xl font-bold text-white">
                {d.profile.initials}
              </span>
              <span
                role="img"
                aria-label="Active"
                title="Active"
                className="absolute bottom-0.5 right-0.5 size-3.5 rounded-full border-2 border-white bg-[#3F8A0D]"
              />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-manrope text-lg font-bold text-[#17173A]">
                  {d.profile.name}
                </p>
                <span className="inline-flex h-6 items-center rounded-full bg-[#E3F4D9] px-2.5 font-manrope text-xs font-semibold text-[#2F6B0A]">
                  Active
                </span>
              </div>
              <div className="mt-1 flex items-center gap-3">
                <span className="font-manrope text-xs text-[#6F6F8D]">
                  {d.profile.customerId}
                </span>
                {d.mergedProfiles.length > 0 && (
                  <>
                    <span aria-hidden className="h-4 w-px bg-[#DDE2EE]" />
                    <MergedPill
                      count={d.mergedProfiles.length}
                      onClick={onMerged}
                    />
                  </>
                )}
              </div>
            </div>
          </div>
          <dl className="flex flex-col gap-3">
            {d.profile.summary.map(([label, value]) => (
              <div key={label} className="flex gap-4">
                <dt className="w-[130px] shrink-0 font-manrope text-[13px] font-medium text-[#6F6F8D]">
                  {label}:
                </dt>
                <dd className="min-w-0 font-manrope text-[13px] font-semibold text-[#17173A]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Card>

        <section className="flex flex-col">
          <h2 className="mb-3 font-manrope text-[15px] font-bold text-[#17173A]">
            Key insights
          </h2>
          <div className="grid flex-1 grid-cols-2 gap-4">
            {d.profile.insights.map((i) => (
              <div
                key={i.label}
                className="flex min-h-[132px] flex-col items-center justify-center gap-2 rounded-lg border border-[#DDE2EE] bg-white text-center shadow-[0px_5px_10px_0px_rgba(23,23,58,0.05)]"
              >
                <p className="font-manrope text-[13px] font-semibold text-[#17173A]">
                  {i.label}
                </p>
                <p className="font-manrope text-2xl font-bold text-[#17173A]">
                  {i.value}
                </p>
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

      <ZenoProfileCard
        onViewInsights={() =>
          onTab(d.zenoTab ? "Zeno intelligence" : "Engagement")
        }
      />

      <Card
        title="Latest activity"
        action={
          <LinkButton onClick={() => onTab("Engagement", true)}>
            View user timeline <ChevronRight className="h-3.5 w-3.5" />
          </LinkButton>
        }
      >
        <p className="mb-3 font-manrope text-xs text-[#6F6F8D]">
          Upcoming activities
        </p>
        <ActivityList items={d.activities} />
      </Card>
    </div>
  );
}
