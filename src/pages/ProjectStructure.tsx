import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, Clock, User, LayoutGrid, BarChart3, FolderOpen, ZoomIn, X, GitBranch } from 'lucide-react';
import Navigation from '@/components/Navigation';
import GanttExcelView from '@/components/GanttExcelView';
import DocumentsView from '@/components/DocumentsView';
import { AnimatedTestimonials } from '@/components/ui/animated-testimonials';
import { useLanguage } from '@/contexts/LanguageContext';
import projektstrukturplan from '@/assets/projektstrukturplan.png';
import netzplan from '@/assets/netzplan.png';
import teamIlia from '@/assets/team-ilia.png';
import teamTiago from '@/assets/team-tiago.png';
import teamNiam from '@/assets/team-niam.png';

interface TaskNode {
  id: string;
  name: string;
  duration?: number;
  responsible?: string;
  children?: TaskNode[];
  color: string;
}

const projectData: TaskNode = {
  id: 'root',
  name: 'JobMatch-App',
  color: 'bg-gray-100 border-gray-300',
  children: [
    {
      id: 'db',
      name: 'Datenbank erstellen, aufsetzen und befüllen',
      color: 'bg-blue-100 border-blue-400',
      children: [
        { id: 'db-1', name: 'Verschiedene Datenbanksysteme recherchieren', duration: 3, responsible: 'Tiago', color: 'bg-blue-50 border-blue-300' },
        { id: 'db-2', name: 'Antrag erstellen und der Geschäftsleitung pitchen', duration: 7, responsible: 'Ilia', color: 'bg-blue-50 border-blue-300' },
        { id: 'db-3', name: 'Datenbank lokal aufsetzen und konfigurieren', duration: 5, responsible: 'Niam', color: 'bg-blue-50 border-blue-300' },
      ],
    },
    {
      id: 'backend',
      name: 'Backend programmieren',
      color: 'bg-green-100 border-green-400',
      children: [
        {
          id: 'be-1',
          name: 'Softwarelösung recherchieren und aufsetzen',
          color: 'bg-yellow-100 border-yellow-400',
          children: [
            { id: 'be-1-1', name: 'Grundlogik programmieren', duration: 12, responsible: 'Niam', color: 'bg-yellow-50 border-yellow-300' },
          ],
        },
        {
          id: 'be-2',
          name: 'Daten der Lernenden / Betriebe sammeln und einfügen',
          color: 'bg-orange-100 border-orange-400',
          children: [
            { id: 'be-2-1', name: 'Fragebogen erstellen', responsible: 'Ilia', color: 'bg-orange-50 border-orange-300' },
            { id: 'be-2-2', name: 'Fragebogen versenden', responsible: 'Tiago', color: 'bg-orange-50 border-orange-300' },
            { id: 'be-2-3', name: 'Daten auswerten und eintragen', responsible: 'Niam', color: 'bg-orange-50 border-orange-300' },
          ],
        },
        {
          id: 'be-3',
          name: 'Programmieren der Matching-Logik',
          color: 'bg-green-100 border-green-400',
          children: [
            { id: 'be-3-1', name: 'Prototyp erstellen', duration: 10, responsible: 'Niam', color: 'bg-green-50 border-green-300' },
          ],
        },
        {
          id: 'be-4',
          name: 'Testing der Logik',
          color: 'bg-green-100 border-green-400',
          children: [
            { id: 'be-4-1', name: 'Testing Feedback umsetzen', duration: 6, responsible: 'Niam', color: 'bg-green-50 border-green-300' },
            { id: 'be-4-2', name: 'Prototyp testen', duration: 5, responsible: 'Tiago', color: 'bg-green-50 border-green-300' },
            { id: 'be-4-3', name: 'Code reviewen', duration: 3, responsible: 'Tiago', color: 'bg-green-50 border-green-300' },
            { id: 'be-4-4', name: 'Feedback erstellen und geben', duration: 2, responsible: 'Ilia', color: 'bg-green-50 border-green-300' },
          ],
        },
      ],
    },
    {
      id: 'ui',
      name: 'UI erstellen und gestalten',
      color: 'bg-purple-100 border-purple-400',
      children: [
        {
          id: 'ui-1',
          name: 'Designkonzept und Guidelines erstellen',
          color: 'bg-pink-100 border-pink-400',
          children: [
            { id: 'ui-1-1', name: 'Ideensammlung für Designideen', duration: 3, responsible: 'Ilia', color: 'bg-pink-50 border-pink-300' },
            { id: 'ui-1-2', name: 'Grobkonzept erstellen', duration: 5, responsible: 'Ilia', color: 'bg-pink-50 border-pink-300' },
            { id: 'ui-1-3', name: 'User-Testing durchführen', duration: 6, responsible: 'Ilia', color: 'bg-pink-50 border-pink-300' },
          ],
        },
        {
          id: 'ui-2',
          name: 'UI gestalten und einführen',
          color: 'bg-red-100 border-red-400',
          children: [
            { id: 'ui-2-1', name: 'Mit Backend-Team absprechen', duration: 3, responsible: 'Tiago', color: 'bg-red-50 border-red-300' },
            { id: 'ui-2-2', name: 'Integrationen mit Backend herstellen', duration: 12, responsible: 'Tiago', color: 'bg-red-50 border-red-300' },
            { id: 'ui-2-3', name: 'UI umsetzen', duration: 12, responsible: 'Niam', color: 'bg-red-50 border-red-300' },
          ],
        },
      ],
    },
  ],
};

