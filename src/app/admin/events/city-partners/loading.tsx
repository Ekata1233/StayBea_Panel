import DefaultLayout from "@/components/Layouts/DefaultLayout";

export default function Loading() {
  return (
    <DefaultLayout>

      <div className="min-h-screen animate-pulse space-y-6 bg-[#faf8f4] p-6">

        {/* HEADER SKELETON */}

        <div className="flex items-center justify-between gap-4">

          <div className="h-8 w-52 rounded-lg bg-[#e9e4dc]" />

          <div className="h-11 w-44 rounded-xl bg-[#f1d8e0]" />

        </div>

        {/* SUMMARY SKELETON */}

        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-[#e7e1d7] bg-white xl:grid-cols-4">

          {Array.from(
            { length: 4 },
            (_, index) => (
              <div
                key={index}
                className="space-y-3 border border-[#f0ece6] p-6"
              >
                <div className="h-9 w-20 rounded-lg bg-[#e9e4dc]" />

                <div className="h-4 w-28 rounded bg-[#f0ece6]" />
              </div>
            ),
          )}

        </div>

        {/* TABLE SKELETON */}

        <div className="overflow-hidden rounded-2xl border border-[#e7e1d7] bg-white">

          <div className="border-b border-[#e7e1d7] p-5">
            <div className="h-6 w-48 rounded bg-[#e9e4dc]" />
          </div>

          <div className="h-12 bg-[#f4f1ea]" />

          {Array.from(
            { length: 5 },
            (_, index) => (
              <div
                key={index}
                className="flex items-center gap-5 border-b border-[#e7e1d7] p-5"
              >

                <div className="h-12 w-12 shrink-0 rounded-xl bg-[#f1dfc5]" />

                <div className="flex-1 space-y-2">

                  <div className="h-5 w-40 max-w-full rounded bg-[#e9e4dc]" />

                  <div className="h-3 w-28 rounded bg-[#f0ece6]" />

                </div>

                <div className="hidden flex-1 space-y-2 sm:block">

                  <div className="h-5 w-24 rounded bg-[#e9e4dc]" />

                  <div className="h-3 w-32 rounded bg-[#f0ece6]" />

                </div>

                <div className="hidden h-5 w-16 rounded bg-[#e9e4dc] lg:block" />

                <div className="h-8 w-20 rounded-lg bg-[#e4eee6]" />

              </div>
            ),
          )}

        </div>

      </div>

    </DefaultLayout>
  );
}