import type { TourCardProps } from "../../../types/tour-card";
import {
  FaRegClock,
  FaRegStar,
  FaStar,
  FaStarHalfAlt,
} from "react-icons/fa";

const TourCard = ({
  image,
  title,
  duration,
  rating,
  reviewCount,
  originalPrice,
  price,
  badge,
}: TourCardProps) => {
  return (
    <article className="flex cursor-pointer flex-col bg-white">
      <div className="relative aspect-[7/5] w-full">
        <img src={image} alt={title} className="h-full w-full object-cover" />
        {badge && (
          <span className="absolute bottom-[-20px] left-8 z-10 bg-[#ffa11a] px-5 py-2 text-base font-bold text-white">
            {badge}
          </span>
        )}
      </div>
      <div className="px-5 pb-8 pt-9 lg:px-9">
        <h3 className="mb-7 text-xl font-extrabold uppercase leading-tight tracking-[1px] text-[#242424]">
          {title}
        </h3>
        <div className="mb-5 flex items-center gap-3">
          <FaRegClock aria-hidden="true" className="shrink-0 text-2xl text-[#234076]" />
          <span className="text-lg text-[#687D8E]">{duration}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <div
            role="img"
            aria-label={`${rating} out of 5 stars`}
            className="flex shrink-0 items-center gap-1"
          >
            {Array.from({ length: 5 }, (_, index) => {
              const starRating = rating - index;
              const StarIcon =
                starRating >= 1
                  ? FaStar
                  : starRating >= 0.5
                    ? FaStarHalfAlt
                    : FaRegStar;

              return (
                <StarIcon
                  key={index}
                  aria-hidden="true"
                  className="text-lg text-[#ffa11a]"
                />
              );
            })}
            <span className="ml-1 text-sm text-[#687D8E]">
              ({reviewCount} {reviewCount === 1 ? "Review" : "Reviews"})
            </span>
          </div>
          <div className="shrink-0 text-right">
            <span className="block text-base text-[#AAAAAA] line-through">
              {originalPrice}
            </span>
            <span className="block text-[28px] font-bold leading-tight text-[#234076]">
              {price}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default TourCard;
