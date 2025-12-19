import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Globe } from 'lucide-react';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-0.5 bg-white/10 rounded-full p-0.5">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setLanguage('de');
        }}
        className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer select-none ${
          language === 'de'
            ? 'bg-white text-black'
            : 'text-white/70 hover:text-white'
        }`}
      >
        DE
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setLanguage('en');
        }}
        className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer select-none ${
          language === 'en'
            ? 'bg-white text-black'
            : 'text-white/70 hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageSwitcher;
