import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Image, FileSpreadsheet, File, ExternalLink, X, ZoomIn } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import projektstrukturplan from '@/assets/projektstrukturplan.png';

interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'xlsx' | 'png' | 'vsdx' | 'pptx';
  path: string;
  descriptionKey: string;
}

const documents: Document[] = [
  {
    id: '1',
    name: 'JobMatch-App_Projektantrag_v1.10.pdf',
    type: 'pdf',
    path: `${import.meta.env.BASE_URL}documents/JobMatch-App_Projektantrag_v1.10.pdf`,
    descriptionKey: 'documents.projektantragDesc',
  },
  {
    id: '2',
    name: 'Projektstrukturplan.png',
    type: 'png',
    path: projektstrukturplan,
    descriptionKey: 'documents.structurePlanDesc',
  },
  {
    id: '3',
    name: 'Projketstatusbericht.pdf',
    type: 'pdf',
    path: `${import.meta.env.BASE_URL}documents/Projketstatusbericht.pdf`,
    descriptionKey: 'documents.statusReportDesc',
  },
  {
    id: '4',
    name: 'Gant.xlsx',
    type: 'xlsx',
    path: `${import.meta.env.BASE_URL}documents/Gant.xlsx`,
    descriptionKey: 'documents.ganttChartDesc',
  },
  {
    id: '5',
    name: 'Vorgangsliste_Arbeitspakete.xlsx',
    type: 'xlsx',
    path: `${import.meta.env.BASE_URL}documents/Vorgangsliste_Arbeitspakete.xlsx`,
    descriptionKey: 'documents.taskListDesc',
  },
  {
    id: '6',
    name: 'Piana_Netzplan_1.vsdx',
    type: 'vsdx',
    path: `${import.meta.env.BASE_URL}documents/Piana_Netzplan_1.vsdx`,
    descriptionKey: 'documents.networkPlanDesc',
  },
  {
    id: '7',
    name: 'JobMatch_Shareholder_Pitch.pdf',
    type: 'pdf',
    path: `${import.meta.env.BASE_URL}documents/JobMatch_Shareholder_Pitch.pdf`,
    descriptionKey: 'documents.shareholderPitchDesc',
  },
  {
    id: '8',
    name: 'JobMatch_Shareholder_Pitch.pptx',
    type: 'pptx',
    path: `${import.meta.env.BASE_URL}documents/JobMatch_Shareholder_Pitch.pptx`,
    descriptionKey: 'documents.shareholderPitchPptxDesc',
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
    case 'pptx':
      return <File className="w-8 h-8 text-orange-500" />;
    default:
      return <File className="w-8 h-8 text-gray-500" />;
  }
};

const DocumentsView: React.FC = () => {
  const [imageModal, setImageModal] = useState<string | null>(null);
  const [pdfModal, setPdfModal] = useState<{ path: string; name: string } | null>(null);
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Document List */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border bg-background">
          <h3 className="font-semibold text-foreground">{t('documents.title')}</h3>
          <p className="text-sm text-muted-foreground">{t('documents.subtitle')}</p>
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
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                  <div className="shrink-0">
                    {getFileIcon(doc.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-foreground text-sm sm:text-base truncate">{doc.name}</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">{t(doc.descriptionKey)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap ml-11 sm:ml-0">
                  {doc.type === 'pdf' && (
                    <button
                      onClick={() => setPdfModal({ path: doc.path, name: doc.name })}
                      className="px-3 py-1.5 text-xs sm:text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center gap-1 whitespace-nowrap"
                    >
                      <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                      {t('documents.view')}
                    </button>
                  )}
                  {doc.type === 'png' && (
                    <button
                      onClick={() => setImageModal(doc.path)}
                      className="px-3 py-1.5 text-xs sm:text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center gap-1 whitespace-nowrap"
                    >
                      <ZoomIn className="w-3 h-3 sm:w-4 sm:h-4" />
                      {t('documents.enlarge')}
                    </button>
                  )}
                  <a
                    href={doc.path}
                    download={doc.type !== 'png'}
                    target={doc.type === 'png' ? '_blank' : undefined}
                    className="px-3 py-1.5 text-xs sm:text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-1 whitespace-nowrap"
                  >
                    <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                    {t('documents.download')}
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
              <h3 className="font-semibold">{pdfModal.name}</h3>
              <button 
                className="text-gray-500 hover:text-gray-700 transition-colors"
                onClick={() => setPdfModal(null)}
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <iframe 
              src={pdfModal.path}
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
