import React from 'react';
import { motion } from 'framer-motion';

interface GanttTask {
  id: string;
  name: string;
  responsible: string;
  progress: string;
  start: string;
  end: string;
  startCol: number;
  endCol: number;
  isMilestone?: boolean;
}

// Data extracted from the Excel file
const ganttTasks: GanttTask[] = [
  { id: '1', name: 'Verschiedene Datenbanksysteme recherchieren', responsible: 'Tiago', progress: '100%', start: '11/1/25', end: '11/3/25', startCol: 5, endCol: 7 },
  { id: '2', name: 'Antrag erstellen und der Geschäftsleitung pitchen', responsible: 'Ilia', progress: '90%', start: '11/1/25', end: '11/7/25', startCol: 5, endCol: 11 },
  { id: 'M1', name: 'Antrag durch GL genehmigt', responsible: '', progress: '', start: '11/8/25', end: '11/8/25', startCol: 12, endCol: 12, isMilestone: true },
  { id: '3', name: 'Datenbank lokal aufsetzen und konfigurieren', responsible: 'Niam', progress: '85%', start: '11/10/25', end: '11/14/25', startCol: 14, endCol: 18 },
  { id: '4', name: 'Fragebogen erstellen', responsible: 'Ilia', progress: '100%', start: '11/15/25', end: '11/18/25', startCol: 19, endCol: 22 },
  { id: '5', name: 'Fragebogen versenden und Rücklauf abwarten', responsible: 'Tiago', progress: '100%', start: '11/17/25', end: '11/23/25', startCol: 21, endCol: 27 },
  { id: '6', name: 'Daten auswerten und eintragen', responsible: 'Niam', progress: '60%', start: '11/22/25', end: '11/25/25', startCol: 26, endCol: 29 },
  { id: '7', name: 'Grundlogik programmieren', responsible: 'Niam', progress: '30%', start: '11/24/25', end: '12/5/25', startCol: 28, endCol: 39 },
  { id: '8', name: 'Prototyp erstellen', responsible: 'Niam', progress: '0%', start: '12/6/25', end: '12/15/25', startCol: 40, endCol: 49 },
  { id: 'M2', name: 'Prototyp erstellt', responsible: '', progress: '', start: '12/15/25', end: '12/15/25', startCol: 49, endCol: 49, isMilestone: true },
  { id: '9', name: 'Prototyp testen', responsible: 'Tiago', progress: '0%', start: '12/16/25', end: '12/20/25', startCol: 50, endCol: 54 },
  { id: '10', name: 'Feedback erstellen und geben', responsible: 'Ilia', progress: '0%', start: '12/18/25', end: '12/19/25', startCol: 52, endCol: 53 },
  { id: '11', name: 'Testing Feedback umsetzen', responsible: 'Niam', progress: '0%', start: '12/20/25', end: '12/25/25', startCol: 54, endCol: 59 },
  { id: '12', name: 'Code reviewen', responsible: 'Tiago', progress: '0%', start: '12/26/25', end: '12/28/25', startCol: 60, endCol: 62 },
  { id: 'M3', name: 'Matching-Logik abgeschlossen', responsible: '', progress: '', start: '12/28/25', end: '12/28/25', startCol: 62, endCol: 62, isMilestone: true },
  { id: '13', name: 'Ideensammlung für Designideen', responsible: 'Ilia', progress: '0%', start: '12/29/25', end: '12/31/25', startCol: 63, endCol: 65 },
  { id: '14', name: 'Grobkonzept erstellen', responsible: 'Ilia', progress: '0%', start: '1/1/26', end: '1/5/26', startCol: 66, endCol: 70 },
  { id: '15', name: 'User-Testing durchführen', responsible: 'Ilia', progress: '0%', start: '1/3/26', end: '1/8/26', startCol: 68, endCol: 73 },
  { id: '16', name: 'Mit Backend-Team absprechen', responsible: 'Tiago', progress: '0%', start: '1/6/26', end: '1/8/26', startCol: 71, endCol: 73 },
  { id: '17', name: 'Integrationen mit Backend herstellen', responsible: 'Tiago', progress: '0%', start: '1/9/26', end: '1/20/26', startCol: 74, endCol: 85 },
  { id: '18', name: 'UI umsetzen', responsible: 'Niam', progress: '0%', start: '1/9/26', end: '1/20/26', startCol: 74, endCol: 85 },
  { id: 'M4', name: 'Projektende', responsible: '', progress: '', start: '1/20/26', end: '1/20/26', startCol: 85, endCol: 85, isMilestone: true },
];

