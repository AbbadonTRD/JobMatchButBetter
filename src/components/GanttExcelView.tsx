import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Calendar, User, CheckCircle2, Circle, Clock, ChevronDown, ChevronUp } from 'lucide-react';

interface GanttTask {
  id: string;
  name: string;
  responsible: string;
  progress: number;
  start: string;
  end: string;
  startCol: number;
  endCol: number;
  isMilestone?: boolean;
  category?: string;
}

const ganttTasks: GanttTask[] = [
  { id: '1', name: 'Verschiedene Datenbanksysteme recherchieren', responsible: 'Tiago', progress: 100, start: '1. Nov', end: '3. Nov', startCol: 5, endCol: 7, category: 'Datenbank' },
  { id: '2', name: 'Antrag erstellen und der Geschäftsleitung pitchen', responsible: 'Ilia', progress: 90, start: '1. Nov', end: '7. Nov', startCol: 5, endCol: 11, category: 'Datenbank' },
  { id: 'M1', name: 'Antrag durch GL genehmigt', responsible: '', progress: 100, start: '8. Nov', end: '8. Nov', startCol: 12, endCol: 12, isMilestone: true },
  { id: '3', name: 'Datenbank lokal aufsetzen und konfigurieren', responsible: 'Niam', progress: 85, start: '10. Nov', end: '14. Nov', startCol: 14, endCol: 18, category: 'Datenbank' },
  { id: '4', name: 'Fragebogen erstellen', responsible: 'Ilia', progress: 100, start: '15. Nov', end: '18. Nov', startCol: 19, endCol: 22, category: 'Datensammlung' },
  { id: '5', name: 'Fragebogen versenden und Rücklauf abwarten', responsible: 'Tiago', progress: 100, start: '17. Nov', end: '23. Nov', startCol: 21, endCol: 27, category: 'Datensammlung' },
  { id: '6', name: 'Daten auswerten und eintragen', responsible: 'Niam', progress: 60, start: '22. Nov', end: '25. Nov', startCol: 26, endCol: 29, category: 'Datensammlung' },
  { id: '7', name: 'Grundlogik programmieren', responsible: 'Niam', progress: 30, start: '24. Nov', end: '5. Dez', startCol: 28, endCol: 39, category: 'Backend' },
  { id: '8', name: 'Prototyp erstellen', responsible: 'Niam', progress: 0, start: '6. Dez', end: '15. Dez', startCol: 40, endCol: 49, category: 'Backend' },
  { id: 'M2', name: 'Prototyp erstellt', responsible: '', progress: 0, start: '15. Dez', end: '15. Dez', startCol: 49, endCol: 49, isMilestone: true },
  { id: '9', name: 'Prototyp testen', responsible: 'Tiago', progress: 0, start: '16. Dez', end: '20. Dez', startCol: 50, endCol: 54, category: 'Testing' },
  { id: '10', name: 'Feedback erstellen und geben', responsible: 'Ilia', progress: 0, start: '18. Dez', end: '19. Dez', startCol: 52, endCol: 53, category: 'Testing' },
  { id: '11', name: 'Testing Feedback umsetzen', responsible: 'Niam', progress: 0, start: '20. Dez', end: '25. Dez', startCol: 54, endCol: 59, category: 'Backend' },
  { id: '12', name: 'Code reviewen', responsible: 'Tiago', progress: 0, start: '26. Dez', end: '28. Dez', startCol: 60, endCol: 62, category: 'Testing' },
  { id: 'M3', name: 'Matching-Logik abgeschlossen', responsible: '', progress: 0, start: '28. Dez', end: '28. Dez', startCol: 62, endCol: 62, isMilestone: true },
  { id: '13', name: 'Ideensammlung für Designideen', responsible: 'Ilia', progress: 0, start: '29. Dez', end: '31. Dez', startCol: 63, endCol: 65, category: 'UI/Design' },
  { id: '14', name: 'Grobkonzept erstellen', responsible: 'Ilia', progress: 0, start: '1. Jan', end: '5. Jan', startCol: 66, endCol: 70, category: 'UI/Design' },
  { id: '15', name: 'User-Testing durchführen', responsible: 'Ilia', progress: 0, start: '3. Jan', end: '8. Jan', startCol: 68, endCol: 73, category: 'UI/Design' },
  { id: '16', name: 'Mit Backend-Team absprechen', responsible: 'Tiago', progress: 0, start: '6. Jan', end: '8. Jan', startCol: 71, endCol: 73, category: 'UI/Design' },
  { id: '17', name: 'Integrationen mit Backend herstellen', responsible: 'Tiago', progress: 0, start: '9. Jan', end: '20. Jan', startCol: 74, endCol: 85, category: 'UI/Design' },
  { id: '18', name: 'UI umsetzen', responsible: 'Niam', progress: 0, start: '9. Jan', end: '20. Jan', startCol: 74, endCol: 85, category: 'UI/Design' },
  { id: 'M4', name: 'Projektende', responsible: '', progress: 0, start: '20. Jan', end: '20. Jan', startCol: 85, endCol: 85, isMilestone: true },
];

