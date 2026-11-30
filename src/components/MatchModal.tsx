import React from 'react';
import { Job } from '@/data/jobData';
import { PartyPopper } from 'lucide-react';

interface MatchModalProps {
  job: Job;
  onClose: () => void;
}

const MatchModal: React.FC<MatchModalProps> = ({ job, onClose }) => {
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

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-match-celebration">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="mb-4 flex justify-center animate-float"><PartyPopper className="w-16 h-16 text-pink-500" /></div>
          <h2 className="text-3xl font-bold text-foreground mb-2">It's a Match!</h2>
          <p className="text-muted-foreground">
            You and {job.company} are interested in each other!
          </p>
        </div>

        {/* Job Summary Card */}
        <div className="mb-6">
          <div className={`${getGradientClass(job.color)} p-4 rounded-xl text-white mb-4`}>
            <div className="flex items-center space-x-3">
              <div className="text-3xl">{job.logo}</div>
              <div>
                <h3 className="font-bold text-lg">{job.role}</h3>
                <p className="opacity-90">{job.company}</p>
                <p className="text-sm opacity-80">{job.location}</p>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-4">
              The next step is to schedule an interview. They'll reach out to you soon!
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            className="w-full py-3 bg-gradient-to-r from-green-dark to-green text-white rounded-lg font-semibold hover:shadow-lg transition-all"
            onClick={onClose}
          >
            View Match Details
          </button>
          <button
            className="w-full py-3 border border-gray-300 text-foreground rounded-lg font-semibold hover:bg-gray-50 transition-all"
            onClick={onClose}
          >
            Continue Swiping
          </button>
        </div>
      </div>
    </div>
  );
};

export default MatchModal;