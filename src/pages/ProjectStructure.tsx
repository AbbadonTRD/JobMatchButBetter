import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, Users, Database, Code, Palette, CheckCircle2, Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface TaskNode {
  id: string;
  name: string;
  duration?: number;
  responsible?: string;
  children?: TaskNode[];
  color: string;
  status?: 'done' | 'in-progress' | 'pending';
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
        {
          id: 'db-1',
          name: 'Verschiedene Datenbanksysteme recherchieren',
          duration: 3,
          responsible: 'Tiago',
          color: 'bg-blue-50 border-blue-300',
          status: 'done',
        },
        {
          id: 'db-2',
          name: 'Antrag erstellen und der Geschäftsleitung pitchen',
          duration: 7,
          responsible: 'Ilia',
          color: 'bg-blue-50 border-blue-300',
          status: 'done',
        },
        {
          id: 'db-3',
          name: 'Datenbank lokal aufsetzen und konfigurieren',
          duration: 5,
          responsible: 'Niam',
          color: 'bg-blue-50 border-blue-300',
          status: 'in-progress',
        },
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
            { id: 'be-1-1', name: 'Grundlogik programmieren', duration: 12, responsible: 'Niam', color: 'bg-yellow-50 border-yellow-300', status: 'in-progress' },
          ],
        },
        {
          id: 'be-2',
          name: 'Daten der Lernenden / Betriebe sammeln und einfügen',
          color: 'bg-yellow-100 border-yellow-400',
          children: [
            { id: 'be-2-1', name: 'Fragebogen erstellen', color: 'bg-orange-50 border-orange-300', status: 'done' },
            { id: 'be-2-2', name: 'Fragebogen versenden', color: 'bg-orange-50 border-orange-300', status: 'done' },
            { id: 'be-2-3', name: 'Daten auswerten und eintragen', color: 'bg-orange-50 border-orange-300', status: 'in-progress' },
          ],
        },
        {
          id: 'be-3',
          name: 'Programmieren der Matching-Logik',
          color: 'bg-yellow-100 border-yellow-400',
          children: [
            { id: 'be-3-1', name: 'Prototyp erstellen', duration: 10, responsible: 'Niam', color: 'bg-green-50 border-green-300', status: 'pending' },
          ],
        },
        {
          id: 'be-4',
          name: 'Testing der Logik',
          color: 'bg-yellow-100 border-yellow-400',
          children: [
            { id: 'be-4-1', name: 'Testing Feedback umsetzen', duration: 6, responsible: 'Niam', color: 'bg-green-50 border-green-300', status: 'pending' },
            { id: 'be-4-2', name: 'Prototyp testen', duration: 5, responsible: 'Tiago', color: 'bg-green-50 border-green-300', status: 'pending' },
            { id: 'be-4-3', name: 'Code reviewen', duration: 3, responsible: 'Tiago', color: 'bg-green-50 border-green-300', status: 'pending' },
            { id: 'be-4-4', name: 'Feedback erstellen und geben', duration: 2, responsible: 'Ilia', color: 'bg-green-50 border-green-300', status: 'pending' },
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
            { id: 'ui-1-1', name: 'Ideensammlung für Designideen', duration: 3, responsible: 'Ilia', color: 'bg-pink-50 border-pink-300', status: 'done' },
            { id: 'ui-1-2', name: 'Grobkonzept erstellen', duration: 5, responsible: 'Ilia', color: 'bg-pink-50 border-pink-300', status: 'done' },
            { id: 'ui-1-3', name: 'User-Testing durchführen', duration: 6, responsible: 'Ilia', color: 'bg-pink-50 border-pink-300', status: 'in-progress' },
          ],
        },
        {
          id: 'ui-2',
          name: 'UI gestalten und einführen',
          color: 'bg-red-100 border-red-400',
          children: [
            { id: 'ui-2-1', name: 'Mit Backend-Team absprechen', duration: 3, responsible: 'Tiago', color: 'bg-red-50 border-red-300', status: 'pending' },
            { id: 'ui-2-2', name: 'Integrationen mit Backend herstellen', duration: 12, responsible: 'Tiago', color: 'bg-red-50 border-red-300', status: 'pending' },
            { id: 'ui-2-3', name: 'UI umsetzen', duration: 12, responsible: 'Niam', color: 'bg-red-50 border-red-300', status: 'pending' },
          ],
        },
      ],
    },
  ],
};

const TreeNode: React.FC<{ node: TaskNode; level: number }> = ({ node, level }) => {
  const [isExpanded, setIsExpanded] = useState(level < 2);
  const hasChildren = node.children && node.children.length > 0;

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'done':
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-4 h-4 text-yellow-500 animate-pulse" />;
      default:
        return <div className="w-4 h-4 rounded-full border-2 border-gray-300" />;
    }
  };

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
          ${node.color} border-2 rounded-xl p-4 mb-2 cursor-pointer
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
          
          {!hasChildren && node.status && getStatusIcon(node.status)}
          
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
              {node.children?.length} tasks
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

const ProjectStructure: React.FC = () => {
  const stats = {
    total: 15,
    done: 5,
    inProgress: 4,
    pending: 6,
  };

  return (
    <div className="min-h-screen bg-cow-pink">
      {/* Header */}
      <div className="bg-[#21191a] text-white py-6 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Zurück zur Startseite
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Projektstrukturplan</h1>
          <p className="text-white/70">Interaktive Übersicht aller Arbeitspakete</p>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-4 shadow-sm"
          >
            <div className="text-2xl font-bold text-gray-800">{stats.total}</div>
            <div className="text-sm text-gray-500">Gesamt</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-green-50 rounded-xl p-4 shadow-sm border border-green-200"
          >
            <div className="text-2xl font-bold text-green-600">{stats.done}</div>
            <div className="text-sm text-green-600">Erledigt</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-yellow-50 rounded-xl p-4 shadow-sm border border-yellow-200"
          >
            <div className="text-2xl font-bold text-yellow-600">{stats.inProgress}</div>
            <div className="text-sm text-yellow-600">In Bearbeitung</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gray-50 rounded-xl p-4 shadow-sm border border-gray-200"
          >
            <div className="text-2xl font-bold text-gray-600">{stats.pending}</div>
            <div className="text-sm text-gray-500">Ausstehend</div>
          </motion.div>
        </div>

        {/* Legend */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Legende</h3>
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
              <div className="w-4 h-4 rounded bg-purple-100 border-2 border-purple-400" />
              <span>UI/Design</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>Erledigt</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-yellow-500" />
              <span>In Bearbeitung</span>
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
              { name: 'Tiago', role: 'Research & Integration', tasks: 5 },
              { name: 'Ilia', role: 'Design & Testing', tasks: 5 },
              { name: 'Niam', role: 'Development', tasks: 5 },
            ].map((member) => (
              <motion.div
                key={member.name}
                whileHover={{ scale: 1.02 }}
                className="bg-gray-50 rounded-xl p-4 border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold">
                    {member.name[0]}
                  </div>
                  <div>
                    <div className="font-medium text-gray-800">{member.name}</div>
                    <div className="text-xs text-gray-500">{member.role}</div>
                  </div>
                </div>
                <div className="mt-3 text-sm text-gray-600">
                  {member.tasks} Arbeitspakete
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectStructure;
