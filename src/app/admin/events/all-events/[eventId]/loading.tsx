import DefaultLayout from "@/components/Layouts/DefaultLayout";

export default function Loading() {
  return (
    <DefaultLayout>
      <div className="min-h-screen animate-pulse bg-[#fafafa]">
        <div className="flex items-center justify-between bg-white p-5">
          <div className="h-5 w-40 rounded bg-gray-200" />

          <div className="h-8 w-24 rounded-full bg-gray-200" />
        </div>

        <div className="h-[280px] bg-gray-300 sm:h-[380px]" />

        <div className="mx-auto max-w-[1200px] space-y-6 p-5">
          <div className="grid grid-cols-2 gap-4 rounded-2xl border bg-white p-5">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center gap-3"
              >
                <div className="h-12 w-12 rounded-xl bg-gray-200" />

                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 rounded bg-gray-200" />

                  <div className="h-3 w-1/2 rounded bg-gray-100" />
                </div>
              </div>
            ))}
          </div>

          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="space-y-3">
              <div className="h-5 w-48 rounded bg-gray-200" />

              <div className="h-36 rounded-2xl border bg-white" />
            </div>
          ))}
        </div>
      </div>
    </DefaultLayout>
  );
}