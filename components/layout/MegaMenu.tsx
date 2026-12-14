import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ButtonLink } from "@/components/ui/Button";
import { NodePattern } from "@/components/graphics/NodePattern";

export function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="border-b border-white/10 bg-midnight-ink shadow-2xl shadow-black/40">
      <div className="container-site grid grid-cols-[1fr_300px] gap-10 py-10">
        <ul className="grid grid-cols-3 gap-x-6 gap-y-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                onClick={onNavigate}
                className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-white/5"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-nexus-purple/40 text-soft-lavender ring-1 ring-white/10 transition-colors group-hover:bg-signal-violet group-hover:text-white">
                  <ServiceIcon icon={s.icon} className="size-[18px]" />
                </span>
                <span>
                  <span className="flex items-center gap-1 text-sm font-semibold text-white">
                    {s.title}
                    <ArrowUpRight
                      aria-hidden
                      className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-white/55">
                    {s.short}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="card-brand relative flex flex-col justify-between overflow-hidden bg-deep-nexus p-6">
          <NodePattern className="absolute -right-24 -bottom-10 w-[420px] opacity-60" />
          <div className="relative">
            <p className="text-xs font-semibold tracking-eyebrow text-soft-lavender/80 uppercase">
              Services
            </p>
            <p className="mt-3 font-display text-xl leading-tight font-bold text-white">
              One partner for every stage of property growth.
            </p>
          </div>
          <ButtonLink
            href="/services"
            arrow
            onClick={onNavigate}
            className="relative mt-6 self-start"
          >
            All services
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
