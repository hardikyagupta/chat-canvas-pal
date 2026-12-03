import { useState, type ReactNode } from "react";
import {
  BellRing,
  CircleUser,
  Contact,
  List,
  MailCheck,
  MapPin,
  Monitor,
  Globe,
  SlidersHorizontal,
  Smartphone,
  Users,
} from "lucide-react";
import { IconJourney } from "@/components/campaigns/EngageL2";
import { useProfile } from "./ProfileContext";
import { Card, Fields } from "./shared";

import {
  AndroidIcon,
  AppleIcon,
} from "@/components/campaigns/campaign-creation/PlatformIcons";
import type { Device } from "./profile.data";

const PLATFORMS = ["iOS", "Android", "Web"] as const;

function Tag({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="flex h-8 items-center gap-2 rounded-full bg-[#6F6F8D] px-3 font-manrope text-[13px] font-semibold text-white">
      {icon}
      {children}
    </span>
  );
}

function DeviceStrip({ device }: { device: Device }) {
  const ic = "h-[16px] w-[16px] text-[#6F6F8D]";
  const icon =
    device.os === "android" ? (
      <AndroidIcon className={ic} />
    ) : device.os === "ios" ? (
      <AppleIcon className={ic} />
    ) : device.os === "windows" ? (
      <Monitor className={ic} />
    ) : (
      <Globe className={ic} />
    );
  return (
    <div className="flex items-start gap-3 rounded-lg bg-[#F4F8FF] px-3 py-3">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white">
        {icon}
      </span>
      <div className="min-w-0 font-manrope">
        <p className="text-[13px] font-bold text-[#17173A]">{device.title}</p>
        <p className="mt-0.5 break-all text-xs text-[#6F6F8D]">
          GUID: {device.guid}
        </p>
        <p className="mt-0.5 text-xs text-[#6F6F8D]">{device.added}</p>
      </div>
    </div>
  );
}

export default function PropertiesTab() {
  const d = useProfile();
  // Open on the first platform this contact has a device for.
  const [platform, setPlatform] = useState<(typeof PLATFORMS)[number]>(
    PLATFORMS.find((p) => (d.devices ?? d.technographics)[p].length) ?? "iOS",
  );
  const device = d.technographics[platform];
  const icon = "h-4 w-4";
  const tagIcon = "h-3 w-3";

  return (
    // Two independent columns, so cards stack tightly as in the design.
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-4">
        <Card
          icon={<CircleUser className={icon} />}
          title="Personal information"
        >
          <Fields rows={d.personal} />
        </Card>
        <Card icon={<MapPin className={icon} />} title="Location">
          <Fields rows={d.location} />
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
                {p === platform && (
                  <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[#2F68E5]" />
                )}
              </button>
            ))}
          </div>
          {d.devices ? (
            <div className="flex flex-col gap-2">
              {d.devices[platform].length ? (
                d.devices[platform].map((dev) => (
                  <DeviceStrip key={dev.guid} device={dev} />
                ))
              ) : (
                <p className="py-4 font-manrope text-[13px] text-[#6F6F8D]">
                  No {platform} device data for this contact.
                </p>
              )}
            </div>
          ) : device.length ? (
            <Fields rows={device} />
          ) : (
            <p className="py-4 font-manrope text-[13px] text-[#6F6F8D]">
              No {platform} device data for this contact.
            </p>
          )}
        </Card>
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <Card icon={<Contact className={icon} />} title="Contact information">
          <Fields rows={d.contact} />
        </Card>
        <Card
          icon={<SlidersHorizontal className={icon} />}
          title="Custom attributes"
        >
          <Fields rows={d.custom} />
        </Card>
        <Card
          icon={<Users className={icon} />}
          title="Segments and Lists"
          bodyClassName="flex flex-wrap gap-3"
        >
          {d.segments.map((s) => (
            <Tag key={s} icon={<List className={tagIcon} />}>
              {s}
            </Tag>
          ))}
        </Card>
        <Card
          icon={<IconJourney className={icon} />}
          title="Journeys active in"
          bodyClassName="flex flex-wrap gap-3"
        >
          {d.journeys.map((j) => (
            <Tag key={j} icon={<IconJourney className={tagIcon} />}>
              {j}
            </Tag>
          ))}
        </Card>
        <Card
          icon={<BellRing className={icon} />}
          title="Subscribed categories"
          bodyClassName="flex flex-wrap gap-3"
        >
          {d.subscribed.map((c) => (
            <Tag key={c} icon={<MailCheck className={tagIcon} />}>
              {c}
            </Tag>
          ))}
        </Card>
      </div>
    </div>
  );
}
