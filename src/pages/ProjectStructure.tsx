import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, Clock, User, ArrowLeft, LayoutGrid, BarChart3, FolderOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import GanttExcelView from '@/components/GanttExcelView';
import DocumentsView from '@/components/DocumentsView';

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
            <h3 className={`font-medium text-gray-800 ${level === 0 ? 'text-xl' : level === 1 ? 'text-base' : 'text-sm'}`}>
              {node.name}
            </h3>
            
            {(node.duration || node.responsible) && (
              <div className="flex items-center gap-4 mt-1 text-xs text-gray-600">
                {node.duration && (
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {node.duration} Tage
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
            <span className="text-xs bg-white/50 px-2 py-1 rounded-full text-gray-600">
              {node.children?.length} Aufgaben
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
            className="ml-6 pl-4 border-l-2 border-gray-200"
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

type TabType = 'structure' | 'gantt' | 'documents';

const ProjectStructure: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('structure');

  const tabs = [
    { id: 'structure' as TabType, label: 'Projektstrukturplan', icon: LayoutGrid },
    { id: 'gantt' as TabType, label: 'Gantt-Diagramm', icon: BarChart3 },
    { id: 'documents' as TabType, label: 'Dokumente', icon: FolderOpen },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] text-white py-10 px-4 sm:px-6 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent" />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-6 transition-all duration-300 group text-sm"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Zurück zur Startseite
          </Link>
          
          <div className="flex items-center gap-4 mb-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <LayoutGrid className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Projektübersicht</h1>
              <p className="text-white/60 text-sm mt-1">JobMatch-App • Alle Projektunterlagen</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors relative
                    ${activeTab === tab.id 
                      ? 'text-blue-600' 
                      : 'text-gray-600 hover:text-gray-800'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <AnimatePresence mode="wait">
          {activeTab === 'structure' && (
            <motion.div
              key="structure"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Legend */}
              <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Legende (Kategorien)</h3>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-blue-100 border-2 border-blue-400" />
                    <span>Datenbank</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-green-100 border-2 border-green-400" />
                    <span>Backend</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-orange-100 border-2 border-orange-400" />
                    <span>Datensammlung</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-purple-100 border-2 border-purple-400" />
                    <span>UI/Design</span>
                  </div>
                </div>
              </div>

              {/* Tree View */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <TreeNode node={projectData} level={0} />
              </div>

              {/* Team */}
              <div className="mt-8 bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Team</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { name: 'Tiago', role: 'Research & Integration', color: 'from-blue-400 to-blue-600' },
                    { name: 'Ilia', role: 'Design & Testing', color: 'from-purple-400 to-purple-600' },
                    { name: 'Niam', role: 'Development', color: 'from-green-400 to-green-600' },
                  ].map((member) => (
                    <motion.div
                      key={member.name}
                      whileHover={{ scale: 1.02 }}
                      className="bg-gray-50 rounded-xl p-4 border border-gray-100"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center text-white font-bold`}>
                          {member.name[0]}
                        </div>
                        <div>
                          <div className="font-medium text-gray-800">{member.name}</div>
                          <div className="text-xs text-gray-500">{member.role}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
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
  );
};

export default ProjectStructure;
