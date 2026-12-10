"use client";

import {
  SectionCard,
  StatCard,
  TabEmpty,
  TabStatus,
  labelText,
  dateText,
  numberText,
  thClass,
  tdClass,
} from "./UserTabUI";

type DataRecord = Record<string, unknown>;

function isRecord(
  value: unknown,
): value is DataRecord {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value)
  );
}

// Avoid displaying credentials and raw
// verification documents in generic sections.

const hiddenField =
  /password|secret|token|otp|document|selfie|media|url|signature|raw|payload|address|idnumber|governmentidnumber|aadhar|aadhaar|passport|pannumber/i;

function visibleEntries(data: DataRecord) {
  return Object.entries(data).filter(
    ([key]) => !hiddenField.test(key),
  );
}

function Value({
  name,
  value,
}: {
  name: string;
  value: unknown;
}) {
  if (value == null) return <>—</>;

  if (typeof value === "boolean") {
    return (
      <TabStatus
        status={value ? "VERIFIED" : "PENDING"}
        text={value ? "Yes" : "No"}
      />
    );
  }

  if (typeof value === "number") {
    return <>{numberText(value)}</>;
  }

  if (typeof value === "string") {
    if (/status$/i.test(name)) {
      return <TabStatus status={value} />;
    }

    if (
      /^\d{4}-\d{2}-\d{2}T/.test(value)
    ) {
      return <>{dateText(value)}</>;
    }

    return (
      <span className="break-words">
        {value}
      </span>
    );
  }

  return <>—</>;
}

function RecordsTable({
  items,
}: {
  items: DataRecord[];
}) {
  if (!items.length) {
    return <TabEmpty />;
  }

  const columns = Array.from(
    new Set(
      items.flatMap((item) =>
        visibleEntries(item)
          .filter(
            ([key, value]) =>
              key !== "id" &&
              (value === null ||
                typeof value !== "object"),
          )
          .map(([key]) => key),
      ),
    ),
  );

  return (
    <div className="overflow-x-auto">
      {columns.length > 0 && (
        <table className="w-full min-w-[600px] text-left">
          <thead>
            <tr>
              {columns.map((key) => (
                <th
                  key={key}
                  className={thClass}
                >
                  {labelText(key)}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {items.map((item, index) => (
              <tr
                key={`${String(
                  item.id ?? index,
                )}-${index}`}
                className="hover:bg-[#FCFAF7]"
              >
                {columns.map((key) => (
                  <td
                    key={key}
                    className={tdClass}
                  >
                    <Value
                      name={key}
                      value={item[key]}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {items.map((item, index) => {
        const nested = Object.fromEntries(
          visibleEntries(item).filter(
            ([, value]) =>
              isRecord(value) ||
              Array.isArray(value),
          ),
        );

        if (!Object.keys(nested).length) {
          return null;
        }

        return (
          <div
            key={index}
            className="border-t border-[#E6E0D8] p-3"
          >
            <UserSectionRenderer
              data={nested}
            />
          </div>
        );
      })}
    </div>
  );
}

export default function UserSectionRenderer({
  data,
}: {
  data: DataRecord;
}) {
  const entries = visibleEntries(data);

  const simpleFields = entries.filter(
    ([key, value]) =>
      !["id", "type", "userId"].includes(
        key,
      ) &&
      !isRecord(value) &&
      !Array.isArray(value),
  );

  const sections = entries.filter(
    ([key, value]) =>
      key !== "pagination" &&
      key !== "summary" &&
      (isRecord(value) ||
        Array.isArray(value)),
  );

  const summary = isRecord(data.summary)
    ? visibleEntries(data.summary)
    : [];

  return (
    <div className="space-y-4">
      {summary.length > 0 && (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {summary
            .filter(
              ([, value]) =>
                value == null ||
                typeof value !== "object",
            )
            .map(([key, value]) => (
              <StatCard
                key={key}
                label={labelText(key)}
                value={
                  <Value
                    name={key}
                    value={value}
                  />
                }
              />
            ))}
        </div>
      )}

      {simpleFields.length > 0 && (
        <SectionCard title="Details">
          <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
            {simpleFields.map(
              ([key, value]) => (
                <div key={key}>
                  <p className="text-[11px] font-medium text-[#918B82]">
                    {labelText(key)}
                  </p>

                  <div className="mt-1 text-[13px] font-semibold">
                    <Value
                      name={key}
                      value={value}
                    />
                  </div>
                </div>
              ),
            )}
          </div>
        </SectionCard>
      )}

      {sections.map(([key, value]) => (
        <SectionCard
          key={key}
          title={labelText(key)}
          count={
            Array.isArray(value)
              ? value.length
              : undefined
          }
        >
          {Array.isArray(value) ? (
            value.every(isRecord) ? (
              <RecordsTable items={value} />
            ) : (
              <div className="flex flex-wrap gap-2 p-4">
                {value.map((item, index) => (
                  <span
                    key={index}
                    className="rounded-lg bg-[#F4F1EB] px-3 py-1.5 text-xs"
                  >
                    <Value
                      name={key}
                      value={item}
                    />
                  </span>
                ))}
              </div>
            )
          ) : isRecord(value) ? (
            <div className="p-3">
              <UserSectionRenderer
                data={value}
              />
            </div>
          ) : null}
        </SectionCard>
      ))}

      {!summary.length &&
        !simpleFields.length &&
        !sections.length && <TabEmpty />}
    </div>
  );
}