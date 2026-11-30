import { useState, type ReactNode } from "react";
import { CircleUser, Contact, List, Mail, MapPin, Megaphone, Route, SlidersHorizontal, Smartphone, Users } from "lucide-react";
import { CONTACT, CUSTOM, JOURNEYS, LOCATION, MESSAGES, PERSONAL, SEGMENTS, TECHNOGRAPHICS } from "./profile.data";
import { Card, Fields } from "./shared";

const PLATFORMS = ["iOS", "Android", "Web"] as const;

function Tag({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="flex h-8 items-center gap-2 rounded-full bg-[#6F6F8D] px-3 font-manrope text-[13px] font-semibold text-white">
      {icon}
      {children}
    </span>
  );
}

export default function PropertiesTab() {
  const [platform, setPlatform] = useState<(typeof PLATFORMS)[number]>("iOS");
  const device = TECHNOGRAPHICS[platform];
  const icon = "h-4 w-4";
  const tagIcon = "h-3 w-3";

  return (
    // Two independent columns, so cards stack tightly as in the design.
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-4">
        <Card icon={<CircleUser className={icon} />} title="Personal information">
          <Fields rows={PERSONAL} />
        </Card>
        <Card icon={<MapPin className={icon} />} title="Location">
          <Fields rows={LOCATION} />
        </Card>
        <Card icon={<Smartphone className={icon} />} title="Technographics">
          <div className="mb-4 flex gap-5">
            {PLATFORMS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlatform(p)}
                className={`relative pb-2 font-manrope text-sm ${p === platform ? "font-bold text-[#2F68E5]" : "font-medium text-[#6F6F8D] hover:text-[#17173A]"}`}
              >
                {p}
                {p === platform && <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[#2F68E5]" />}
              </button>
            ))}
          </div>
          {device.length ? (
            <Fields rows={device} />
          ) : (
            <p className="py-4 font-manrope text-[13px] text-[#6F6F8D]">No {platform} device data for this contact.</p>
          )}
        </Card>
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <Card icon={<Contact className={icon} />} title="Contact information">
          <Fields rows={CONTACT} />
        </Card>
        <Card icon={<SlidersHorizontal className={icon} />} title="Custom attributes">
          <Fields rows={CUSTOM} />
        </Card>
        <Card icon={<Users className={icon} />} title="Segments and Lists" bodyClassName="flex flex-wrap gap-3">
          {SEGMENTS.map((s) => <Tag key={s} icon={<List className={tagIcon} />}>{s}</Tag>)}
        </Card>
        <Card icon={<Megaphone className={icon} />} title="Journeys active in" bodyClassName="flex flex-wrap gap-3">
          {JOURNEYS.map((j) => <Tag key={j} icon={<Route className={tagIcon} />}>{j}</Tag>)}
        </Card>
        <Card icon={<Megaphone className={icon} />} title="Message sent" bodyClassName="flex flex-wrap gap-3">
          {MESSAGES.map((m) => (
            <Tag key={m.name} icon={m.channel === "email" ? <Mail className={tagIcon} /> : <Smartphone className={tagIcon} />}>
              {m.name}
            </Tag>
          ))}
        </Card>
      </div>
    </div>
  );
}
