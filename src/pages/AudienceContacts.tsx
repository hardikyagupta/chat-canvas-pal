import { useMemo, useState } from "react";
import { Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { Download, Info, ListFilter, RefreshCw, Search, Settings, X } from "lucide-react";
import { toast } from "sonner";
import L1Nav from "@/components/campaigns/L1Nav";
import TopNav from "@/components/campaigns/TopNav";
import IconButton from "@/components/campaigns/IconButton";
import Pagination from "@/components/campaigns/Pagination";
import ProfileOverlay from "@/components/campaigns/contact-profile/ProfileOverlay";
import { PROFILES } from "@/components/campaigns/contact-profile/profile.data";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
  ANONYMOUS_TOTAL,
  CONTACT_COLUMNS,
  IDENTIFIED_TOTAL,
  anonymousContacts,
  identifiedContacts,
  type ContactColumnKey,
} from "@/components/campaigns/contacts.data";
import { cn } from "@/lib/utils";

const nf = new Intl.NumberFormat("en-US");
const LIST_PATH = "/audience/all-contacts";

const TABS = [
  { key: "identified", label: "Identified", total: IDENTIFIED_TOTAL, primaryKey: "EMAIL", rows: identifiedContacts },
  { key: "anonymous", label: "Anonymous", total: ANONYMOUS_TOTAL, primaryKey: "ANONYMOUS ID", rows: anonymousContacts },
] as const;
type TabKey = (typeof TABS)[number]["key"];

const PRIMARY_WIDTH = 320;
const COLUMN_WIDTH = 170;

/**
 * Audience → All contacts, reached from the All contacts row of the Audience L2
 * flyout. Same shell as the other listing pages: title with the contact total
 * and the page actions, Identified / Anonymous tabs with the table toolbar,
 * then a table whose primary-key column stays pinned while attributes scroll.
 */
