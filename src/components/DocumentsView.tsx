import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Image, FileSpreadsheet, File, ExternalLink, X, ZoomIn } from 'lucide-react';
import projektstrukturplan from '@/assets/projektstrukturplan.png';

interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'xlsx' | 'png' | 'vsdx';
  path: string;
  description: string;
}

const documents: Document[] = [
  {
    id: '1',
    name: 'Projektstrukturplan.png',
    type: 'png',
    path: projektstrukturplan,
    description: 'Visuelle Darstellung der Projektstruktur',
  },
  {
    id: '2',
    name: 'Projketstatusbericht.pdf',
    type: 'pdf',
    path: '/documents/Projketstatusbericht.pdf',
    description: 'Aktueller Projektstatusbericht',
  },
  {
    id: '3',
    name: 'Gant.xlsx',
    type: 'xlsx',
    path: '/documents/Gant.xlsx',
    description: 'Gantt-Diagramm als Excel-Datei',
  },
  {
    id: '4',
    name: 'Vorgangsliste_Arbeitspakete.xlsx',
    type: 'xlsx',
    path: '/documents/Vorgangsliste_Arbeitspakete.xlsx',
    description: 'Liste aller Arbeitspakete',
  },
  {
    id: '5',
    name: 'Piana_Netzplan_1.vsdx',
    type: 'vsdx',
    path: '/documents/Piana_Netzplan_1.vsdx',
    description: 'Netzplan als Visio-Datei',
  },
];

const getFileIcon = (type: string) => {
  switch (type) {
    case 'pdf':
      return <FileText className="w-8 h-8 text-red-500" />;
    case 'xlsx':
      return <FileSpreadsheet className="w-8 h-8 text-green-600" />;
    case 'png':
      return <Image className="w-8 h-8 text-blue-500" />;
    case 'vsdx':
      return <File className="w-8 h-8 text-purple-500" />;
    default:
      return <File className="w-8 h-8 text-gray-500" />;
  }
};

const DocumentsView: React.FC = () => {
  const [imageModal, setImageModal] = useState<string | null>(null);
  const [pdfModal, setPdfModal] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Image Preview - Projektstrukturplan */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border bg-background">
          <h3 className="font-semibold text-foreground">Projektstrukturplan</h3>
          <p className="text-sm text-muted-foreground">Klicken zum Vergrößern</p>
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

      {/* Document List */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border bg-background">
          <h3 className="font-semibold text-foreground">Alle Projektdokumente</h3>
          <p className="text-sm text-muted-foreground">Klicken zum Herunterladen oder Anzeigen</p>
        </div>
        <div className="divide-y">
          {documents.map((doc, idx) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="p-4 hover:bg-background transition-colors"
            >
              <div className="flex items-center gap-4">
                {getFileIcon(doc.type)}
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{doc.name}</h4>
                  <p className="text-sm text-muted-foreground">{doc.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  {doc.type === 'pdf' && (
                    <button
                      onClick={() => setPdfModal(doc.path)}
                      className="px-3 py-1.5 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center gap-1"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Anzeigen
                    </button>
                  )}
                  {doc.type === 'png' && (
                    <button
                      onClick={() => setImageModal(doc.path)}
                      className="px-3 py-1.5 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center gap-1"
                    >
                      <ZoomIn className="w-4 h-4" />
                      Vergrößern
                    </button>
                  )}
                  <a
                    href={doc.path}
                    download={doc.type !== 'png'}
                    target={doc.type === 'png' ? '_blank' : undefined}
                    className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-1"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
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

      {/* PDF Modal */}
      {pdfModal && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setPdfModal(null)}
        >
          <div 
            className="bg-white rounded-xl w-full max-w-5xl h-[90vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b flex items-center justify-between bg-gray-50">
              <h3 className="font-semibold">Projektstatusbericht</h3>
              <button 
                className="text-gray-500 hover:text-gray-700 transition-colors"
                onClick={() => setPdfModal(null)}
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <iframe 
              src={pdfModal}
              className="flex-1 w-full"
              title="PDF Viewer"
            />
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default DocumentsView;
