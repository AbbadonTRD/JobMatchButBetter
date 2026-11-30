import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useIsMobile } from '@/hooks/use-mobile';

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

interface ColumnWidths {
  name: number;
  responsible: number;
  progress: number;
  start: number;
  end: number;
  day: number;
}

const GanttExcelView: React.FC = () => {
  const { t } = useLanguage();
  const isMobile = useIsMobile();
  
  const [columnWidths, setColumnWidths] = useState<ColumnWidths>({
    name: 280,
    responsible: 70,
    progress: 60,
    start: 70,
    end: 70,
    day: 18,
  });
  
  // Adjust column widths for mobile
  useEffect(() => {
    if (isMobile) {
      setColumnWidths({
        name: 120,
        responsible: 40,
        progress: 35,
        start: 50,
        end: 50,
        day: 12,
      });
      setRowHeight(20);
    } else {
      setColumnWidths({
        name: 280,
        responsible: 70,
        progress: 60,
        start: 70,
        end: 70,
        day: 18,
      });
      setRowHeight(24);
    }
  }, [isMobile]);
  
  const [rowHeight, setRowHeight] = useState(24);
  const resizingRef = useRef<{ column: keyof ColumnWidths | 'row'; startX: number; startY: number; startWidth: number; startHeight: number } | null>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent, column: keyof ColumnWidths) => {
    e.preventDefault();
    resizingRef.current = {
      column,
      startX: e.clientX,
      startY: e.clientY,
      startWidth: columnWidths[column],
      startHeight: rowHeight,
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [columnWidths, rowHeight]);

  const handleRowResizeMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    resizingRef.current = {
      column: 'row',
      startX: e.clientX,
      startY: e.clientY,
      startWidth: 0,
      startHeight: rowHeight,
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [rowHeight]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!resizingRef.current) return;
    
    if (resizingRef.current.column === 'row') {
      const deltaY = e.clientY - resizingRef.current.startY;
      const newHeight = Math.max(20, Math.min(60, resizingRef.current.startHeight + deltaY));
      setRowHeight(newHeight);
    } else {
      const deltaX = e.clientX - resizingRef.current.startX;
      const column = resizingRef.current.column;
      const minWidths: ColumnWidths = { name: 150, responsible: 50, progress: 40, start: 50, end: 50, day: 12 };
      const maxWidths: ColumnWidths = { name: 500, responsible: 150, progress: 100, start: 120, end: 120, day: 40 };
      
      const newWidth = Math.max(minWidths[column], Math.min(maxWidths[column], resizingRef.current.startWidth + deltaX));
      setColumnWidths(prev => ({ ...prev, [column]: newWidth }));
    }
  }, []);

  const handleMouseUp = useCallback(() => {
    resizingRef.current = null;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  }, [handleMouseMove]);

  const getResponsibleColor = (responsible: string) => {
    switch (responsible) {
      case 'Tiago': return 'bg-blue-500';
      case 'Ilia': return 'bg-purple-500';
      case 'Niam': return 'bg-green-500';
      default: return 'bg-gray-400';
    }
  };

  // Calculate cumulative positions for sticky columns - only name is sticky on mobile
  const stickyPositions = {
    name: 0,
    responsible: isMobile ? undefined : columnWidths.name,
    progress: isMobile ? undefined : columnWidths.name + columnWidths.responsible,
    start: isMobile ? undefined : columnWidths.name + columnWidths.responsible + columnWidths.progress,
    end: isMobile ? undefined : columnWidths.name + columnWidths.responsible + columnWidths.progress + columnWidths.start,
  };

  const ResizeHandle = ({ column, isRow = false }: { column?: keyof ColumnWidths; isRow?: boolean }) => {
    // Hide resize handles on mobile
    if (isMobile) return null;
    
    return (
      <div
        className={`absolute ${isRow ? 'bottom-0 left-0 right-0 h-1 cursor-row-resize' : 'top-0 right-0 bottom-0 w-1 cursor-col-resize'} bg-transparent hover:bg-blue-400/50 transition-colors z-30 group`}
        onMouseDown={(e) => isRow ? handleRowResizeMouseDown(e) : column && handleMouseDown(e, column)}
      >
        <div className={`absolute ${isRow ? 'left-1/2 -translate-x-1/2 bottom-0 w-8 h-1' : 'top-1/2 -translate-y-1/2 right-0 w-1 h-8'} bg-blue-400 opacity-0 group-hover:opacity-100 rounded transition-opacity`} />
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-2xl border border-border overflow-hidden"
    >
      {/* Title */}
      <div className="bg-[#4472C4] text-white p-2 md:p-3 text-center font-bold text-sm md:text-lg flex flex-col md:flex-row items-center justify-between px-2 md:px-4 gap-2 md:gap-0">
        <a 
          href={`${import.meta.env.BASE_URL}documents/Gant.xlsx`} 
          download 
          className="text-xs md:text-sm text-white/90 hover:text-white hover:underline flex items-center gap-1 order-2 md:order-1"
        >
          ↓ {t('gantt.downloadExcel')}
        </a>
        <span className="order-1 md:order-2">{t('gantt.title')}</span>
        <div className="hidden md:block w-[140px]"></div>
      </div>
      
      {/* Team Legend */}
      <div className="bg-[#4472C4] text-white p-2 flex flex-wrap items-center justify-center gap-3 md:gap-6 text-xs md:text-sm border-t border-blue-400">
        <span className="flex items-center gap-1 md:gap-2">
          <span className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-blue-300"></span>
          Tiago
        </span>
        <span className="flex items-center gap-1 md:gap-2">
          <span className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-purple-400"></span>
          Ilia
        </span>
        <span className="flex items-center gap-1 md:gap-2">
          <span className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-green-400"></span>
          Niam
        </span>
        <span className="flex items-center gap-1 md:gap-2">
          <span className="text-yellow-400 text-xs md:text-base">◆</span>
          {t('gantt.milestone')}
        </span>
      </div>
      
      {/* Mobile scroll hint */}
      {isMobile && (
        <div className="bg-blue-100 text-blue-700 text-xs p-2 text-center flex items-center justify-center gap-2">
          <span>←</span>
          <span>{t('gantt.scrollHint') || 'Scroll horizontally to see timeline'}</span>
          <span>→</span>
        </div>
      )}

      {/* Scrollable Table */}
      <div className="overflow-x-auto overflow-y-auto max-h-[60vh] md:max-h-none" style={{ WebkitOverflowScrolling: 'touch' }}>
        <table className="w-max min-w-full border-collapse text-[10px] md:text-xs" style={{ tableLayout: 'fixed' }}>
          {/* Week Headers */}
          <thead>
            <tr className="bg-[#4472C4] text-white">
              <th 
                className="sticky left-0 z-20 bg-[#4472C4] border border-blue-300 px-1 md:px-2 py-1 text-left relative text-[8px] md:text-xs"
                style={{ width: columnWidths.name, minWidth: columnWidths.name, left: stickyPositions.name }}
              >
                {isMobile ? 'Task' : t('gantt.workPackage')}
                <ResizeHandle column="name" />
              </th>
              <th 
                className={`${isMobile ? '' : 'sticky'} z-20 bg-[#4472C4] border border-blue-300 px-1 md:px-2 py-1 relative text-[8px] md:text-xs`}
                style={{ 
                  width: columnWidths.responsible, 
                  minWidth: columnWidths.responsible, 
                  ...(stickyPositions.responsible !== undefined ? { left: stickyPositions.responsible } : {})
                }}
              >
                {isMobile ? 'Resp' : t('gantt.responsible')}
                <ResizeHandle column="responsible" />
              </th>
              <th 
                className={`${isMobile ? '' : 'sticky'} z-20 bg-[#4472C4] border border-blue-300 px-1 md:px-2 py-1 relative text-[8px] md:text-xs`}
                style={{ 
                  width: columnWidths.progress, 
                  minWidth: columnWidths.progress, 
                  ...(stickyPositions.progress !== undefined ? { left: stickyPositions.progress } : {})
                }}
              >
                {isMobile ? '%' : t('gantt.progress')}
                <ResizeHandle column="progress" />
              </th>
              <th 
                className={`${isMobile ? '' : 'sticky'} z-20 bg-[#4472C4] border border-blue-300 px-1 md:px-2 py-1 relative text-[8px] md:text-xs`}
                style={{ 
                  width: columnWidths.start, 
                  minWidth: columnWidths.start, 
                  ...(stickyPositions.start !== undefined ? { left: stickyPositions.start } : {})
                }}
              >
                {t('gantt.start')}
                <ResizeHandle column="start" />
              </th>
              <th 
                className={`${isMobile ? '' : 'sticky'} z-20 bg-[#4472C4] border border-blue-300 px-1 md:px-2 py-1 relative text-[8px] md:text-xs`}
                style={{ 
                  width: columnWidths.end, 
                  minWidth: columnWidths.end, 
                  ...(stickyPositions.end !== undefined ? { left: stickyPositions.end } : {})
                }}
              >
                {isMobile ? 'End' : t('gantt.endDate')}
                <ResizeHandle column="end" />
              </th>
              {weekHeaders.map((week, idx) => (
                <th 
                  key={idx} 
                  colSpan={week.colSpan} 
                  className="border border-blue-300 px-0.5 md:px-1 py-0.5 md:py-1 text-center whitespace-nowrap text-[7px] md:text-xs"
                  style={{ minWidth: columnWidths.day * week.colSpan }}
                >
                  {week.label}
                </th>
              ))}
            </tr>
            {/* Day Numbers */}
            <tr className="bg-[#5B9BD5] text-white relative">
              <th 
                className="sticky z-20 bg-[#5B9BD5] border border-blue-300 px-1 md:px-2 py-0.5 md:py-1 relative"
                style={{ width: columnWidths.name, minWidth: columnWidths.name, left: stickyPositions.name }}
              >
                <ResizeHandle isRow />
              </th>
              <th 
                className={`${isMobile ? '' : 'sticky'} z-20 bg-[#5B9BD5] border border-blue-300 px-1 md:px-2 py-0.5 md:py-1`}
                style={{ 
                  width: columnWidths.responsible, 
                  minWidth: columnWidths.responsible, 
                  ...(stickyPositions.responsible !== undefined ? { left: stickyPositions.responsible } : {})
                }}
              ></th>
              <th 
                className={`${isMobile ? '' : 'sticky'} z-20 bg-[#5B9BD5] border border-blue-300 px-1 md:px-2 py-0.5 md:py-1`}
                style={{ 
                  width: columnWidths.progress, 
                  minWidth: columnWidths.progress, 
                  ...(stickyPositions.progress !== undefined ? { left: stickyPositions.progress } : {})
                }}
              ></th>
              <th 
                className={`${isMobile ? '' : 'sticky'} z-20 bg-[#5B9BD5] border border-blue-300 px-1 md:px-2 py-0.5 md:py-1`}
                style={{ 
                  width: columnWidths.start, 
                  minWidth: columnWidths.start, 
                  ...(stickyPositions.start !== undefined ? { left: stickyPositions.start } : {})
                }}
              ></th>
              <th 
                className={`${isMobile ? '' : 'sticky'} z-20 bg-[#5B9BD5] border border-blue-300 px-1 md:px-2 py-0.5 md:py-1`}
                style={{ 
                  width: columnWidths.end, 
                  minWidth: columnWidths.end, 
                  ...(stickyPositions.end !== undefined ? { left: stickyPositions.end } : {})
                }}
              ></th>
              {dateColumns.map((col, idx) => (
                <th 
                  key={idx} 
                  className="border border-blue-300 px-0 py-0.5 text-center text-[8px] md:text-[10px] relative"
                  style={{ width: columnWidths.day, minWidth: columnWidths.day }}
                >
                  {col.dayNum}
                  <ResizeHandle column="day" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ganttTasks.map((task, rowIdx) => (
              <tr 
                key={task.id} 
                className={`${rowIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-blue-50 transition-colors`}
                style={{ height: rowHeight }}
              >
                <td 
                  className={`sticky z-10 ${rowIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border border-gray-200 px-1 md:px-2 py-0.5 md:py-1.5 font-medium text-[8px] md:text-xs ${task.isMilestone ? 'text-amber-700 font-semibold' : 'text-gray-800'}`}
                  style={{ width: columnWidths.name, minWidth: columnWidths.name, left: stickyPositions.name }}
                >
                  {task.isMilestone && <span className="text-amber-500 mr-0.5 md:mr-1 text-[8px] md:text-xs">◆</span>}
                  <span className="truncate block">{task.name}</span>
                </td>
                <td 
                  className={`${isMobile ? '' : 'sticky'} z-10 ${rowIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border border-gray-200 px-0.5 md:px-2 py-0.5 md:py-1.5 text-center`}
                  style={{ 
                    width: columnWidths.responsible, 
                    minWidth: columnWidths.responsible, 
                    ...(stickyPositions.responsible !== undefined ? { left: stickyPositions.responsible } : {})
                  }}
                >
                  {task.responsible && (
                    <span className={`inline-block px-1 md:px-2 py-0 md:py-0.5 rounded text-white text-[7px] md:text-[10px] ${getResponsibleColor(task.responsible)}`}>
                      {isMobile ? task.responsible.charAt(0) : task.responsible}
                    </span>
                  )}
                </td>
                <td 
                  className={`${isMobile ? '' : 'sticky'} z-10 ${rowIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border border-gray-200 px-0.5 md:px-2 py-0.5 md:py-1.5 text-center font-medium text-[8px] md:text-xs ${
                    task.progress === '100%' ? 'text-green-600' : 
                    task.progress === '0%' ? 'text-gray-400' : 'text-blue-600'
                  }`}
                  style={{ 
                    width: columnWidths.progress, 
                    minWidth: columnWidths.progress, 
                    ...(stickyPositions.progress !== undefined ? { left: stickyPositions.progress } : {})
                  }}
                >
                  {task.progress}
                </td>
                <td 
                  className={`${isMobile ? '' : 'sticky'} z-10 ${rowIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border border-gray-200 px-0.5 md:px-2 py-0.5 md:py-1.5 text-center text-gray-600 text-[7px] md:text-xs`}
                  style={{ 
                    width: columnWidths.start, 
                    minWidth: columnWidths.start, 
                    ...(stickyPositions.start !== undefined ? { left: stickyPositions.start } : {})
                  }}
                >
                  {task.start}
                </td>
                <td 
                  className={`${isMobile ? '' : 'sticky'} z-10 ${rowIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border border-gray-200 px-0.5 md:px-2 py-0.5 md:py-1.5 text-center text-gray-600 text-[7px] md:text-xs`}
                  style={{ 
                    width: columnWidths.end, 
                    minWidth: columnWidths.end, 
                    ...(stickyPositions.end !== undefined ? { left: stickyPositions.end } : {})
                  }}
                >
                  {task.end}
                </td>
                {dateColumns.map((_, colIdx) => {
                  const isInRange = colIdx >= task.startCol && colIdx <= task.endCol;
                  const isStart = colIdx === task.startCol;
                  const isEnd = colIdx === task.endCol;
                  
                  return (
                    <td 
                      key={colIdx} 
                      className="border border-gray-200 p-0"
                      style={{ width: columnWidths.day, minWidth: columnWidths.day, height: rowHeight }}
                    >
                      {isInRange && (
                        task.isMilestone ? (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-amber-500 text-sm">◆</span>
                          </div>
                        ) : (
                          <div 
                            className={`${getResponsibleColor(task.responsible)} ${
                              isStart ? 'ml-0.5 rounded-l' : ''
                            } ${
                              isEnd ? 'mr-0.5 rounded-r' : ''
                            }`}
                            style={{ height: Math.max(12, rowHeight - 8), marginTop: 4, marginBottom: 4 }}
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
      
      {/* Resize Hint - hide on mobile since resize is disabled */}
      {!isMobile && (
        <div className="p-2 bg-gray-50 border-t text-center">
          <span className="text-xs text-gray-500">{t('gantt.resizeHint')}</span>
        </div>
      )}
    </motion.div>
  );
};

export default GanttExcelView;
