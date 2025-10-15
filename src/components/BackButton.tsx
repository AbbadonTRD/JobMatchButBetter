import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  to?: string;
  label?: string;
  variant?: 'light' | 'dark';
}

const BackButton: React.FC<BackButtonProps> = ({ 
  to = '/', 
  label = 'Back to Home',
  variant = 'dark'
}) => {
  const navigate = useNavigate();

  const buttonClasses = variant === 'light' 
    ? 'text-white/70 hover:text-white'
    : 'text-gray-800/70 hover:text-gray-800';

  return (
    <div className="fixed top-6 left-6 z-50">
      <button
        onClick={() => navigate(to)}
        className={`flex items-center gap-2 transition-colors ${buttonClasses}`}
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="text-sm font-medium">{label}</span>
      </button>
    </div>
  );
};

export default BackButton;
