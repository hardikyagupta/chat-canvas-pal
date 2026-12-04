import { useState, type ReactNode } from "react";
import {
  CalendarClock,
  Lightbulb,
  Mail,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  UserRound,
  Wand2,
  BarChart3,
  Heart,
  ListChecks,
  Route,
  Info,
  Waves,
  Megaphone,
} from "lucide-react";
import { ActivityHeatmap } from "./EngagementInsights";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Card } from "./shared";
import { toast } from "sonner";
import { useProfile } from "./ProfileContext";
import type { BasisScore, ZenoInsights } from "./profile.data";

const VARIATIONS = ["Variation 1", "Variation 2", "Variation 3", "Variation 4"];

type Tone = "red" | "amber" | "green" | "blue" | "grey" | "white";
const TONES: Record<Tone, string> = {
  red: "border-[#F5B5B5] bg-[#FDECEC] text-[#C23030]",
  amber: "border-[#F5DC9C] bg-[#FFF8E1] text-[#8A6200]",
  green: "border-[#80E0C2] bg-[#ECFDF3] text-[#00815C]",
  blue: "border-[#B9CBF7] bg-[#EDF1FF] text-[#2F68E5]",
  grey: "border-[#DDE2EE] bg-[#F6F6F6] text-[#17173A]",
  white: "border-[#DDE2EE] bg-white text-[#17173A]",
};
const BAR: Record<Tone, string> = {
  red: "#F05C5C",
  amber: "#FFCF5C",
  green: "#00C48C",
  blue: "#2F68E5",
  grey: "#6F6F8D",
  white: "#FFFFFF",
};

const icon = "h-4 w-4";
const sub = "font-manrope text-sm font-bold text-[#17173A]";
const muted = "font-manrope text-xs text-[#6F6F8D]";

