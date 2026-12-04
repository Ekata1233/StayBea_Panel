import { useEffect, useState } from "react";
import { fetchEventsPage } from "./eventsApi";

type EventsPage = Awaited<ReturnType<typeof fetchEventsPage>>;
type Result = { page: number; attempt: number; data: EventsPage | null };

export function useEventsPage(page: number) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<Result>();

  useEffect(() => {
    const controller = new AbortController();
    fetchEventsPage(page, controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setResult({ page, attempt, data });
      },
      () => {
        if (!controller.signal.aborted) setResult({ page, attempt, data: null });
      },
    );
    return () => controller.abort();
  }, [page, attempt]);

  const current = result?.page === page && result.attempt === attempt ? result : undefined;
  return { data: current?.data, loading: !current, retry: () => setAttempt((value) => value + 1) };
}
