import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import SidebarDropdown, { isSidebarRouteActive, type SidebarLink } from "./SidebarDropdown";

export interface SidebarMenuItem extends SidebarLink {
  icon?: ReactNode;
  children?: SidebarLink[];
}

interface SidebarItemProps {
  item: SidebarMenuItem;
  pathname: string;
  expandedMenu: string | null;
  onToggle: (label: string) => void;
  onNavigate: () => void;
}

export default function SidebarItem({
  item,
  pathname,
  expandedMenu,
  onToggle,
  onNavigate,
}: SidebarItemProps) {
  const active = item.children
    ? item.children.some(({ route }) => isSidebarRouteActive(pathname, route))
    : isSidebarRouteActive(pathname, item.route);
  const expanded = expandedMenu === item.label || (expandedMenu === null && active);
  const rowClass = `flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#bf4165] ${active ? "bg-gradient-to-r from-[#fbe5ec] to-[#faeef1] text-[#ac3056]" : "text-[#46413f] hover:bg-[#faf4f6] hover:text-[#ac3056]"}`;
  const label = (
    <>
      {item.icon && <span aria-hidden="true" className="grid h-5 w-5 shrink-0 place-items-center [&>svg]:h-5 [&>svg]:w-5">{item.icon}</span>}
      <span className="min-w-0 flex-1">{item.label}</span>
    </>
  );

  return (
    <li>
      {item.children ? (
        <>
          <button type="button" aria-expanded={expanded} className={rowClass} onClick={() => onToggle(expanded ? "" : item.label)}>
            {label}
            <ChevronDown size={16} aria-hidden="true" className={`shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
          {expanded && <SidebarDropdown links={item.children} pathname={pathname} onNavigate={onNavigate} />}
        </>
      ) : (
        <Link href={item.route} aria-current={active ? "page" : undefined} className={rowClass} onClick={onNavigate}>
          {label}
        </Link>
      )}
    </li>
  );
}
