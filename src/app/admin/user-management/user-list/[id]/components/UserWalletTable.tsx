"use client";

import { Wallet } from "lucide-react";

import type {
  WalletTransaction,
  WalletPurchase,
} from "../types/userWallet";

import {
  formatWalletNumber,
  formatWalletText,
  formatWalletDateTime,
  getWalletStatus,
  getWalletAmountDirection,
  getWalletTransactionLabel,
} from "../utils/wallet.utils";

// ==========================================
// PROPS
// ==========================================

interface Props {
  transactions: WalletTransaction[];
  purchases?: WalletPurchase[];
}

// ==========================================
// TABLE CLASSES
// ==========================================

const thClass =
  "px-5 py-3 text-left text-[11px] font-bold uppercase tracking-wide text-[#918B82]";

const tdClass =
  "px-5 py-3.5 text-[13px] text-[#292724]";

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function UserWalletTable({
  transactions,
  purchases = [],
}: Props) {
  // Match Google Play purchases to their
  // corresponding wallet transactions.

  const purchaseMap = new Map(
    purchases
      .filter((item) => item.walletTransactionId)
      .map((item) => [
        item.walletTransactionId,
        item,
      ]),
  );

  // ========================================
  // EMPTY STATE
  // ========================================

  if (!transactions.length) {
    return (
      <div className="flex flex-col items-center justify-center px-5 py-16 text-center">

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F4F1EB]">
          <Wallet
            size={22}
            className="text-[#918B82]"
          />
        </div>

        <h4 className="mt-3 text-[14px] font-bold text-[#292724]">
          No transactions found
        </h4>

        <p className="mt-1 text-[12px] text-[#918B82]">
          No wallet transactions are available.
        </p>

      </div>
    );
  }

  return (
    <div className="overflow-x-auto">

      <table className="w-full min-w-[950px] border-collapse text-left">

        {/* =================================
            TABLE HEAD
        ================================= */}

        <thead className="border-b border-[#E6E0D8] bg-[#F4F1EB]">

          <tr>
            <th className={`${thClass} w-[16%]`}>
              Transaction
            </th>

            <th className={`${thClass} w-[32%]`}>
              Detail
            </th>

            <th className={`${thClass} w-[16%]`}>
              Method
            </th>

            <th className={`${thClass} w-[14%]`}>
              Date & Time
            </th>

            <th className={`${thClass} w-[12%]`}>
              Amount
            </th>

            <th className={`${thClass} w-[10%]`}>
              Status
            </th>
          </tr>

        </thead>

        {/* =================================
            TABLE BODY
        ================================= */}

        <tbody>

          {transactions.map((item) => {
            const status =
              getWalletStatus(item.status);

            const direction =
              getWalletAmountDirection(item);

            const date =
              formatWalletDateTime(item.createdAt);

            const purchase =
              purchaseMap.get(item.id);

            const paymentMethod =
              item.paymentMethod ??
              purchase?.paymentMethod;

            const paymentReference =
              item.paymentReference ??
              purchase?.orderId;

            const reference =
              paymentReference ??
              item.referenceId ??
              item.id;

            const isCredit =
              direction === "CREDIT";

            const isDebit =
              direction === "DEBIT";

            const sign = isCredit
              ? "+"
              : isDebit
                ? "−"
                : "";

            const unit =
              item.unit === "COINS"
                ? "🪙"
                : item.unit === "INR"
                  ? "₹"
                  : "";

            const amountColor = isCredit
              ? "text-[#18AA68]"
              : "text-[#171717]";

            return (
              <tr
                key={item.id}
                className="border-b border-[#E6E0D8] transition-colors last:border-b-0 hover:bg-[#FCFAF7]"
              >

                {/* TRANSACTION */}

                <td className={tdClass}>

                  <p className="text-[13px] font-bold text-[#171717]">
                    {getWalletTransactionLabel(item)}
                  </p>

                  <p
                    title={reference}
                    className="mt-0.5 max-w-[160px] truncate font-mono text-[11px] text-[#918B82]"
                  >
                    {reference}
                  </p>

                </td>

                {/* DETAIL */}

                <td className={tdClass}>

                  <p className="text-[13px] leading-relaxed text-[#918B82]">
                    {item.description ||
                      formatWalletText(item.source)}
                  </p>

                </td>

                {/* PAYMENT METHOD */}

                <td className={tdClass}>

                  <p className="text-[12px] font-semibold text-[#292724]">
                    {paymentMethod === "GOOGLE_PLAY"
                      ? "Google Play"
                      : formatWalletText(paymentMethod)}
                  </p>

                  {paymentReference && (
                    <p
                      title={paymentReference}
                      className="mt-0.5 max-w-[150px] truncate text-[11px] text-[#918B82]"
                    >
                      {paymentReference}
                    </p>
                  )}

                </td>

                {/* DATE AND TIME */}

                <td className={tdClass}>

                  <p className="whitespace-nowrap text-[13px] text-[#918B82]">
                    {date.date}
                  </p>

                  <p className="mt-0.5 whitespace-nowrap text-[11px] text-[#918B82]">
                    {date.time}
                  </p>

                </td>

                {/* AMOUNT */}

                <td className={tdClass}>

                  <span
                    className={`whitespace-nowrap text-[13px] font-bold ${amountColor}`}
                  >
                    {sign}
                    {unit}
                    {formatWalletNumber(
                      Math.abs(item.amount),
                    )}

                    {!unit && item.unit && (
                      <span className="ml-1 text-[10px]">
                        {formatWalletText(item.unit)}
                      </span>
                    )}
                  </span>

                </td>

                {/* STATUS */}

                <td className={tdClass}>

                  <span
                    className={`
                      inline-flex whitespace-nowrap
                      rounded-lg px-2.5 py-1
                      text-[11px] font-bold
                      ${status.className}
                    `}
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
  );
}