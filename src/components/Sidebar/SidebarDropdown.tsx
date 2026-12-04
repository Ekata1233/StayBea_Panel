import Link from "next/link";

export interface SidebarLink {
  label: string;
  route: string;
}

export function isSidebarRouteActive(pathname: string, route: string) {
  return pathname === route || (route !== "/" && pathname.startsWith(`${route}/`));
}

export default function SidebarDropdown({ links, pathname, onNavigate }: {
  links: SidebarLink[];
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <ul className="mb-1 ml-6 mt-1 flex flex-col gap-1 border-l border-[#eee4e7] pl-3">
      {links.map(({ label, route }) => {
        const active = isSidebarRouteActive(pathname, route);
        return (
          <li key={route}>
            <Link href={route} onClick={onNavigate} aria-current={active ? "page" : undefined}
              className={`block rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#bf4165] ${active ? "bg-gradient-to-r from-[#fce9ee] to-[#fbf3f5] text-[#ac3056]" : "text-[#514b49] hover:bg-[#faf4f6] hover:text-[#ac3056]"}`}>
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