const teamMembers = {
  Tiago: { color: 'bg-[#84d6fb]', textColor: 'text-[#1a5f7a]', border: 'border-[#84d6fb]' },
  Ilia: { color: 'bg-[#c6eb87]', textColor: 'text-[#3d5a1e]', border: 'border-[#c6eb87]' },
  Niam: { color: 'bg-[#f5b8d0]', textColor: 'text-[#8b3a5c]', border: 'border-[#f5b8d0]' },
};

const GanttExcelView: React.FC = () => {
  const [expandedTask, setExpandedTask] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const filteredTasks = filter === 'all' 
    ? ganttTasks 
    : ganttTasks.filter(t => t.responsible === filter || t.isMilestone);

  const getProgressColor = (progress: number) => {
    if (progress === 100) return 'bg-green-500';
    if (progress >= 75) return 'bg-emerald-400';
    if (progress >= 50) return 'bg-amber-400';
    if (progress > 0) return 'bg-orange-400';
    return 'bg-gray-200';
  };

  const getTeamStyle = (responsible: string) => {
    return teamMembers[responsible as keyof typeof teamMembers] || { color: 'bg-gray-300', textColor: 'text-gray-600', border: 'border-gray-300' };
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      {/* Header Card */}
      <div className="bg-white rounded-2xl border border-border p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-foreground">Gantt-Diagramm</h2>
            <p className="text-sm text-muted-foreground">Projektplanung Nov 2025 – Jan 2026</p>
          </div>
          <div className="flex items-center gap-3">
            <a 
              href="/documents/Gant.xlsx" 
              download 
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#21191a] text-white rounded-full text-sm font-medium hover:bg-[#21191a]/90 transition-colors"
            >
              <Download className="w-4 h-4" />
              Excel herunterladen
            </a>
          </div>
        </div>

        {/* Team Filter */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground mr-2">Filter:</span>
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              filter === 'all' 
                ? 'bg-[#21191a] text-white' 
                : 'bg-gray-100 text-muted-foreground hover:bg-gray-200'
            }`}
          >
            Alle
          </button>
          {Object.entries(teamMembers).map(([name, style]) => (
            <button
              key={name}
              onClick={() => setFilter(name)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                filter === name 
                  ? `${style.color} ${style.textColor}` 
                  : 'bg-gray-100 text-muted-foreground hover:bg-gray-200'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${style.color}`}></span>
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* Tasks List */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <div className="divide-y divide-border">
          {filteredTasks.map((task, idx) => {
            const isExpanded = expandedTask === task.id;
            const teamStyle = getTeamStyle(task.responsible);
            
            if (task.isMilestone) {
              return (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.02 }}
                  className="px-4 py-3 bg-amber-50/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                      <span className="text-amber-600 text-lg">◆</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-amber-800">{task.name}</div>
                      <div className="text-xs text-amber-600">{task.start}</div>
                    </div>
                    {task.progress === 100 && (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.02 }}
                className="group"
              >
                <div 
                  className="px-4 py-3 cursor-pointer hover:bg-gray-50/50 transition-colors"
                  onClick={() => setExpandedTask(isExpanded ? null : task.id)}
                >
                  <div className="flex items-center gap-3">
                    {/* Progress Indicator */}
                    <div className="relative w-10 h-10 flex-shrink-0">
                      <svg className="w-10 h-10 -rotate-90">
                        <circle
                          cx="20"
                          cy="20"
                          r="16"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                          className="text-gray-100"
                        />
                        <circle
                          cx="20"
                          cy="20"
                          r="16"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                          strokeDasharray={`${task.progress} 100`}
                          strokeLinecap="round"
                          className={task.progress === 100 ? 'text-green-500' : task.progress > 0 ? 'text-amber-500' : 'text-gray-200'}
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-foreground">
                        {task.progress}%
                      </span>
                    </div>

                    {/* Task Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground truncate">{task.name}</span>
                        {task.category && (
                          <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] bg-gray-100 text-muted-foreground">
                            {task.category}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {task.start} – {task.end}
                        </span>
                      </div>
                    </div>

                    {/* Team Member */}
                    <div className={`px-3 py-1.5 rounded-full text-xs font-medium ${teamStyle.color} ${teamStyle.textColor}`}>
                      {task.responsible}
                    </div>

                    {/* Expand Icon */}
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-muted-foreground"
                    >
                      <ChevronDown className="w-5 h-5" />
                    </motion.div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${task.progress}%` }}
                      transition={{ duration: 0.5, delay: idx * 0.02 }}
                      className={`h-full rounded-full ${getProgressColor(task.progress)}`}
                    />
                  </div>
                </div>

                {/* Expanded Details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-2 bg-gray-50/50 border-t border-border">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                          <div>
                            <div className="text-muted-foreground text-xs mb-1">Zuständig</div>
                            <div className="flex items-center gap-2">
                              <div className={`w-6 h-6 rounded-full ${teamStyle.color} flex items-center justify-center text-xs font-bold ${teamStyle.textColor}`}>
                                {task.responsible[0]}
                              </div>
                              <span className="font-medium">{task.responsible}</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-muted-foreground text-xs mb-1">Startdatum</div>
                            <div className="font-medium flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                              {task.start}
                            </div>
                          </div>
                          <div>
                            <div className="text-muted-foreground text-xs mb-1">Enddatum</div>
                            <div className="font-medium flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                              {task.end}
                            </div>
                          </div>
                          <div>
                            <div className="text-muted-foreground text-xs mb-1">Status</div>
                            <div className="font-medium flex items-center gap-1">
                              {task.progress === 100 ? (
                                <><CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> Abgeschlossen</>
                              ) : task.progress > 0 ? (
                                <><Circle className="w-3.5 h-3.5 text-amber-500" /> In Bearbeitung</>
                              ) : (
                                <><Circle className="w-3.5 h-3.5 text-gray-400" /> Ausstehend</>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Abgeschlossen', value: ganttTasks.filter(t => t.progress === 100 && !t.isMilestone).length, color: 'bg-green-100 text-green-700' },
          { label: 'In Bearbeitung', value: ganttTasks.filter(t => t.progress > 0 && t.progress < 100).length, color: 'bg-amber-100 text-amber-700' },
          { label: 'Ausstehend', value: ganttTasks.filter(t => t.progress === 0 && !t.isMilestone).length, color: 'bg-gray-100 text-gray-700' },
          { label: 'Meilensteine', value: ganttTasks.filter(t => t.isMilestone).length, color: 'bg-amber-50 text-amber-700' },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-xl border border-border p-4"
          >
            <div className={`inline-flex px-2 py-1 rounded-lg text-xs font-medium ${stat.color} mb-2`}>
              {stat.label}
            </div>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default GanttExcelView;