// Generate date columns (Oct 27, 2025 to Feb 15, 2026)
const generateDateColumns = () => {
  const columns: { date: Date; dayNum: number; weekStart?: string }[] = [];
  const startDate = new Date(2025, 9, 27); // Oct 27, 2025
  const endDate = new Date(2026, 1, 15); // Feb 15, 2026
  
  let currentDate = new Date(startDate);
  while (currentDate <= endDate) {
    const isMonday = currentDate.getDay() === 1;
    columns.push({
      date: new Date(currentDate),
      dayNum: currentDate.getDate(),
      weekStart: isMonday ? `${currentDate.getMonth() + 1}/${currentDate.getDate()}/${String(currentDate.getFullYear()).slice(-2)}` : undefined,
    });
    currentDate.setDate(currentDate.getDate() + 1);
  }
  return columns;
};

const dateColumns = generateDateColumns();

// Group columns by week for header
const getWeekHeaders = () => {
  const weeks: { label: string; colSpan: number }[] = [];
  let currentWeek = '';
  let currentSpan = 0;
  
  dateColumns.forEach((col, idx) => {
    if (col.weekStart) {
      if (currentWeek) {
        weeks.push({ label: currentWeek, colSpan: currentSpan });
      }
      currentWeek = col.weekStart;
      currentSpan = 1;
    } else {
      currentSpan++;
    }
    
    if (idx === dateColumns.length - 1) {
      weeks.push({ label: currentWeek, colSpan: currentSpan });
    }
  });
  
  return weeks;
};

const weekHeaders = getWeekHeaders();

