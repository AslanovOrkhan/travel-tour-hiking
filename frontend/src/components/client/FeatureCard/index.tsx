import type { FeatureCardProps } from "../../../types/feature-card";

const FeatureCard = ({ title, description, icon }: FeatureCardProps) => {
  return (
    <article className="flex flex-col items-center text-center">
      <div
        aria-hidden="true"
        className="mb-8 flex h-20 w-20 items-center justify-center"
      >
        {icon}
      </div>
      <h3 className="mb-6 text-2xl font-bold uppercase tracking-[2px] text-[#1F3B5A]">
        {title}
      </h3>
      <p className="text-xl leading-8 text-[#71869B]">{description}</p>
    </article>
  );
};

export default FeatureCard;
