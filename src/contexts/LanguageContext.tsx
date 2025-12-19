import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'de';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.features': 'Features',
    'nav.howItWorks': 'How It Works',
    'nav.projectStructure': 'Project Structure',
    'nav.waitlist': 'Join Waitlist',
    'nav.tryDemo': 'Try Demo',
    
    // Hero
    'hero.title': 'Swipe Into Your Dream Apprenticeship',
    'hero.subtitle': 'Match with apprenticeships that fit you perfectly. No more endless applications—just swipe, match, and start your career.',
    
    // Team Section
    'team.title': 'Meet the Team',
    'team.subtitle': 'The passionate Digital Business Developers driving innovation at JobMatch',
    
    // Project Structure Page
    'projectStructure.title': 'Project Overview',
    'projectStructure.subtitle': 'JobMatch-App • All Project Documents',
    
    // Tabs
    'tabs.structure': 'Project Structure Plan',
    'tabs.netzplan': 'Network Plan',
    'tabs.gantt': 'Gantt Chart',
    'tabs.documents': 'Documents',
    
    // Gantt
    'gantt.title': 'Gantt Chart',
    'gantt.downloadExcel': 'Download Excel',
    'gantt.workPackage': 'Work Package / Milestones',
    'gantt.responsible': 'Responsible',
    'gantt.progress': 'Progress',
    'gantt.start': 'Start',
    'gantt.endDate': 'End Date',
    'gantt.milestone': 'Milestone',
    'gantt.resizeHint': 'Drag column and row borders to resize',
    
    // Documents
    'documents.title': 'All Project Documents',
    'documents.subtitle': 'Click to download or view',
    'documents.download': 'Download',
    'documents.view': 'View',
    'documents.enlarge': 'Enlarge',
    'documents.structurePlanDesc': 'Visual representation of the project structure',
    'documents.statusReportDesc': 'Current project status report',
    'documents.ganttChartDesc': 'Gantt chart as Excel file',
    'documents.taskListDesc': 'List of all work packages',
    'documents.networkPlanDesc': 'Network plan as Visio file',
    
    // Structure Plan
    'structure.title': 'Project Structure Plan',
    'structure.clickToEnlarge': 'Click to enlarge',
    'structure.close': 'Close',
    'structure.legend': 'Legend (Categories)',
    'structure.database': 'Database',
    'structure.backend': 'Backend',
    'structure.dataCollection': 'Data Collection',
    'structure.uiDesign': 'UI/Design',
    'structure.team': 'Team',
    'structure.tasks': 'tasks',
    'structure.days': 'days',
    
    // Netzplan
    'netzplan.title': 'Network Plan',
    'netzplan.clickToEnlarge': 'Click to enlarge',
  },
  de: {
    // Navigation
    'nav.home': 'Startseite',
    'nav.features': 'Funktionen',
    'nav.howItWorks': 'So funktioniert\'s',
    'nav.projectStructure': 'Projektstruktur',
    'nav.waitlist': 'Warteliste',
    'nav.tryDemo': 'Demo testen',
    
    // Hero
    'hero.title': 'Swipe dich zu deiner Traumlehrstelle',
    'hero.subtitle': 'Finde Lehrstellen, die perfekt zu dir passen. Keine endlosen Bewerbungen mehr—einfach swipen, matchen und deine Karriere starten.',
    
    // Team Section
    'team.title': 'Unser Team',
    'team.subtitle': 'Die leidenschaftlichen Digital Business Developer, die Innovation bei JobMatch vorantreiben',
    
    // Project Structure Page
    'projectStructure.title': 'Projektübersicht',
    'projectStructure.subtitle': 'JobMatch-App • Alle Projektunterlagen',
    
    // Tabs
    'tabs.structure': 'Projektstrukturplan',
    'tabs.netzplan': 'Netzplan',
    'tabs.gantt': 'Gantt-Diagramm',
    'tabs.documents': 'Dokumente',
    
    // Gantt
    'gantt.title': 'Gantt-Diagramm',
    'gantt.downloadExcel': 'Excel herunterladen',
    'gantt.workPackage': 'Arbeitspaket / Meilensteine',
    'gantt.responsible': 'Zuständig',
    'gantt.progress': 'Fortschritt',
    'gantt.start': 'Start',
    'gantt.endDate': 'Enddatum',
    'gantt.milestone': 'Meilenstein',
    'gantt.resizeHint': 'Spalten- und Zeilenränder ziehen zum Anpassen',
    
    // Documents
    'documents.title': 'Alle Projektdokumente',
    'documents.subtitle': 'Klicken zum Herunterladen oder Anzeigen',
    'documents.download': 'Herunterladen',
    'documents.view': 'Anzeigen',
    'documents.enlarge': 'Vergrößern',
    'documents.structurePlanDesc': 'Visuelle Darstellung der Projektstruktur',
    'documents.statusReportDesc': 'Aktueller Projektstatusbericht',
    'documents.ganttChartDesc': 'Gantt-Diagramm als Excel-Datei',
    'documents.taskListDesc': 'Liste aller Arbeitspakete',
    'documents.networkPlanDesc': 'Netzplan als Visio-Datei',
    
    // Structure Plan
    'structure.title': 'Projektstrukturplan',
    'structure.clickToEnlarge': 'Klicken zum Vergrößern',
    'structure.close': 'Schließen',
    'structure.legend': 'Legende (Kategorien)',
    'structure.database': 'Datenbank',
    'structure.backend': 'Backend',
    'structure.dataCollection': 'Datensammlung',
    'structure.uiDesign': 'UI/Design',
    'structure.team': 'Team',
    'structure.tasks': 'Aufgaben',
    'structure.days': 'Tage',
    
    // Netzplan
    'netzplan.title': 'Netzplan',
    'netzplan.clickToEnlarge': 'Klicken zum Vergrößern',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'de';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