function Pill({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-manrope text-xs font-semibold ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}

/** Info icon beside a heading; hovering or focusing it shows the subtitle. */
function InfoTip({ text }: { text: string }) {
  return (
    <Tooltip delayDuration={100}>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={text}
          className="-ml-1 grid size-5 place-items-center rounded-full text-[#6F6F8D] hover:text-[#17173A]"
        >
          <Info className="h-4 w-4" strokeWidth={1.8} />
        </button>
      </TooltipTrigger>
      <TooltipContent
        side="top"
        sideOffset={4}
        className="z-[60] max-w-[280px] overflow-visible rounded-[4px] border-0 bg-[#191919] p-[10px] font-manrope text-xs font-normal leading-4 text-white shadow-[0px_5px_15px_rgba(23,23,58,0.15)]"
      >
        {text}
        <TooltipPrimitive.Arrow
          className="fill-[#191919]"
          width={16}
          height={8}
        />
      </TooltipContent>
    </Tooltip>
  );
}

/** Section card whose heading carries the question it answers as a tooltip. */
function Section({
  icon: Icon,
  title,
  question,
  children,
  className,
  action,
}: {
  icon: ReactNode;
  title: string;
  question: string;
  children: ReactNode;
  className?: string;
  /** Extra control at the right end of the header. */
  action?: ReactNode;
}) {
  return (
    <Card
      icon={Icon}
      title={title}
      className={className}
      action={
        <>
          <InfoTip text={question} />
          {action && <span className="ml-auto">{action}</span>}
        </>
      }
      bodyClassName="flex flex-col gap-4"
    >
      {children}
    </Card>
  );
}

const grid4 = "grid gap-4 sm:grid-cols-2 xl:grid-cols-4";
const tile =
  "flex flex-col gap-2 rounded-lg border border-[#DDE2EE] bg-white px-4 py-4";

/** Label, value and an optional note. */
function Tile({
  label,
  value,
  note,
  tone,
}: {
  label: string;
  value: ReactNode;
  note?: string;
  tone?: Tone;
}) {
  return (
    <div className={tile}>
      <span className={muted}>{label}</span>
      <span
        className="font-manrope text-lg font-bold text-[#17173A]"
        style={
          tone ? { color: tone === "amber" ? "#D99A00" : BAR[tone] } : undefined
        }
      >
        {value}
      </span>
      {note && <span className={muted}>{note}</span>}
    </div>
  );
}

function Meter({ value, tone }: { value: number; tone: Tone }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-[#E7EDFF]">
      <div
        className="h-full rounded-full"
        style={{ width: `${value}%`, background: BAR[tone] }}
      />
    </div>
  );
}

/** Probability with a bar and an optional verdict badge. */
function Probability({
  label,
  value,
  tone,
  badge,
}: {
  label: string;
  value: number;
  tone: Tone;
  badge?: string;
}) {
  return (
    <div className={tile}>
      <span className={muted}>{label}</span>
      <span className="font-manrope text-2xl font-bold text-[#17173A]">
        {value}%
      </span>
      <Meter value={value} tone={tone} />
      {badge && (
        <span className="mt-1 self-start">
          <Pill tone={tone}>{badge}</Pill>
        </span>
      )}
    </div>
  );
}

/** The whole card is the suggestion: gradient border and tint, sparkle heading, then the action beneath. */
function AiActionSection({
  heading,
  question,
  title,
  description,
  meta,
}: {
  heading: string;
  question: string;
  title: string;
  description: string;
  meta?: ReactNode;
}) {
  return (
    <section
      className="relative min-w-0 rounded-lg p-px shadow-[0px_5px_10px_0px_rgba(23,23,58,0.05)]"
      style={{
        background:
          "linear-gradient(120deg, #F3B7C8 0%, #C9C2F0 50%, #9DB4EE 100%)",
      }}
    >
      <span aria-hidden="true" className="ai-card-snake" />
      <div
        className="h-full rounded-[7px] px-6 py-4"
        style={{
          background:
            "linear-gradient(120deg, #FFF6F8 0%, #F6F4FF 55%, #F0F5FF 100%)",
        }}
      >
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#6F6F8D]" strokeWidth={1.8} />
          <h2 className="font-manrope text-[15px] font-bold text-[#6F6F8D]">
            {heading}
          </h2>
          <InfoTip text={question} />
        </div>
        <p className="mt-3 font-manrope text-base font-bold text-[#17173A]">
          {title}
        </p>
        <p className="mt-1.5 font-manrope text-[13px] leading-5 text-[#17173A]">
          {description}
        </p>
        {meta && (
          <div className="mt-3 flex flex-wrap items-center gap-2">{meta}</div>
        )}
      </div>
    </section>
  );
}

/** Soft gradient-bordered suggestion card: sparkle title, white body, optional meta row. */
function AiActionCard({
  title,
  description,
  meta,
}: {
  title: string;
  description: string;
  meta?: ReactNode;
}) {
  return (
    <div
      className="rounded-xl p-px"
      style={{
        background:
          "linear-gradient(120deg, #F3B7C8 0%, #C9C2F0 50%, #9DB4EE 100%)",
      }}
    >
      <div
        className="rounded-[11px] px-5 py-4"
        style={{
          background:
            "linear-gradient(120deg, #FFF6F8 0%, #F6F4FF 55%, #F0F5FF 100%)",
        }}
      >
        <p className="flex items-center gap-2 font-manrope text-sm font-bold text-[#17173A]">
          <Sparkles className="h-4 w-4 text-[#6F6F8D]" strokeWidth={1.8} />
          {title}
        </p>
        <div className="mt-3 rounded-lg border border-[#C9D6F5] bg-white px-4 py-3">
          <p className="font-manrope text-[13px] leading-5 text-[#17173A]">
            {description}
          </p>
          {meta && (
            <div className="mt-3 flex flex-wrap items-center gap-2">{meta}</div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Probability as coloured text only: ≥70 high, 40–69 medium, below 40 low. */
function BehaviourTile({
  label,
  value,
  negative,
}: {
  label: string;
  value: number;
  /** True when a high value is bad news (e.g. likely to disengage). */
  negative?: boolean;
}) {
  const band = value >= 70 ? "high" : value >= 40 ? "medium" : "low";
  const good = negative ? band === "low" : band === "high";
  const tone: Tone = band === "medium" ? "amber" : good ? "green" : "red";
  return (
    <div className={tile}>
      <span className={muted}>{label}</span>
      <span
        className="font-manrope text-2xl font-bold"
        style={{ color: tone === "amber" ? "#D99A00" : BAR[tone] }}
      >
        {value}%
      </span>
    </div>
  );
}

function Variation1({ z }: { z: ZenoInsights }) {
  const [convert, disengage, offer, renew] = z.behaviours;
  return (
    <div className="flex flex-col gap-6">
      <Section
        icon={<UserRound className={icon} />}
        title="Customer profile intelligence"
        question="Who they are: a summarized interpretation of the customer's behaviour and lifecycle."
      >
        <div className={grid4}>
          {z.profileTiles.map((t) => (
            <Tile
              key={t.label}
              label={t.label}
              value={t.value}
              tone={t.tone}
              note={t.note}
            />
          ))}
        </div>
      </Section>

      <Section
        icon={<Target className={icon} />}
        title="Predicted behaviours"
        question="What they might do: important future actions with probability and prediction windows."
      >
        <div className={grid4}>
          <BehaviourTile label="Likely to convert" value={convert} />
          <BehaviourTile
            label="Likely to disengage"
            value={disengage}
            negative
          />
          <BehaviourTile label="Likely to respond to an offer" value={offer} />
          <BehaviourTile label="Likely to renew" value={renew} />
        </div>
      </Section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section
          icon={<Lightbulb className={icon} />}
          title="Behavioural intelligence"
          question="What influences them."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Tile label="Preferred time" value={z.behavioural.time} />
            <Tile label="Preferred channel" value={z.behavioural.channel} />
            <Tile label="Price sensitivity" value={z.behavioural.price} />
            <Tile label="Interaction pattern" value={z.behavioural.pattern} />
          </div>
        </Section>

        <AiActionSection
          heading="Recommended next action"
          question="What to do."
          title={z.action.title}
          description={z.action.description}
          meta={
            <>
              <span className={muted}>Reason:</span>
              {z.action.reasons.map((r) => (
                <Pill key={r} tone="white">
                  {r}
                </Pill>
              ))}
            </>
          }
        />
      </div>
    </div>
  );
}

const PREDICTION_LABELS = [
  "Churn probability",
  "Conversion probability",
  "Renewal probability",
  "Offer response probability",
];

/** "Zeno's read on this customer": a plain-language summary and the facts behind it. */
function ZenoRead({ z }: { z: ZenoInsights }) {
  return (
    <section className="rounded-xl border border-[#DDE2EE] bg-white p-5 font-manrope">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#2F68E5]" strokeWidth={1.8} />
          <h3 className="text-sm font-bold text-[#17173A]">
            Zeno's read on this customer
          </h3>
        </div>
        <span className="text-xs text-[#6F6F8D]">
          Written from {z.read.grounded.length} sources · 2 h ago
        </span>
      </div>
      <p className="mt-4 text-lg font-medium leading-relaxed text-[#17173A]">
        {z.read.summary}
      </p>
      <p className="mt-5 text-xs text-[#6F6F8D]">Grounded in</p>
      <div className="mt-2 grid gap-3 md:grid-cols-3">
        {z.read.grounded.map((g) => (
          <div
            key={g.text}
            className="rounded-lg border border-[#DDE2EE] px-3 py-2.5"
          >
            <p className="text-[13px] text-[#17173A]">{g.text}</p>
            <p className="mt-0.5 text-xs text-[#6F6F8D]">Source: {g.source}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Variation2({ z }: { z: ZenoInsights }) {
  return (
    <div className="flex flex-col gap-6">
      <ZenoRead z={z} />
      <Section
        icon={<BarChart3 className={icon} />}
        title="Predictions"
        question="What is this customer likely to do?"
      >
        <div className={grid4}>
          {z.predictions.map((p, i) => (
            <Probability
              key={PREDICTION_LABELS[i]}
              label={PREDICTION_LABELS[i]}
              value={p.value}
              tone={p.tone}
              badge={p.badge}
            />
          ))}
        </div>
      </Section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section
          icon={<Waves className={icon} />}
          title="Factors influencing predictions"
          question="Why is the model predicting this?"
        >
          <ul className="flex flex-col gap-4">
            {z.factors.map((f) => (
              <li key={f.label}>
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <span className="font-manrope text-[13px] font-semibold text-[#17173A]">
                    {f.label}
                  </span>
                  <span
                    className="font-manrope text-[13px] font-bold"
                    style={{ color: f.value > 0 ? "#F05C5C" : "#00A878" }}
                  >
                    {f.value > 0 ? "+" : "−"}
                    {Math.abs(f.value).toFixed(2)}
                  </span>
                </div>
                <Meter
                  value={Math.abs(f.value) * 100 * 2.5}
                  tone={f.value > 0 ? "red" : "green"}
                />
              </li>
            ))}
          </ul>
        </Section>

        <Section
          icon={<ListChecks className={icon} />}
          title="Suggested actions"
          question="What should you do next?"
        >
          <AiActionCard
            title={z.suggested.title}
            description={z.suggested.description}
          />
        </Section>
      </div>
    </div>
  );
}

function Variation3({ z }: { z: ZenoInsights }) {
  const warn = z.change.tone === "amber";
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Section
          icon={<CalendarClock className={icon} />}
          title="Activity patterns"
          question="When is the customer most active?"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Pill tone="green">High activity</Pill>
            <span className="font-manrope text-base font-bold text-[#2F68E5]">
              {z.peak}
            </span>
          </div>
          <p className={muted}>Based on historical interaction patterns</p>
          <div>
            <ActivityHeatmap showPeak={false} />
          </div>
        </Section>

        <div className="flex flex-col gap-6">
          <Section
            icon={<Heart className={icon} />}
            title="Preferences and affinities"
            question="What does the customer prefer?"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Tile label="Preferred channel" value={z.prefs.channel} />
              <Tile label="Preferred time" value={z.prefs.time} />
              <Tile label="Content affinity" value={z.prefs.content} />
              <Tile label="Interaction style" value={z.prefs.style} />
            </div>
          </Section>

          <Section
            icon={<Sparkles className={icon} />}
            title="Customer interests and traits"
            question="What patterns can Zeno identify?"
          >
            <div className="flex flex-wrap gap-2">
              {z.interests.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[#DDE2EE] bg-[#F6F6F6] px-4 py-1.5 font-manrope text-[13px] font-semibold text-[#17173A]"
                >
                  {t}
                </span>
              ))}
            </div>
          </Section>
        </div>
      </div>

      <Section
        icon={<TrendingDown className={icon} />}
        title="Behaviour changes"
        question="How has the customer's behaviour changed?"
      >
        <div
          className={`flex items-start gap-3 rounded-lg border px-5 py-4 ${
            warn
              ? "border-[#F5DC9C] bg-[#FFF8E1]"
              : "border-[#80E0C2] bg-[#ECFDF3]"
          }`}
        >
          <span
            className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-white ${
              warn ? "text-[#8A6200]" : "text-[#00815C]"
            }`}
          >
            {warn ? (
              <TrendingDown className={icon} />
            ) : (
              <TrendingUp className={icon} />
            )}
          </span>
          <div>
            <p className="font-manrope text-sm font-bold text-[#17173A]">
              {z.change.title}
            </p>
            <p className="mt-1 font-manrope text-[13px] text-[#17173A]">
              {z.change.detail}
            </p>
            <p
              className={`mt-2 font-manrope text-xs font-semibold ${
                warn ? "text-[#8A6200]" : "text-[#00815C]"
              }`}
            >
              {z.change.signal}
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}

function Variation4({ z }: { z: ZenoInsights }) {
  return (
    <div className="flex flex-col gap-6">
      <Section
        icon={<Route className={icon} />}
        title="Next best action"
        question="What should you do right now?"
      >
        <AiActionCard
          title={z.next.title}
          description={z.next.description}
          meta={
            <>
              <Pill tone="blue">Recommended</Pill>
              <Pill tone="green">Decision confidence: High</Pill>
            </>
          }
        />
      </Section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section
          icon={<Mail className={icon} />}
          title="Recommended channel"
          question="Where should you reach them?"
        >
          <div className="flex items-center gap-3 rounded-lg border border-[#DDE2EE] bg-white px-4 py-4">
            <span className="grid size-10 place-items-center rounded-lg border border-[#DDE2EE] bg-[#F4F6FB] text-[#6F6F8D]">
              <Mail className={icon} />
            </span>
            <div className="flex-1">
              <p className={sub}>{z.channel.name}</p>
              <p className={`mt-0.5 ${muted}`}>{z.channel.note}</p>
            </div>
            <Pill tone="green">Preferred</Pill>
          </div>
        </Section>

        <Section
          icon={<Megaphone className={icon} />}
          title="Recommended communication strategy"
          question="What should the message be like?"
        >
          <div className={tile}>
            <p className={sub}>{z.strategy.title}</p>
            <p className="font-manrope text-[13px] leading-5 text-[#6F6F8D]">
              {z.strategy.text}
            </p>
          </div>
        </Section>
      </div>

      <Section
        icon={<Wand2 className={icon} />}
        title="Decision drivers"
        question="Why is Zeno recommending this?"
      >
        <ul className="flex flex-col gap-3">
          {z.drivers.map((d) => (
            <li
              key={d}
              className="flex items-center gap-3 font-manrope text-[13px] font-medium text-[#17173A]"
            >
              <span className="size-1.5 shrink-0 rounded-full bg-[#2F68E5]" />
              {d}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

/** One prediction, its confidence and a plain sentence on why; campaign names link out. */
function BasisCard({ c }: { c: BasisScore }) {
  return (
    <div className="flex min-w-0 flex-col rounded-xl border border-[#DDE2EE] bg-white p-5 font-manrope">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-wide text-[#6F6F8D]">
          {c.label}
        </p>
        <span className="shrink-0 rounded-full border border-[#B9CBF7] bg-[#EDF1FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#2F68E5]">
          {c.confidence} confidence
        </span>
      </div>
      <p className="mt-2 text-[13px] text-[#17173A]">{c.subtitle}</p>
      <p
        className="mt-1 text-3xl font-bold"
        style={{ color: c.alert ? "#B4472A" : "#2F68E5" }}
      >
        {c.value}
      </p>
      <p className="mt-3 border-t border-[#DDE2EE] pt-3 text-[13px] leading-5 text-[#17173A]">
        {c.why.map((part, i) =>
          typeof part === "string" ? (
            part
          ) : (
            <button
              key={i}
              type="button"
              onClick={() =>
                toast(`The ${part.campaign} campaign will open here.`)
              }
              className="font-semibold text-[#2F68E5] underline-offset-2 hover:underline"
            >
              {part.campaign}
            </button>
          ),
        )}
      </p>
    </div>
  );
}

function BarRow({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <li className="grid grid-cols-[140px_1fr_44px] items-center gap-4 font-manrope text-[13px] text-[#17173A]">
      <span className="truncate">{label}</span>
      <span className="h-2 rounded-full bg-[#EEF1F7]">
        <span
          className="block h-full rounded-full"
          style={{ width: `${value}%`, background: color }}
        />
      </span>
      <span className="text-right">{value}%</span>
    </li>
  );
}

/** Read, recommended action, the evidence behind the scores, then affinities and timing. */
function VariationBasis({ z }: { z: ZenoInsights }) {
  const [showPattern, setShowPattern] = useState(false);
  const b = z.basis!;
  return (
    <div className="flex flex-col gap-6">
      <ZenoRead z={z} />

      <AiActionSection
        heading="Recommended next action"
        question="What to do."
        title={z.action.title}
        description={z.action.description}
        meta={
          <>
            <span className={muted}>Reason:</span>
            {z.action.reasons.map((r) => (
              <Pill key={r} tone="white">
                {r}
              </Pill>
            ))}
          </>
        }
      />

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h2 className="font-manrope text-base font-bold text-[#17173A]">
              What Zeno is basing this on
            </h2>
            <InfoTip text="The predictions behind the recommendation and why Zeno made each one." />
          </div>
        </div>
        <div className={grid4}>
          {b.scores.map((c) => (
            <BasisCard key={c.label} c={c} />
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section
          icon={<Heart className={icon} />}
          title="Affinities"
          question="What this customer buys and browses most."
          action={
            <span className={muted}>
              Top {b.affinities.length} · confidence medium
            </span>
          }
        >
          <ul className="flex flex-col gap-3">
            {b.affinities.map((a) => (
              <BarRow
                key={a.label}
                label={a.label}
                value={a.value}
                color="#3F6FE0"
              />
            ))}
          </ul>
        </Section>

        <Section
          icon={<CalendarClock className={icon} />}
          title="Channel and timing"
          question="Where and when this customer responds best."
          action={
            <button
              type="button"
              onClick={() => setShowPattern((v) => !v)}
              className="font-manrope text-xs font-bold text-[#2F68E5] hover:underline"
            >
              {showPattern ? "Hide activity pattern" : "View activity pattern"}
            </button>
          }
        >
          <ul className="flex flex-col gap-3">
            {b.channels.map((c) => (
              <BarRow
                key={c.label}
                label={c.label}
                value={c.value}
                color="#3FA06B"
              />
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-2">
            <span className={muted}>Best times</span>
            {b.bestTimes.map((t) => (
              <span
                key={t}
                className="rounded-full bg-[#F0F0F4] px-3 py-1 font-manrope text-xs font-medium text-[#17173A]"
              >
                {t}
              </span>
            ))}
          </div>
          {showPattern && (
            <div className="border-t border-[#DDE2EE] pt-4">
              <ActivityHeatmap showPeak={false} />
            </div>
          )}
        </Section>
      </div>
    </div>
  );
}

const BODY = [Variation1, Variation2, Variation3, Variation4];
/** Contacts with a basis view get just two layouts. */
const BASIS_BODY = [Variation1, VariationBasis];

/** Zeno intelligence tab: four layouts of the same insights, to compare side by side. */
export default function ZenoVariations() {
  const [active, setActive] = useState(0);
  const z = useProfile().zeno;
  if (!z) return null;
  const bodies = z.basis ? BASIS_BODY : BODY;
  const Body = bodies[active] ?? bodies[0];
  return (
    <div className="flex flex-col gap-6">
      <div
        role="tablist"
        aria-label="Zeno intelligence variation"
        className="flex gap-6 border-b border-[#DDE2EE]"
      >
        {VARIATIONS.slice(0, bodies.length).map((v, i) => (
          <button
            key={v}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`relative pb-2.5 font-manrope text-sm ${
              i === active
                ? "font-bold text-[#2F68E5]"
                : "font-medium text-[#6F6F8D] hover:text-[#17173A]"
            }`}
          >
            {v}
            {i === active && (
              <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[#2F68E5]" />
            )}
          </button>
        ))}
      </div>
      <Body z={z} />
    </div>
  );
}
