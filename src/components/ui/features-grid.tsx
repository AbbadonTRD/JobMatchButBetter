import { cn } from "@/lib/utils";

interface FeatureType {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface FeaturesGridProps {
  features: FeatureType[];
}

export default function FeaturesGrid({ features }: FeaturesGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 relative z-10 py-6 sm:py-10 max-w-7xl mx-auto px-2 sm:px-4">
      {features.map((feature, index) => (
        <Feature key={feature.title} {...feature} index={index} />
      ))}
    </div>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col py-6 sm:py-10 relative group/feature border-neutral-800",
        index === 0 && "md:border-l md:border-r",
        index === 1 && "md:border-r",
        index === 2 && "md:border-r"
      )}
      style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}
    >
      <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-800 to-transparent pointer-events-none" />
      
      <div className="mb-4 relative z-10 px-4 sm:px-6 md:px-10 text-neutral-400">
        {icon}
      </div>
      <div className="text-base sm:text-lg font-bold mb-2 relative z-10 px-4 sm:px-6 md:px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-700 group-hover/feature:bg-blue-500 transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-100">
          {title}
        </span>
      </div>
      <p className="text-sm text-neutral-300 max-w-xs relative z-10 px-4 sm:px-6 md:px-10">
        {description}
      </p>
    </div>
  );
};
