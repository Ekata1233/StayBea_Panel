import { Star } from "lucide-react";

interface CityPartnerRatingProps {
  rating?: number | null;
}

export default function CityPartnerRating({
  rating,
}: CityPartnerRatingProps) {
  const numericRating =
    Number(rating ?? 0);

  const value = Number.isFinite(numericRating)
    ? Math.max(
        0,
        Math.min(5, numericRating),
      )
    : 0;

  return (
    <div
      className="flex items-center gap-2 whitespace-nowrap"
      aria-label={`${value.toFixed(1)} out of 5 stars`}
    >
      <div className="flex items-center gap-0.5">

        {Array.from(
          { length: 5 },
          (_, index) => {
            const fill = Math.max(
              0,
              Math.min(
                1,
                value - index,
              ),
            );

            return (
              <div
                key={index}
                className="relative h-4 w-4"
              >
                <Star className="h-4 w-4 fill-[#ded9d0] text-[#ded9d0]" />

                <div
                  className="absolute inset-y-0 left-0 overflow-hidden"
                  style={{
                    width: `${fill * 100}%`,
                  }}
                >
                  <Star className="h-4 w-4 max-w-none fill-[#ed9c31] text-[#ed9c31]" />
                </div>
              </div>
            );
          },
        )}

      </div>

      <span className="text-sm font-medium text-[#91897e]">
        {value.toFixed(1)}
      </span>
    </div>
  );
}