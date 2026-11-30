import { forwardRef } from "react";
import { cn } from "@/lib/utils";

/** Square 32px toolbar button (search, re-sync, columns, filters, …). */
const IconButton = forwardRef<
  HTMLButtonElement,
  {
    label: string;
    /** Marks a control with something applied (e.g. filters on). */
    active?: boolean;
    children: React.ReactNode;
  } & React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ label, active, children, className, ...rest }, ref) => (
  // `rest` is spread before className so a Radix trigger's own props and ref
  // land on the button.
  <button
    ref={ref}
    type="button"
    aria-label={label}
    title={label}
    {...rest}
    className={cn(
      "relative grid h-8 w-8 shrink-0 place-items-center rounded-[8px] border bg-white text-[#6F6F8D] transition-colors hover:bg-[#F4F8FF] hover:text-[#17173A] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#6F6F8D]",
      active ? "border-[#2F68E5] text-[#2F68E5]" : "border-[#DDE2EE]",
      className
    )}
  >
    {children}
    {active && <span className="absolute -right-1 -top-1 size-2 rounded-full bg-[#2F68E5]" />}
  </button>
));
IconButton.displayName = "IconButton";

export default IconButton;
