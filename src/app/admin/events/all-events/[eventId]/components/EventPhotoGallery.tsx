"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import { Photo } from "./EventDetailsUI";

interface Props {
  photos: string[];
  title?: string | null;
  initialIndex?: number;
  onClose: () => void;
}

export default function EventPhotoGallery({
  photos,
  title,
  initialIndex = 0,
  onClose,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [active, setActive] = useState(
    Math.max(0, Math.min(initialIndex, photos.length - 1)),
  );

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);

  function move(direction: number) {
    if (!photos.length) return;

    setActive((previous) =>
      (previous + direction + photos.length) % photos.length,
    );
  }

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
      className="fixed inset-0 m-auto h-[90vh] w-[95vw] max-w-5xl overflow-hidden rounded-2xl bg-[#181818] text-white backdrop:bg-black/80"
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between gap-3 border-b border-white/10 p-4">
          <div>
            <h2 className="font-semibold">
              {title || "Event photos"}
            </h2>

            <p className="text-xs text-gray-400">
              {photos.length ? active + 1 : 0} of {photos.length}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="rounded-full bg-white/10 p-2"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="relative min-h-0 flex-1">
          <Photo
            src={photos[active]}
            alt={title}
            className="h-full w-full !object-contain"
          />

          {photos.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => move(-1)}
                className="absolute left-3 top-1/2 rounded-full bg-black/60 p-3"
              >
                <ChevronLeft />
              </button>

              <button
                type="button"
                aria-label="Next image"
                onClick={() => move(1)}
                className="absolute right-3 top-1/2 rounded-full bg-black/60 p-3"
              >
                <ChevronRight />
              </button>
            </>
          )}
        </div>

        <div className="flex shrink-0 gap-2 overflow-x-auto p-4">
          {photos.map((photo, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Select image ${index + 1}`}
              onClick={() => setActive(index)}
              className={`shrink-0 overflow-hidden rounded-lg border-2 ${
                active === index
                  ? "border-[#e83e68]"
                  : "border-transparent"
              }`}
            >
              <Photo
                src={photo}
                alt={`Photo ${index + 1}`}
                className="h-16 w-24"
              />
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}