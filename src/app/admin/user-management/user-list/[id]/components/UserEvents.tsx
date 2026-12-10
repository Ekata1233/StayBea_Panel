"use client";

import { useState } from "react";

import {
  Ticket,
  CalendarCheck,
  CheckCircle2,
  IndianRupee,
} from "lucide-react";

import {
  useUserDetails,
} from "../hooks/useUserDetails";

import type {
  UserTabProps,
  UserEventsData,
} from "../types/userDetails";

import {
  SectionCard,
  StatCard,
  TabLoading,
  TabError,
  TabEmpty,
  TabStatus,
  TabPagination,
  filterClass,
  tableClass,
  thClass,
  tdClass,
  dateText,
  numberText,
  labelText,
} from "./UserTabUI";

const BOOKING_STATUSES = [
  "CONFIRMED",
  "ATTENDED",
  "COMPLETED",
  "PENDING",
  "PAYMENT_PENDING",
  "PARTIALLY_CANCELLED",
  "CANCELLED",
  "EXPIRED",
  "REFUND_PENDING",
  "REFUNDED",
];

export default function UserEvents({
  userId,
  token,
}: UserTabProps) {
  const [page, setPage] = useState(1);

  const [status, setStatus] =
    useState("");

  const [
    eventDurationType,
    setEventDurationType,
  ] = useState("");

  const {
    data,
    loading,
    error,
    refresh,
  } = useUserDetails<UserEventsData>(
    userId,
    "events",
    {
      page,
      limit: 20,
      status,
      eventDurationType,
    },
    token,
  );

  return (
    <div className="space-y-4">
      {/* Summary */}

      {data && (
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <StatCard
            label="Total events"
            value={numberText(
              data.summary.totalEvents,
            )}
            icon={<Ticket size={18} />}
            color="#E95179"
          />

          <StatCard
            label="Booked"
            value={numberText(
              data.summary.totalBooked,
            )}
            icon={
              <CalendarCheck size={18} />
            }
            color="#3978CC"
          />

          <StatCard
            label="Attended"
            value={numberText(
              data.summary.totalAttended,
            )}
            icon={
              <CheckCircle2 size={18} />
            }
            color="#18AA68"
          />

          <StatCard
            label="Total paid"
            value={`₹${numberText(
              data.summary.totalPaidAmount,
            )}`}
            icon={
              <IndianRupee size={18} />
            }
          />
        </div>
      )}

      {/* Events table */}

      <SectionCard
        title="Events"
        count={data?.summary.totalEvents}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Booking status"
              value={status}
              className={filterClass}
              onChange={(event) => {
                setStatus(event.target.value);
                setPage(1);
              }}
            >
              <option value="">
                All statuses
              </option>

              {BOOKING_STATUSES.map(
                (value) => (
                  <option
                    key={value}
                    value={value}
                  >
                    {labelText(value)}
                  </option>
                ),
              )}
            </select>

            <select
              aria-label="Event duration"
              value={eventDurationType}
              className={filterClass}
              onChange={(event) => {
                setEventDurationType(
                  event.target.value,
                );
                setPage(1);
              }}
            >
              <option value="">
                All events
              </option>

              <option value="SINGLE_DAY">
                Single-day events
              </option>

              <option value="MULTI_DAY">
                Multi-day trips
              </option>
            </select>
          </div>
        }
      >
        {loading ? (
          <TabLoading />
        ) : error ? (
          <TabError
            message={error}
            onRetry={refresh}
          />
        ) : !data?.events.length ? (
          <TabEmpty message="No event bookings found" />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className={tableClass}>
                <thead>
                  <tr>
                    <th className={thClass}>
                      Event
                    </th>

                    <th className={thClass}>
                      When
                    </th>

                    <th className={thClass}>
                      City / Location
                    </th>

                    <th className={thClass}>
                      Paid
                    </th>

                    <th className={thClass}>
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {data.events.map(
                    (item) => (
                      <tr
                        key={item.bookingId}
                        className="transition hover:bg-[#FCFAF7]"
                      >
                        <td className={tdClass}>
                          <p className="font-bold text-[#292724]">
                            {item.title}
                          </p>

                          <p className="mt-1 text-[10px] text-[#918B82]">
                            {item.eventDurationType ===
                            "MULTI_DAY"
                              ? "Multi-day trip"
                              : "Single-day event"}

                            {" · "}

                            {item.bookingNumber}
                          </p>
                        </td>

                        <td className={tdClass}>
                          {dateText(
                            item.startDateTime,
                            item.timezone,
                          )}
                        </td>

                        <td className={tdClass}>
                          <p className="max-w-[200px]">
                            {item.city ||
                              item.locationLabel ||
                              item.venueName ||
                              "—"}
                          </p>
                        </td>

                        <td className={tdClass}>
                          <p className="font-bold">
                            ₹
                            {numberText(
                              item.paidAmount,
                            )}
                          </p>

                          {item.refundAmount >
                            0 && (
                            <p className="mt-1 text-[10px] text-[#918B82]">
                              Refund amount ₹
                              {numberText(
                                item.refundAmount,
                              )}
                            </p>
                          )}
                        </td>

                        <td className={tdClass}>
                          <TabStatus
                            status={
                              item.bookingStatus
                            }
                            text={
                              item.displayStatus
                            }
                          />
                        </td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>

            <TabPagination
              page={page}
              totalPages={
                data.pagination.totalPages
              }
              totalItems={
                data.pagination.totalItems
              }
              onChange={setPage}
            />
          </>
        )}
      </SectionCard>
    </div>
  );
}