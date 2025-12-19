import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center bg-white/20 rounded-full overflow-hidden">
      <button
        type="button"
        onClick={() => setLanguage('de')}
        className={`px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
          language === 'de'
            ? 'bg-white text-[#21191a]'
            : 'bg-transparent text-white hover:bg-white/10'
        }`}
      >
        DE
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
          language === 'en'
            ? 'bg-white text-[#21191a]'
            : 'bg-transparent text-white hover:bg-white/10'
        }`}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageSwitcher;