export default function AudienceContacts() {
  const [tab, setTab] = useState<TabKey>("identified");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [hidden, setHidden] = useState<Set<ContactColumnKey>>(new Set());
  // Attributes a contact must have a value for to stay listed.
  const [required, setRequired] = useState<Set<ContactColumnKey>>(new Set());
  const [refreshing, setRefreshing] = useState(false);
  // The open profile lives in the URL, so it can be linked to and Back closes it.
  const { contactNumber } = useParams();
  const navigate = useNavigate();
  const fromList = Boolean(useLocation().state?.fromList);
  const openProfile = (number: string) => navigate(`${LIST_PATH}/contact_preview/${number}`, { state: { fromList: true } });
  const profileFor = (rowId: string) => PROFILES.find((p) => p.profile.rowId === rowId);
  const openData = PROFILES.find((p) => p.profile.number === contactNumber);
  const closeProfile = () => (fromList ? navigate(-1) : navigate(LIST_PATH, { replace: true }));

  const current = TABS.find((t) => t.key === tab)!;
  const columns = CONTACT_COLUMNS.filter((c) => !hidden.has(c.key));
  const grid = `${PRIMARY_WIDTH}px repeat(${columns.length}, minmax(${COLUMN_WIDTH}px, 1fr))`;

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return current.rows.filter(
      (r) =>
        Array.from(required).every((k) => r[k]) &&
        (!q || r.id.toLowerCase().includes(q) || CONTACT_COLUMNS.some((c) => r[c.key]?.toLowerCase().includes(q)))
    );
  }, [current, query, required]);

  const toggle = (set: React.Dispatch<React.SetStateAction<Set<ContactColumnKey>>>, key: ContactColumnKey) =>
    set((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const refresh = () => {
    if (refreshing) return;
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      toast.success("Contacts refreshed");
    }, 1200);
  };

  const closeSearch = () => {
    setQuery("");
    setSearchOpen(false);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#F4F8FF]">
      <L1Nav active="audience" activeAudienceItem="all-contacts" />

      <div className="flex min-w-0 flex-1 flex-col p-2">
        <TopNav showCoMarketerNudge={false} />

        <div className="scroll-slim mt-2 min-h-0 min-w-0 flex-1 overflow-y-auto px-2 pt-4">
          {/* Title + page actions */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-manrope text-[20px] font-bold leading-tight text-[#17173A]">
                  All contacts ({nf.format(IDENTIFIED_TOTAL + ANONYMOUS_TOTAL)})
                </h1>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span tabIndex={0} aria-label="About this count" className="grid place-items-center text-[#6F6F8D]">
                      <Info className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                  </TooltipTrigger>
                  <TooltipContent
                    side="right"
                    className="rounded-md border-0 bg-black px-3 py-2 font-manrope text-xs text-white"
                  >
                    Identified and anonymous contacts combined.
                  </TooltipContent>
                </Tooltip>
              </div>
              <p className="mt-1 font-manrope text-[13px] text-[#6F6F8D]">
                Find and view individual customer profiles
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className="dc-btn dc-btn-secondary"
                onClick={() => toast("Deleting contacts will open here.")}
              >
                Delete contacts
              </button>
              <button
                type="button"
                className="dc-btn dc-btn-secondary"
                onClick={() => toast("Contact logs will open here.")}
              >
                Contact logs
              </button>
              <button
                type="button"
                className="dc-btn dc-btn-primary shadow-[0px_5px_5px_rgba(0,0,0,0.05)]"
                onClick={() => toast("Adding contacts will open here.")}
              >
                Add contacts
              </button>
            </div>
          </div>

          {/* Tabs + table toolbar */}
          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-6">
              {TABS.map((t) => {
                const isActive = t.key === tab;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setTab(t.key)}
                    className="relative shrink-0 whitespace-nowrap pb-2 pt-0.5 font-manrope text-[15px] tracking-[0.29px] transition-colors"
                  >
                    <span className={isActive ? "font-bold text-[#2F68E5]" : "font-medium text-[#6F6F8D] hover:text-[#17173A]"}>
                      {t.label}
                      <span className="ml-2 font-medium">({nf.format(t.total)})</span>
                    </span>
                    {isActive && <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[#2F68E5]" />}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <IconButton label="Refresh contacts" onClick={refresh}>
                <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} strokeWidth={1.8} />
              </IconButton>

              {searchOpen ? (
                <label className="flex h-8 w-[240px] items-center gap-2 rounded-[8px] border border-[#2F68E5] bg-white px-2.5">
                  <Search className="h-4 w-4 shrink-0 text-[#6F6F8D]" strokeWidth={1.8} />
                  <input
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Escape" && closeSearch()}
                    placeholder="Search contacts..."
                    className="min-w-0 flex-1 bg-transparent font-manrope text-[13px] text-[#17173A] outline-none placeholder:text-[#9494AE]"
                  />
                  <button type="button" aria-label="Close search" onClick={closeSearch} className="text-[#6F6F8D] hover:text-[#17173A]">
                    <X className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </label>
              ) : (
                <IconButton label="Search contacts" onClick={() => setSearchOpen(true)}>
                  <Search className="h-4 w-4" strokeWidth={1.8} />
                </IconButton>
              )}

              {/* Export isn't available on this listing yet. */}
              <IconButton label="Download" disabled>
                <Download className="h-4 w-4" strokeWidth={1.8} />
              </IconButton>

              <Popover>
                <PopoverTrigger asChild>
                  <IconButton label="Column settings">
                    <Settings className="h-4 w-4" strokeWidth={1.8} />
                  </IconButton>
                </PopoverTrigger>
                <PopoverContent align="end" className="w-[220px] p-3">
                  <p className="font-manrope text-xs font-semibold text-[#17173A]">Columns</p>
                  <div className="mt-2 flex flex-col gap-2">
                    {CONTACT_COLUMNS.map((c) => (
                      <label key={c.key} className="flex cursor-pointer items-center gap-2 font-manrope text-[13px] text-[#17173A]">
                        <input
                          type="checkbox"
                          checked={!hidden.has(c.key)}
                          onChange={() => toggle(setHidden, c.key)}
                          className="accent-[#2F68E5]"
                        />
                        {c.label}
                      </label>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>

              <Popover>
                <PopoverTrigger asChild>
                  <IconButton label="Filters" active={required.size > 0}>
                    <ListFilter className="h-4 w-4" strokeWidth={1.8} />
                  </IconButton>
                </PopoverTrigger>
                <PopoverContent align="end" className="w-[240px] p-3">
                  <p className="font-manrope text-xs font-semibold text-[#17173A]">Only contacts with</p>
                  <div className="mt-2 flex flex-col gap-2">
                    {CONTACT_COLUMNS.map((c) => (
                      <label key={c.key} className="flex cursor-pointer items-center gap-2 font-manrope text-[13px] text-[#17173A]">
                        <input
                          type="checkbox"
                          checked={required.has(c.key)}
                          onChange={() => toggle(setRequired, c.key)}
                          className="accent-[#2F68E5]"
                        />
                        {c.label}
                      </label>
                    ))}
                  </div>
                  {required.size > 0 && (
                    <button
                      type="button"
                      onClick={() => setRequired(new Set())}
                      className="mt-3 font-manrope text-xs font-semibold text-[#2F68E5] hover:underline"
                    >
                      Clear filters
                    </button>
                  )}
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Table */}
          <div className="scroll-slim mt-4 overflow-x-auto rounded-lg border border-[#DDE2EE] bg-white shadow-[0px_5px_10px_0px_rgba(23,23,58,0.05)]">
            <div className="min-w-max">
              <div className="grid h-[52px] items-center border-b border-[#DDE2EE]" style={{ gridTemplateColumns: grid }}>
                <div className="sticky left-0 z-10 flex h-full items-center border-r border-[#EDF0F7] bg-white px-5 font-manrope text-sm font-medium text-[#6F6F8D]">
                  {current.primaryKey} (Primary key)
                </div>
                {columns.map((c) => (
                  <div key={c.key} className="px-5 font-manrope text-sm font-medium text-[#6F6F8D]">
                    {c.label}
                  </div>
                ))}
              </div>

              {rows.length === 0 ? (
                <p className="sticky left-0 px-5 py-10 text-center font-manrope text-sm text-[#6F6F8D]">
                  No contacts match your search or filters.
                </p>
              ) : (
                rows.map((r) => (
                  <div
                    key={r.id}
                    // Only the contact with profile details opens one.
                    onClick={profileFor(r.id) ? () => openProfile(profileFor(r.id)!.profile.number) : undefined}
                    className={cn(
                      "group grid min-h-[64px] items-center border-b border-[#EDF0F7] bg-white transition-colors last:border-b-0 hover:bg-[#F5F8FF]",
                      profileFor(r.id) && "cursor-pointer"
                    )}
                    style={{ gridTemplateColumns: grid }}
                  >
                    <div className="sticky left-0 z-10 flex h-full min-w-0 items-center border-r border-[#EDF0F7] bg-white px-5 group-hover:bg-[#F5F8FF]">
                      {profileFor(r.id) ? (
                        // A real button, so the profile is reachable by keyboard.
                        <button type="button" title={r.id} className="truncate font-manrope text-[13px] font-semibold tracking-[0.29px] text-[#17173A] hover:underline">
                          {r.id}
                        </button>
                      ) : (
                        <span title={r.id} className="truncate font-manrope text-[13px] font-semibold tracking-[0.29px] text-[#17173A]">
                          {r.id}
                        </span>
                      )}
                    </div>
                    {columns.map((c) => (
                      <div key={c.key} className="truncate px-5 font-manrope text-sm text-[#17173A]">
                        {r[c.key] ?? "NA"}
                      </div>
                    ))}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-4 pb-8">
            <Pagination unitLabel="contacts" />
          </div>
        </div>
      </div>

      {openData && <ProfileOverlay key={openData.profile.number} data={openData} onClose={closeProfile} />}
      {/* Numbers with no profile fall back to the list. */}
      {contactNumber && !openData && <Navigate to={LIST_PATH} replace />}
    </div>
  );
}
