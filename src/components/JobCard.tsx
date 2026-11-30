import React from 'react';
import { Job } from '@/data/jobData';
import { Check } from 'lucide-react';

interface JobCardProps {
  job: Job;
  isActive: boolean;
  onSwipe: (direction: 'left' | 'right') => void;
  swipeDirection?: 'left' | 'right' | null;
}

const JobCard: React.FC<JobCardProps> = ({ job, isActive, onSwipe, swipeDirection }) => {
  const getGradientClass = (color: string) => {
    switch (color) {
      case 'purple':
        return 'bg-gradient-to-br from-purple-dark to-purple';
      case 'blue':
        return 'bg-gradient-to-br from-blue-dark to-blue';
      case 'green':
        return 'bg-gradient-to-br from-green-dark to-green';
      case 'orange':
        return 'bg-gradient-to-br from-orange-dark to-orange';
      default:
        return 'bg-gradient-to-br from-purple-dark to-purple';
    }
  };

  const cardClasses = `
    absolute inset-0 w-full h-full rounded-2xl shadow-2xl cursor-grab active:cursor-grabbing
    transition-all duration-300 transform-gpu
    ${isActive ? 'z-10 scale-100' : 'z-0 scale-95 opacity-80'}
    ${swipeDirection === 'left' ? 'animate-swipe-left' : ''}
    ${swipeDirection === 'right' ? 'animate-swipe-right' : ''}
    ${!swipeDirection && isActive ? 'animate-card-enter' : ''}
  `;

  return (
    <div className={cardClasses}>
      {/* Header with gradient background */}
      <div className={`${getGradientClass(job.color)} p-6 rounded-t-2xl text-white`}>
        <div className="flex items-center justify-between mb-4">
          <div className="text-4xl">{job.logo}</div>
          <div className="text-right">
            <div className="text-sm opacity-90">{job.location}</div>
            <div className="text-lg font-semibold">{job.salary}</div>
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-bold mb-1">{job.role}</h3>
          <p className="text-lg opacity-90">{job.company}</p>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white p-6 rounded-b-2xl h-full overflow-y-auto">
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-foreground mb-2">About the Role</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{job.description}</p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-2">Requirements</h4>
            <ul className="space-y-1">
              {job.requirements.slice(0, 3).map((req, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-center">
                  <Check className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                  {req}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-2">Benefits</h4>
            <div className="flex flex-wrap gap-2">
              {job.benefits.map((benefit, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                >
                  {benefit}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Swipe indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-8">
          <button
            onClick={() => onSwipe('left')}
            className="w-16 h-16 bg-red-500 text-white rounded-full flex items-center justify-center text-2xl shadow-lg transition-all duration-300 hover:bg-red-600 hover:scale-110 hover:shadow-xl active:scale-95"
            style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            aria-label="Reject job"
          >
           
          </button>
          <button
            onClick={() => onSwipe('right')}
            className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center text-2xl shadow-lg transition-all duration-300 hover:bg-green-600 hover:scale-110 hover:shadow-xl active:scale-95"
            style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            aria-label="Accept job"
          >
           
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;