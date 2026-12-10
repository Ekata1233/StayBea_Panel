"use client";

import { History } from "lucide-react";

import type {
  VerificationAttemptHistory,
} from "../types/userVerification";

import {
  formatVerificationText,
  formatVerificationDate,
  getVerificationStatus,
} from "../utils/verification.utils";

import {
  tableClass,
  thClass,
  tdClass,
  TabEmpty,
} from "./UserTabUI";

interface Props {
  history: VerificationAttemptHistory;
}

export default function UserVerificationHistory({
  history,
}: Props) {
  return (
    <section className="overflow-hidden rounded-[18px] border border-[#E6E0D8] bg-white shadow-sm">

      {/* Header */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E0D8] px-5 py-4">

        <div className="flex items-center gap-2">

          <History
            size={17}
            className="text-[#918B82]"
          />

          <h3 className="text-[15px] font-bold text-[#292724]">
            Verification attempt history
          </h3>

          <span className="rounded-full bg-[#F2EEE8] px-2 py-0.5 text-[10px] font-bold text-[#918B82]">
            {history.totalAttempts}
          </span>

        </div>

        <span className="text-[11px] text-[#918B82]">
          {history.returnedAttempts} of{" "}
          {history.totalAttempts} attempts
        </span>

      </div>

      {/* History Table */}

      {history.items.length === 0 ? (
        <TabEmpty message="No verification attempts found" />
      ) : (
        <div className="overflow-x-auto">

          <table className={tableClass}>

            <thead>

              <tr>

                <th className={thClass}>
                  Document
                </th>

                <th className={thClass}>
                  Started
                </th>

                <th className={thClass}>
                  Completed
                </th>

                <th className={thClass}>
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {history.items.map((item) => {
                const status =
                  getVerificationStatus(
                    item.status,
                  );

                return (
                  <tr
                    key={item.id}
                    className="hover:bg-[#FCFAF7]"
                  >

                    <td className={tdClass}>

                      <p className="font-bold">
                        {formatVerificationText(
                          item.documentType,
                        )}
                      </p>

                      {item.failureReason && (
                        <p className="mt-1 text-[11px] text-[#DC4545]">
                          {item.failureReason}
                        </p>
                      )}

                    </td>

                    <td className={tdClass}>
                      {formatVerificationDate(
                        item.createdAt,
                        true,
                      )}
                    </td>

                    <td className={tdClass}>
                      {formatVerificationDate(
                        item.completedAt,
                        true,
                      )}
                    </td>

                    <td className={tdClass}>

                      <span
                        className={`inline-flex whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-bold ${status.badge}`}
                      >
                        {status.label}
                      </span>

                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>
      )}

      {history.hasMore && (
        <div className="border-t border-[#E6E0D8] px-5 py-3 text-[11px] text-[#918B82]">
          Additional verification attempts
          are available but were not included
          in this response.
        </div>
      )}

    </section>
  );
}