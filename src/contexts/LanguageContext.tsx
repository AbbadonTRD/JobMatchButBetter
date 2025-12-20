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
    'nav.tryDemo': 'Try Demo',
    'nav.joinWaitlist': 'Join Waitlist',
    
    // Hero
    'hero.title': 'Swipe Into Your Dream Apprenticeship',
    'hero.subtitle': 'Match with apprenticeships that fit you perfectly. No more endless applications—just swipe, match, and start your career.',
    
    // Team Section
    'team.title': 'Meet the Team',
    'team.subtitle': 'The passionate Digital Business Developers driving innovation at JobMatch',
    
    // Testimonials
    'testimonial.ilia.quote': "As a Digital Business Developer, I specialize in turning complex ideas into elegant solutions. My secret weapon? A well-timed coffee break and the occasional unconventional brainstorm.",
    'testimonial.ilia.name': 'Ilia Drovossekov',
    'testimonial.ilia.designation': 'Digital Business Developer at Santis Training AG',
    'testimonial.tiago.quote': "We created JobMatch because finding an apprenticeship shouldn't feel like searching for a needle in a haystack. Our mission: making career starts as smooth as a perfect espresso.",
    'testimonial.tiago.name': 'Tiago Cevallos de Carvalho',
    'testimonial.tiago.designation': 'Digital Business Developer at Swisscom (Schweiz) AG',
    'testimonial.niam.quote': "I believe the best user experiences are the ones that feel invisible. When technology just works, that's when the magic happens. Also, I'm great at pretending to understand complex algorithms.",
    'testimonial.niam.name': 'Niam Würth',
    'testimonial.niam.designation': 'Digital Business Developer at Yousty AG',
    
    // Products Section
    'products.header1': "We've built the",
    'products.header2': 'smartest apprenticeship matching',
    'products.header3': 'platform – so you can',
    'products.header4': 'find your dream role faster',
    'products.header5': 'with',
    'products.header6': 'less effort',
    'products.smartMatching': 'Smart Matching',
    'products.smartMatchingDesc': 'AI-powered apprenticeship recommendations based on your skills and interests',
    'products.startSwiping': 'Start swiping',
    'products.instantApply': 'Instant Apply',
    'products.instantApplyDesc': 'Swipe right to apply instantly—no cover letters required',
    'products.seeHow': 'See how it works',
    'products.realTimeUpdates': 'Real-Time Updates',
    'products.realTimeUpdatesDesc': 'Get notified instantly when companies view your profile',
    'products.getNotified': 'Get notified',
    'products.profileBoost': 'Profile Boost',
    'products.profileBoostDesc': 'Stand out with AI-optimized profiles and highlight your strengths',
    'products.boostProfile': 'Boost your profile',
    
    // Loading states
    'loading.settingUp': 'Setting up notifications...',
    'loading.connecting': 'Connecting to your profile...',
    'loading.syncing': 'Syncing with partner companies...',
    'loading.enabling': 'Enabling real-time alerts...',
    'loading.done': "You're all set!",
    
    // Innovation Section
    'innovation.title': 'Apprenticeship search, reimagined',
    'innovation.description': "Discover the full concept behind JobMatch—from project goals and target audience analysis to our innovative matching algorithm and implementation roadmap. Click 'Learn more' to view our complete project proposal document.",
    'innovation.learnMore': 'Learn more',
    
    // Governance Section
    'governance.title': 'Join Our Community',
    'governance.description': 'Connect with thousands of apprentices and training companies in our vibrant community. Share your experiences on Slack, discuss career tips in our Forum, and participate in community events to expand your professional network.',
    'governance.slack': 'Slack',
    'governance.careerTips': 'Career Tips',
    'governance.events': 'Events',
    
    // Features Section
    'features.label': 'FEATURES',
    'features.title': 'Powerful Features',
    'features.swipeToExplore': 'Swipe the cards to explore',
    'features.smartMatching': 'Smart Apprenticeship Matching',
    'features.smartMatchingDesc': 'Our AI analyzes your skills, interests, and preferences to show you the most relevant apprenticeship opportunities with match percentages.',
    'features.getStarted': 'Get Started',
    'features.instantApply': 'Instant Applications',
    'features.instantApplyDesc': 'When you match with an apprenticeship, your tailored resume is automatically sent to the employer. No more manual applications or cover letters.',
    'features.applicationSent': 'Application Sent!',
    'features.resumeSent': 'Your resume has been sent to',
    'features.viewStatus': 'View Status',
    'features.applicationStatus': 'Application Status',
    'features.underReview': 'Your application for Yousty. is currently under review.',
    'features.submitted': 'Submitted:',
    'features.justNow': 'Just now',
    'features.viewed': 'Viewed:',
    'features.pending': 'Pending',
    'features.interview': 'Interview:',
    'features.notYet': 'Not yet',
    'features.close': 'Close',
    'features.realTime': 'Real-time Notifications',
    'features.realTimeDesc': 'Stay updated with instant notifications about new apprenticeship matches, application status updates, and interview requests.',
    
    // Metrics Section
    'metrics.howItWorks': 'How it works',
    'metrics.title': 'The smartest way to find your perfect match',
    'metrics.description': 'Advanced AI meets intuitive design to connect apprentices with opportunities',
    
    // Waitlist Section
    'waitlist.title': 'Join the Waitlist',
    'waitlist.description': 'Be among the first to experience the future of apprenticeship matching. Swipe your way to your dream role and get notified when we launch.',
    'waitlist.placeholder': 'your.email@example.com',
    'waitlist.button': 'Join Waitlist',
    'waitlist.joining': 'Joining...',
    'waitlist.noSpam': 'No spam, ever. We respect your inbox.',
    
    // Footer
    'footer.description': 'JobMatch is an open collective of developers, innovators, and career enthusiasts on a mission to help you find your perfect apprenticeship.',
    'footer.about': 'About',
    'footer.team': 'Team',
    'footer.careers': 'Careers',
    'footer.legal': 'Legal',
    'footer.products': 'Products',
    'footer.jobMatching': 'Job Matching',
    'footer.aiRecommendations': 'AI Recommendations',
    'footer.instantApply': 'Instant Apply',
    'footer.help': 'Help',
    'footer.docs': 'Docs',
    'footer.faq': 'FAQ',
    'footer.contact': 'Contact',
    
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
    'documents.projektantragDesc': 'Project proposal and concept documentation',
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
    'netzplan.whatIs': 'What is a Network Plan?',
    'netzplan.description': 'A network plan (Netzplan) visualizes the logical sequence and dependencies of all project tasks. It helps identify the critical path—the longest sequence of dependent tasks that determines the minimum project duration.',
    'netzplan.dependencies': 'Dependencies',
    'netzplan.dependenciesDesc': 'Shows which tasks must be completed before others can start',
    'netzplan.criticalPath': 'Critical Path',
    'netzplan.criticalPathDesc': 'Highlights tasks that directly impact the project deadline',
    'netzplan.milestones': 'Milestones',
    'netzplan.milestonesDesc': 'Key checkpoints marking important project phases',
  },
  de: {
    // Navigation
    'nav.tryDemo': 'Demo testen',
    'nav.joinWaitlist': 'Warteliste',
    
    // Hero
    'hero.title': 'Swipe dich zu deiner Traumlehrstelle',
    'hero.subtitle': 'Finde Lehrstellen, die perfekt zu dir passen. Keine endlosen Bewerbungen mehr—einfach swipen, matchen und deine Karriere starten.',
    
    // Team Section
    'team.title': 'Unser Team',
    'team.subtitle': 'Die leidenschaftlichen Digital Business Developer, die Innovation bei JobMatch vorantreiben',
    
    // Testimonials
    'testimonial.ilia.quote': "Als Digital Business Developer verwandle ich komplexe Ideen in elegante Lösungen. Meine Geheimwaffe? Eine gut getimte Kaffeepause und das gelegentliche unkonventionelle Brainstorming.",
    'testimonial.ilia.name': 'Ilia Drovossekov',
    'testimonial.ilia.designation': 'Digital Business Developer bei Santis Training AG',
    'testimonial.tiago.quote': "Wir haben JobMatch entwickelt, weil Lehrstellensuche sich nicht wie die Suche nach der Nadel im Heuhaufen anfühlen sollte. Unsere Mission: Karrierestarts so smooth wie ein perfekter Espresso.",
    'testimonial.tiago.name': 'Tiago Cevallos de Carvalho',
    'testimonial.tiago.designation': 'Digital Business Developer bei Swisscom (Schweiz) AG',
    'testimonial.niam.quote': "Ich glaube, die besten Nutzererlebnisse sind die, die sich unsichtbar anfühlen. Wenn Technologie einfach funktioniert, passiert die Magie. Ausserdem bin ich grossartig darin, so zu tun, als würde ich komplexe Algorithmen verstehen.",
    'testimonial.niam.name': 'Niam Würth',
    'testimonial.niam.designation': 'Digital Business Developer bei Yousty AG',
    
    // Products Section
    'products.header1': 'Wir haben die',
    'products.header2': 'intelligenteste Lehrstellenvermittlung',
    'products.header3': 'entwickelt – damit du',
    'products.header4': 'schneller deine Traumstelle findest',
    'products.header5': 'mit',
    'products.header6': 'weniger Aufwand',
    'products.smartMatching': 'Intelligentes Matching',
    'products.smartMatchingDesc': 'KI-gestützte Lehrstellenempfehlungen basierend auf deinen Fähigkeiten und Interessen',
    'products.startSwiping': 'Jetzt swipen',
    'products.instantApply': 'Sofort Bewerben',
    'products.instantApplyDesc': 'Swipe nach rechts und bewirb dich sofort—kein Anschreiben nötig',
    'products.seeHow': 'So funktioniert\'s',
    'products.realTimeUpdates': 'Echtzeit-Updates',
    'products.realTimeUpdatesDesc': 'Werde sofort benachrichtigt, wenn Unternehmen dein Profil ansehen',
    'products.getNotified': 'Benachrichtigt werden',
    'products.profileBoost': 'Profil-Boost',
    'products.profileBoostDesc': 'Hebe dich mit KI-optimierten Profilen ab und zeige deine Stärken',
    'products.boostProfile': 'Profil verbessern',
    
    // Loading states
    'loading.settingUp': 'Benachrichtigungen werden eingerichtet...',
    'loading.connecting': 'Verbindung zu deinem Profil...',
    'loading.syncing': 'Synchronisierung mit Partnerunternehmen...',
    'loading.enabling': 'Echtzeit-Benachrichtigungen aktivieren...',
    'loading.done': 'Alles bereit!',
    
    // Innovation Section
    'innovation.title': 'Lehrstellensuche, neu gedacht',
    'innovation.description': "Entdecke das vollständige Konzept hinter JobMatch—von Projektzielen und Zielgruppenanalyse bis hin zu unserem innovativen Matching-Algorithmus und Implementierungsplan. Klicke auf 'Mehr erfahren', um unseren kompletten Projektantrag einzusehen.",
    'innovation.learnMore': 'Mehr erfahren',
    
    // Governance Section
    'governance.title': 'Tritt unserer Community bei',
    'governance.description': 'Verbinde dich mit tausenden Lehrlingen und Ausbildungsbetrieben in unserer lebendigen Community. Teile deine Erfahrungen auf Slack, diskutiere Karrieretipps in unserem Forum und nimm an Community-Events teil, um dein berufliches Netzwerk zu erweitern.',
    'governance.slack': 'Slack',
    'governance.careerTips': 'Karrieretipps',
    'governance.events': 'Events',
    
    // Features Section
    'features.label': 'FUNKTIONEN',
    'features.title': 'Leistungsstarke Funktionen',
    'features.swipeToExplore': 'Swipe die Karten zum Erkunden',
    'features.smartMatching': 'Intelligentes Lehrstellen-Matching',
    'features.smartMatchingDesc': 'Unsere KI analysiert deine Fähigkeiten, Interessen und Präferenzen, um dir die relevantesten Lehrstellenangebote mit Match-Prozentsätzen zu zeigen.',
    'features.getStarted': 'Jetzt starten',
    'features.instantApply': 'Sofortige Bewerbungen',
    'features.instantApplyDesc': 'Wenn du mit einer Lehrstelle matchst, wird dein angepasster Lebenslauf automatisch an den Arbeitgeber gesendet. Keine manuellen Bewerbungen oder Anschreiben mehr.',
    'features.applicationSent': 'Bewerbung gesendet!',
    'features.resumeSent': 'Dein Lebenslauf wurde gesendet an',
    'features.viewStatus': 'Status anzeigen',
    'features.applicationStatus': 'Bewerbungsstatus',
    'features.underReview': 'Deine Bewerbung bei Yousty. wird derzeit geprüft.',
    'features.submitted': 'Eingereicht:',
    'features.justNow': 'Gerade eben',
    'features.viewed': 'Angesehen:',
    'features.pending': 'Ausstehend',
    'features.interview': 'Interview:',
    'features.notYet': 'Noch nicht',
    'features.close': 'Schließen',
    'features.realTime': 'Echtzeit-Benachrichtigungen',
    'features.realTimeDesc': 'Bleibe mit sofortigen Benachrichtigungen über neue Lehrstellen-Matches, Bewerbungsstatus-Updates und Interview-Anfragen auf dem Laufenden.',
    
    // Metrics Section
    'metrics.howItWorks': 'So funktioniert\'s',
    'metrics.title': 'Der smarteste Weg zu deinem perfekten Match',
    'metrics.description': 'Fortschrittliche KI trifft auf intuitives Design, um Lehrlinge mit Möglichkeiten zu verbinden',
    
    // Waitlist Section
    'waitlist.title': 'Tritt der Warteliste bei',
    'waitlist.description': 'Sei unter den Ersten, die die Zukunft der Lehrstellenvermittlung erleben. Swipe dich zu deiner Traumstelle und werde benachrichtigt, wenn wir starten.',
    'waitlist.placeholder': 'deine.email@beispiel.com',
    'waitlist.button': 'Zur Warteliste',
    'waitlist.joining': 'Wird hinzugefügt...',
    'waitlist.noSpam': 'Kein Spam, niemals. Wir respektieren dein Postfach.',
    
    // Footer
    'footer.description': 'JobMatch ist ein offenes Kollektiv aus Entwicklern, Innovatoren und Karriere-Enthusiasten mit der Mission, dir zu helfen, deine perfekte Lehrstelle zu finden.',
    'footer.about': 'Über uns',
    'footer.team': 'Team',
    'footer.careers': 'Karriere',
    'footer.legal': 'Rechtliches',
    'footer.products': 'Produkte',
    'footer.jobMatching': 'Job-Matching',
    'footer.aiRecommendations': 'KI-Empfehlungen',
    'footer.instantApply': 'Sofort Bewerben',
    'footer.help': 'Hilfe',
    'footer.docs': 'Dokumentation',
    'footer.faq': 'FAQ',
    'footer.contact': 'Kontakt',
    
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
    'documents.projektantragDesc': 'Projektantrag und Konzeptdokumentation',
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
    'netzplan.whatIs': 'Was ist ein Netzplan?',
    'netzplan.description': 'Ein Netzplan visualisiert die logische Abfolge und Abhängigkeiten aller Projektaufgaben. Er hilft dabei, den kritischen Pfad zu identifizieren—die längste Sequenz abhängiger Aufgaben, die die minimale Projektdauer bestimmt.',
    'netzplan.dependencies': 'Abhängigkeiten',
    'netzplan.dependenciesDesc': 'Zeigt welche Aufgaben abgeschlossen sein müssen, bevor andere starten können',
    'netzplan.criticalPath': 'Kritischer Pfad',
    'netzplan.criticalPathDesc': 'Hebt Aufgaben hervor, die direkt die Projektfrist beeinflussen',
    'netzplan.milestones': 'Meilensteine',
    'netzplan.milestonesDesc': 'Wichtige Kontrollpunkte, die bedeutende Projektphasen markieren',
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
