import React, { useState, useEffect } from 'react';
import { jobData } from '@/data/jobData';
import JobCard from './JobCard';
import MatchModal from './MatchModal';
import { Heart, X, PartyPopper } from 'lucide-react';

const SwipeDemo: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);
  const [showMatch, setShowMatch] = useState(false);
  const [matches, setMatches] = useState<string[]>([]);
  const [isResetting, setIsResetting] = useState(false);

  const currentJob = jobData[currentIndex];
  const hasMoreCards = currentIndex < jobData.length;

  const handleSwipe = (direction: 'left' | 'right') => {
    if (!hasMoreCards || swipeDirection) return;

    setSwipeDirection(direction);

    // Simulate match (30% chance on right swipe)
    if (direction === 'right' && Math.random() > 0.7) {
      setMatches(prev => [...prev, currentJob.id]);
      setTimeout(() => setShowMatch(true), 300);
    }

    setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
      setSwipeDirection(null);
    }, 600);
  };

  const resetDemo = () => {
    setIsResetting(true);
    setTimeout(() => {
      setCurrentIndex(0);
      setMatches([]);
      setSwipeDirection(null);
      setShowMatch(false);
      setIsResetting(false);
    }, 300);
  };

  const closeMatch = () => {
    setShowMatch(false);
  };

  return (
    <div className="max-w-md mx-auto">
      {/* Card Stack Container */}
      <div className="relative h-[600px] mb-6">
        {!hasMoreCards ? (
          // End of cards
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-8 bg-white rounded-2xl shadow-xl">
              <div className="mb-4 flex justify-center"><PartyPopper className="w-14 h-14 text-pink-500" /></div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Demo Complete!
              </h3>
              <p className="text-muted-foreground mb-6">
                You've swiped through all available jobs.
                {matches.length > 0 && ` You got ${matches.length} match${matches.length > 1 ? 'es' : ''}!`}
              </p>
              <button
                onClick={resetDemo}
                className="px-6 py-3 bg-gradient-to-r from-purple-dark to-purple text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Try Again
              </button>
            </div>
          </div>
        ) : (
          // Stack of cards (show current and next)
          <>
            {/* Next card (background) */}
            {currentIndex + 1 < jobData.length && (
              <JobCard
                key={`next-${jobData[currentIndex + 1].id}`}
                job={jobData[currentIndex + 1]}
                isActive={false}
                onSwipe={() => {}}
              />
            )}
            
            {/* Current card */}
            <JobCard
              key={`current-${currentJob.id}`}
              job={currentJob}
              isActive={true}
              onSwipe={handleSwipe}
              swipeDirection={swipeDirection}
            />
          </>
        )}
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm text-muted-foreground">
          {hasMoreCards ? `${currentIndex + 1} of ${jobData.length}` : 'Complete'}
        </div>
        <div className="flex space-x-1">
          {jobData.map((_, index) => (
            <div
              key={index}
              className={`h-2 w-8 rounded-full transition-colors ${
                index < currentIndex
                  ? 'bg-green-500'
                  : index === currentIndex
                  ? 'bg-blue-500'
                  : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground mb-2">
          Swipe right to show interest, left to pass
        </p>
        <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
          <div className="flex items-center">
            <X className="w-4 h-4 text-red-500 mr-1" />
            Not interested
          </div>
          <div className="flex items-center">
            <Heart className="w-4 h-4 text-green-500 mr-1" />
            Interested
          </div>
        </div>
      </div>

      {/* Match Modal */}
      {showMatch && currentJob && (
        <MatchModal
          job={currentJob}
          onClose={closeMatch}
        />
      )}
    </div>
  );
};

export default SwipeDemo;