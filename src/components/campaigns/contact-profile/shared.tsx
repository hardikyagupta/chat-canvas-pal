import type { ComponentType, ReactNode, SVGAttributes } from "react";
import {
  Mail,
  MessageSquare,
  MessageSquareText,
  Phone,
  ShoppingCart,
  Smartphone,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

/** A supplied SVG used as a mask, so it takes the text colour like the line icons. */
const maskIcon = (file: string) =>
  function MaskIcon({ className }: IconProps) {
    const mask = `url(/campaign-assets/channels/${file}.svg) center / contain no-repeat`;
    return (
      <span
        aria-hidden
        className={cn("inline-block bg-current", className)}
        style={{ mask, WebkitMask: mask }}
      />
    );
  };

type IconProps = Pick<
  SVGAttributes<SVGElement>,
  "className" | "strokeWidth" | "aria-hidden"
>;

export const CHANNEL_ICONS: Record<string, ComponentType<IconProps>> = {
  "App push": Smartphone,
  Email: Mail,
  "In-app": maskIcon("inapp-message"),
  SMS: MessageSquare,
  "Web push": maskIcon("web-push"),
  WhatsApp: Phone,
  RCS: MessageSquareText,
};

/** White section card with an optional icon + title header. */
export function Card({
  icon,
  title,
  action,
  children,
  className,
  bodyClassName,
}: {
  icon?: ReactNode;
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section
      className={cn(
        "min-w-0 rounded-lg border border-[#DDE2EE] bg-white shadow-[0px_5px_10px_0px_rgba(23,23,58,0.05)]",
        className,
      )}
    >
      <header className="flex min-h-[56px] flex-wrap items-center gap-3 border-b border-[#DDE2EE] px-6 py-3">
        {icon && <span className="text-[#6F6F8D]">{icon}</span>}
        <h2 className="font-manrope text-[15px] font-bold text-[#6F6F8D]">
          {title}
        </h2>
        {action}
      </header>
      <div className={cn("px-6 py-4", bodyClassName)}>{children}</div>
    </section>
  );
}

/** Label / value rows. */
export function Fields({
  rows,
}: {
  rows: readonly (readonly [string, string])[];
}) {
  return (
    <dl className="flex flex-col gap-4">
      {rows.map(([label, value]) => (
        <div key={label} className="flex gap-4">
          <dt className="w-[130px] shrink-0 font-manrope text-[13px] font-medium text-[#6F6F8D]">
            {label}:
          </dt>
          <dd
            title={value}
            className="min-w-0 truncate font-manrope text-[13px] font-semibold text-[#17173A]"
          >
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ActivityList({
  items,
}: {
  items: { title: string; detail: string; time: string; anon?: string }[];
}) {
  return (
    <ol>
      {items.map((a, i) => (
        <li key={i} className="relative flex gap-3 pb-4 last:pb-0">
          {i < items.length - 1 && (
            <span
              aria-hidden
              className="absolute left-5 top-10 h-[calc(100%-40px)] w-px bg-[#DDE2EE]"
            />
          )}
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#2F68E5] bg-[#EDF1FF] text-[#2F68E5]">
            <ShoppingCart className="h-4 w-4" strokeWidth={2} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-center gap-2 font-manrope text-sm font-semibold text-[#17173A]">
              {a.title}
              {a.anon && <AnonTag id={a.anon} />}
            </p>
            <p className="mt-1 max-w-[720px] font-manrope text-xs leading-[18px] text-[#6F6F8D]">
              {a.detail}
            </p>
          </div>
          <time className="shrink-0 font-manrope text-xs font-medium text-[#6F6F8D]">
            {a.time}
          </time>
        </li>
      ))}
    </ol>
  );
}

export function LinkButton({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-1 font-manrope text-xs font-semibold text-[#2F68E5] hover:underline"
    >
      {children}
    </button>
  );
}

/** Marks an event that happened on an anonymous profile before it was merged into this contact. */
export function AnonTag({ id }: { id: string }) {
  return (
    <span
      title={`Happened on anonymous profile (GUID ${id}), merged into this contact`}
      className="inline-flex h-5 items-center gap-1 whitespace-nowrap rounded-full bg-[#EEF0F5] px-2 font-manrope text-[11px] font-semibold text-[#6F6F8D]"
    >
      <Users aria-hidden className="h-3 w-3" strokeWidth={2} />
      GUID {id.slice(0, 8)}…{id.slice(-4)}
    </span>
  );
}

/** "3 profiles merged" pill; opens the merged-profiles side panel. */
export function MergedPill({
  count,
  onClick,
}: {
  count: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[#EEF0F5] px-3 font-manrope text-xs font-semibold text-[#17173A] transition-colors hover:bg-[#E3E6EE]"
    >
      <Users
        aria-hidden
        className="h-3.5 w-3.5 text-[#6F6F8D]"
        strokeWidth={2}
      />
      {count} profiles merged
    </button>
  );
}
