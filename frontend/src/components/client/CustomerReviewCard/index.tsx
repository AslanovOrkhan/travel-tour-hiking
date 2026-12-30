import type { CustomerReviewCardProps } from "../../../types/customer-review-card";
import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";
import { RiDoubleQuotesL } from "react-icons/ri";

const CustomerReviewCard = ({
  quote,
  name,
  role,
  rating,
  avatar,
}: CustomerReviewCardProps) => {
  return (
    <article className="flex h-full min-h-[370px] flex-col items-start justify-between gap-5 bg-white px-8 py-10">
      <RiDoubleQuotesL aria-hidden="true" className="text-4xl text-[#193555]" />
      <p className="text-start italic leading-6 text-[#71869B]">{quote}</p>
      <div className="flex items-center gap-5">
        <div className="h-13 w-13 shrink-0 overflow-hidden rounded-full">
          {avatar && (
            <img
              src={avatar}
              alt=""
              className="h-full w-full object-cover"
            />
          )}
        </div>
        <div className="flex flex-col items-start gap-1">
          <h6 className="text-lg font-semibold text-[#193555]">{name}</h6>
          <div
            role="img"
            aria-label={`${rating} out of 5 stars`}
            className="flex items-center"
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
                  className="text-sm text-[#ffa11a]"
                />
              );
            })}
          </div>
          <span className="text-base italic text-[#71869B]">{role}</span>
        </div>
      </div>
    </article>
  );
};

export default CustomerReviewCard;
