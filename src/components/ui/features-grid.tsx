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
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
      className="flex flex-col p-8 rounded-2xl relative group/feature transition-all hover:scale-105"
      style={{ 
        backgroundColor: '#18193b',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}
    >
      <div className="mb-4 relative z-10 text-white/80">
        {icon}
      </div>
      <div className="text-xl font-bold mb-3 relative z-10">
        <span className="transition duration-200 inline-block text-white">
          {title}
        </span>
      </div>
      <p className="text-sm text-white/70 relative z-10">
        {description}
      </p>
    </div>
  );
};
