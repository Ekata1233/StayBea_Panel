"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  X,
  AlertTriangle,
  Loader2,
} from "lucide-react";

interface Props {
  onClose: () => void;
  onConfirm: (reason: string) => Promise<boolean>;
  loading: boolean;
}

export default function EventRejectModal({
  onClose,
  onConfirm,
  loading,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);

  async function handleSubmit() {
    if (loading) return;

    if (!reason.trim()) {
      setError("Please enter a rejection reason.");
      return;
    }

    setError("");

    const success = await onConfirm(reason.trim());

    if (success) {
      onClose();
    } else {
      setError("Unable to reject the event. Please try again.");
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();

        if (!loading) onClose();
      }}
      className="fixed inset-0 m-auto w-[calc(100%-32px)] max-w-lg rounded-2xl bg-white p-6 text-[#181818] shadow-2xl backdrop:bg-black/50"
    >
      <div className="flex items-start justify-between">
        <div className="rounded-xl bg-red-50 p-3 text-red-600">
          <AlertTriangle className="h-6 w-6" />
        </div>

        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          aria-label="Close rejection modal"
          className="rounded-full p-2 text-gray-500"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <h2 className="mt-4 text-xl font-bold">
        Reject this event?
      </h2>

      <p className="mt-2 text-sm leading-relaxed text-gray-500">
        Provide a clear reason so the organiser knows which
        details need to be corrected before resubmission.
      </p>

      <label
        htmlFor="rejectionReason"
        className="mt-5 block text-sm font-semibold"
      >
        Rejection reason *
      </label>

      <textarea
        id="rejectionReason"
        value={reason}
        disabled={loading}
        onChange={(event) => {
          setReason(event.target.value);
          setError("");
        }}
        placeholder="Enter the reason for rejecting this event..."
        rows={5}
        className="mt-2 w-full resize-y rounded-xl border border-[#e8e3de] bg-white p-3 text-sm outline-none focus:border-[#e83e68]"
      />

      {error && (
        <p role="alert" className="mt-2 text-xs text-red-600">
          {error}
        </p>
      )}

      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          className="rounded-xl border px-5 py-3 text-sm font-semibold"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={() => void handleSubmit()}
          disabled={loading || !reason.trim()}
          className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
        >
          {loading && (
            <Loader2 className="h-4 w-4 animate-spin" />
          )}

          Reject Event
        </button>
      </div>
    </dialog>
  );
}