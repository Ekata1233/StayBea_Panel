"use client";

interface Props<T extends string> {
  tabs: readonly {value:T; label:string}[];
  selectedStatus: T;
  statusCounts: Partial<Record<T, number>>;
  onStatusChange: (value: T) => void;
}
export default function EventStatusTabs<T extends string>({tabs, selectedStatus, statusCounts, onStatusChange}: Props<T>) {
  return (
    <div className="min-w-0 overflow-x-auto px-4 py-4 sm:px-5">
      <div role="group" aria-label="Event filters" className="flex w-max min-w-full flex-nowrap gap-2.5">
        {tabs.map(tab => {
          const active = selectedStatus === tab.value;
          return (
            <button key={tab.value} type="button" aria-pressed={active} onClick={() => onStatusChange(tab.value)}
              className={`relative flex h-14 min-w-[80px] shrink-0 items-end whitespace-nowrap rounded-xl border px-3 pb-2.5 pt-6 text-sm font-semibold transition-colors ${active ? "border-[#25211e] bg-[#25211e] text-white" : "border-[#e9e5df] bg-[#f5f2ec] text-[#625c56] hover:bg-[#eeebe5]"}`}>
              <span className={`absolute right-1.5 top-1.5 min-w-[22px] rounded-full px-1.5 py-0.5 text-center text-[10px] font-bold leading-4 tabular-nums ${active ? "bg-white/20 text-white" : "bg-[#e5e0d9] text-[#625c56]"}`}>
                {statusCounts[tab.value] ?? "—"}
              </span>
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