const GanttExcelView: React.FC = () => {
  const getResponsibleColor = (responsible: string) => {
    switch (responsible) {
      case 'Tiago': return 'bg-blue-500';
      case 'Ilia': return 'bg-purple-500';
      case 'Niam': return 'bg-green-500';
      default: return 'bg-gray-400';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-2xl border border-border overflow-hidden"
    >
      {/* Title */}
      <div className="bg-[#4472C4] text-white p-3 text-center font-bold text-lg">
        Gantt-Diagramm
      </div>
      
      {/* Team Legend */}
      <div className="bg-[#4472C4] text-white p-2 flex items-center justify-center gap-6 text-sm border-t border-blue-400">
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-blue-300"></span>
          Tiago
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-purple-400"></span>
          Ilia
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-400"></span>
          Niam
        </span>
        <span className="flex items-center gap-2">
          <span className="text-yellow-400">◆</span>
          Meilenstein
        </span>
      </div>

      {/* Scrollable Table */}
      <div className="overflow-x-auto">
        <table className="w-max min-w-full border-collapse text-xs">
          {/* Week Headers */}
          <thead>
            <tr className="bg-[#4472C4] text-white">
              <th className="sticky left-0 z-20 bg-[#4472C4] border border-blue-300 px-2 py-1 min-w-[280px] text-left">Arbeitspaket / Meilensteine</th>
              <th className="sticky left-[280px] z-20 bg-[#4472C4] border border-blue-300 px-2 py-1 min-w-[70px]">Zuständig</th>
              <th className="sticky left-[350px] z-20 bg-[#4472C4] border border-blue-300 px-2 py-1 min-w-[60px]">Fortschritt</th>
              <th className="sticky left-[410px] z-20 bg-[#4472C4] border border-blue-300 px-2 py-1 min-w-[70px]">Start</th>
              <th className="sticky left-[480px] z-20 bg-[#4472C4] border border-blue-300 px-2 py-1 min-w-[70px]">Enddatum</th>
              {weekHeaders.map((week, idx) => (
                <th 
                  key={idx} 
                  colSpan={week.colSpan} 
                  className="border border-blue-300 px-1 py-1 text-center whitespace-nowrap"
                >
                  {week.label}
                </th>
              ))}
            </tr>
            {/* Day Numbers */}
            <tr className="bg-[#5B9BD5] text-white">
              <th className="sticky left-0 z-20 bg-[#5B9BD5] border border-blue-300 px-2 py-1"></th>
              <th className="sticky left-[280px] z-20 bg-[#5B9BD5] border border-blue-300 px-2 py-1"></th>
              <th className="sticky left-[350px] z-20 bg-[#5B9BD5] border border-blue-300 px-2 py-1"></th>
              <th className="sticky left-[410px] z-20 bg-[#5B9BD5] border border-blue-300 px-2 py-1"></th>
              <th className="sticky left-[480px] z-20 bg-[#5B9BD5] border border-blue-300 px-2 py-1"></th>
              {dateColumns.map((col, idx) => (
                <th 
                  key={idx} 
                  className="border border-blue-300 px-0.5 py-0.5 text-center min-w-[18px] text-[10px]"
                >
                  {col.dayNum}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ganttTasks.map((task, rowIdx) => (
              <tr 
                key={task.id} 
                className={`${rowIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-blue-50 transition-colors`}
              >
                <td className={`sticky left-0 z-10 ${rowIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border border-gray-200 px-2 py-1.5 font-medium ${task.isMilestone ? 'text-amber-700 font-semibold' : 'text-gray-800'}`}>
                  {task.isMilestone && <span className="text-amber-500 mr-1">◆</span>}
                  {task.name}
                </td>
                <td className={`sticky left-[280px] z-10 ${rowIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border border-gray-200 px-2 py-1.5 text-center`}>
                  {task.responsible && (
                    <span className={`inline-block px-2 py-0.5 rounded text-white text-[10px] ${getResponsibleColor(task.responsible)}`}>
                      {task.responsible}
                    </span>
                  )}
                </td>
                <td className={`sticky left-[350px] z-10 ${rowIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border border-gray-200 px-2 py-1.5 text-center font-medium ${
                  task.progress === '100%' ? 'text-green-600' : 
                  task.progress === '0%' ? 'text-gray-400' : 'text-blue-600'
                }`}>
                  {task.progress}
                </td>
                <td className={`sticky left-[410px] z-10 ${rowIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border border-gray-200 px-2 py-1.5 text-center text-gray-600`}>
                  {task.start}
                </td>
                <td className={`sticky left-[480px] z-10 ${rowIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border border-gray-200 px-2 py-1.5 text-center text-gray-600`}>
                  {task.end}
                </td>
                {dateColumns.map((_, colIdx) => {
                  const isInRange = colIdx >= task.startCol && colIdx <= task.endCol;
                  const isStart = colIdx === task.startCol;
                  const isEnd = colIdx === task.endCol;
                  
                  return (
                    <td 
                      key={colIdx} 
                      className="border border-gray-200 p-0 h-6 min-w-[18px]"
                    >
                      {isInRange && (
                        task.isMilestone ? (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-amber-500 text-sm">◆</span>
                          </div>
                        ) : (
                          <div 
                            className={`h-4 my-0.5 ${getResponsibleColor(task.responsible)} ${
                              isStart ? 'ml-0.5 rounded-l' : ''
                            } ${
                              isEnd ? 'mr-0.5 rounded-r' : ''
                            }`}
                          />
                        )
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Download Link */}
      <div className="p-4 bg-gray-50 border-t flex justify-end">
        <a 
          href="/documents/Gant.xlsx" 
          download 
          className="text-sm text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1"
        >
          📥 Excel herunterladen
        </a>
      </div>
    </motion.div>
  );
};

export default GanttExcelView;