const TreeNode: React.FC<{ node: TaskNode; level: number }> = ({ node, level }) => {
  const [isExpanded, setIsExpanded] = useState(level < 2);
  const hasChildren = node.children && node.children.length > 0;
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: level * 0.05 }}
      className="relative"
    >
      <motion.div
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={() => hasChildren && setIsExpanded(!isExpanded)}
        className={`
          ${node.color} border-2 rounded-xl p-4 mb-2
          transition-all duration-200 hover:shadow-md
          ${hasChildren ? 'cursor-pointer' : 'cursor-default'}
        `}
      >
        <div className="flex items-center gap-3">
          {hasChildren && (
            <motion.div
              animate={{ rotate: isExpanded ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronRight className="w-5 h-5 text-gray-500" />
            </motion.div>
          )}
          
          {!hasChildren && <div className="w-5 h-5" />}
          
          <div className="flex-1">
            <h3 className={`font-medium text-foreground ${level === 0 ? 'text-xl' : level === 1 ? 'text-base' : 'text-sm'}`}>
              {node.name}
            </h3>
            
            {(node.duration || node.responsible) && (
              <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                {node.duration && (
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {node.duration} {t('structure.days')}
                  </span>
                )}
                {node.responsible && (
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {node.responsible}
                  </span>
                )}
              </div>
            )}
          </div>
          
          {hasChildren && (
            <span className="text-xs bg-white/50 px-2 py-1 rounded-full text-muted-foreground">
              {node.children?.length} {t('structure.tasks')}
            </span>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {isExpanded && hasChildren && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="ml-6 pl-4 border-l-2 border-border"
          >
            {node.children?.map((child) => (
              <TreeNode key={child.id} node={child} level={level + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

type TabType = 'structure' | 'netzplan' | 'gantt' | 'documents';

const ProjectStructure: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('structure');
  const [imageModal, setImageModal] = useState<string | null>(null);
  const { t } = useLanguage();

  const tabs = [
    { id: 'structure' as TabType, labelKey: 'tabs.structure', icon: LayoutGrid },
    { id: 'netzplan' as TabType, labelKey: 'tabs.netzplan', icon: GitBranch },
    { id: 'gantt' as TabType, labelKey: 'tabs.gantt', icon: BarChart3 },
    { id: 'documents' as TabType, labelKey: 'tabs.documents', icon: FolderOpen },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Grid Background */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <div className="relative pt-28 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Page Header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-3">
              {t('projectStructure.title')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t('projectStructure.subtitle')}
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-[#21191a] rounded-full p-1 gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full transition-all
                      ${activeTab === tab.id 
                        ? 'bg-white text-foreground' 
                        : 'text-white/70 hover:text-white'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{t(tab.labelKey)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'structure' && (
              <motion.div
                key="structure"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                {/* Projektstrukturplan Image */}
                <div className="bg-white rounded-2xl border border-border overflow-hidden mb-6">
                  <div className="p-4 border-b border-border bg-background">
                    <h3 className="font-semibold text-foreground">{t('structure.title')}</h3>
                    <p className="text-sm text-muted-foreground">{t('structure.clickToEnlarge')}</p>
                  </div>
                  <div 
                    className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => setImageModal(projektstrukturplan)}
                  >
                    <div className="relative group">
                      <img 
                        src={projektstrukturplan} 
                        alt="Projektstrukturplan" 
                        className="w-full max-w-4xl mx-auto rounded-lg shadow-md"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors rounded-lg flex items-center justify-center">
                        <ZoomIn className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="bg-white rounded-2xl p-4 mb-6 border border-border">
                  <h3 className="text-sm font-semibold text-foreground mb-3">{t('structure.legend')}</h3>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-blue-100 border-2 border-blue-400" />
                      <span className="text-muted-foreground">{t('structure.database')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-green-100 border-2 border-green-400" />
                      <span className="text-muted-foreground">{t('structure.backend')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-orange-100 border-2 border-orange-400" />
                      <span className="text-muted-foreground">{t('structure.dataCollection')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-purple-100 border-2 border-purple-400" />
                      <span className="text-muted-foreground">{t('structure.uiDesign')}</span>
                    </div>
                  </div>
                </div>

                {/* Tree View */}
                <div className="bg-white rounded-2xl p-6 border border-border">
                  <TreeNode node={projectData} level={0} />
                </div>

                {/* Team */}
                <div className="mt-8 bg-white rounded-2xl p-6 border border-border">
                  <h3 className="text-lg font-semibold text-foreground mb-4">{t('structure.team')}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { name: 'Tiago', role: 'Research & Integration', color: 'bg-[#84d6fb]', image: teamTiago },
                      { name: 'Ilia', role: 'Design & Testing', color: 'bg-[#c6eb87]', image: teamIlia },
                      { name: 'Niam', role: 'Development', color: 'bg-[#f5b8d0]', image: teamNiam },
                    ].map((member) => (
                      <motion.div
                        key={member.name}
                        whileHover={{ scale: 1.02 }}
                        className="bg-background rounded-xl p-4 border border-border"
                      >
                        <div className="flex items-center gap-3">
                          <img 
                            src={member.image} 
                            alt={member.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div>
                            <div className="font-medium text-foreground">{member.name}</div>
                            <div className="text-xs text-muted-foreground">{member.role}</div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'netzplan' && (
              <motion.div
                key="netzplan"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Explanation Card */}
                <div className="bg-white rounded-2xl border border-border overflow-hidden p-6">
                  <h3 className="font-semibold text-foreground text-lg mb-3">{t('netzplan.whatIs')}</h3>
                  <p className="text-muted-foreground mb-4">{t('netzplan.description')}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-background rounded-xl p-4 border border-border">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                        <GitBranch className="w-4 h-4 text-blue-600" />
                      </div>
                      <h4 className="font-medium text-foreground text-sm">{t('netzplan.dependencies')}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{t('netzplan.dependenciesDesc')}</p>
                    </div>
                    <div className="bg-background rounded-xl p-4 border border-border">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                        <Clock className="w-4 h-4 text-green-600" />
                      </div>
                      <h4 className="font-medium text-foreground text-sm">{t('netzplan.criticalPath')}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{t('netzplan.criticalPathDesc')}</p>
                    </div>
                    <div className="bg-background rounded-xl p-4 border border-border">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                        <LayoutGrid className="w-4 h-4 text-purple-600" />
                      </div>
                      <h4 className="font-medium text-foreground text-sm">{t('netzplan.milestones')}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{t('netzplan.milestonesDesc')}</p>
                    </div>
                  </div>
                </div>

                {/* Netzplan Image */}
                <div className="bg-white rounded-2xl border border-border overflow-hidden">
                  <div className="p-4 border-b border-border bg-background">
                    <h3 className="font-semibold text-foreground">{t('netzplan.title')}</h3>
                    <p className="text-sm text-muted-foreground">{t('netzplan.clickToEnlarge')}</p>
                  </div>
                  <div 
                    className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => setImageModal(netzplan)}
                  >
                    <div className="relative group">
                      <img 
                        src={netzplan} 
                        alt="Netzplan" 
                        className="w-full max-w-4xl mx-auto rounded-lg shadow-md"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors rounded-lg flex items-center justify-center">
                        <ZoomIn className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'gantt' && (
              <motion.div
                key="gantt"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                <GanttExcelView />
              </motion.div>
            )}

            {activeTab === 'documents' && (
              <motion.div
                key="documents"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                <DocumentsView />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      {/* Image Modal */}
      {imageModal && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setImageModal(null)}
        >
          <button 
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            onClick={() => setImageModal(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img 
            src={imageModal} 
            alt="Projektstrukturplan" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default ProjectStructure;
