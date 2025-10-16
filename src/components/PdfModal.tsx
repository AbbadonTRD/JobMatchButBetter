import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface PdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl: string;
  title?: string;
}

export const PdfModal: React.FC<PdfModalProps> = ({
  isOpen,
  onClose,
  pdfUrl,
  title = 'Document Viewer',
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect mobile devices (iOS Safari in particular)
    const checkMobile = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const isMobileDevice = /iphone|ipad|ipod|android|mobile/i.test(userAgent);
      setIsMobile(isMobileDevice);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className={`p-0 gap-0 flex flex-col ${
          isMobile 
            ? 'w-screen h-screen max-w-none max-h-none m-0 rounded-none' 
            : 'max-w-6xl h-[90vh] max-h-[90vh] overflow-hidden'
        }`}
      >
        <DialogHeader className="px-6 py-4 border-b flex-shrink-0">
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div 
          className="flex-1 min-h-0"
          style={isMobile ? {
            overflow: 'auto',
            WebkitOverflowScrolling: 'touch',
            position: 'relative'
          } : { overflow: 'hidden' }}
        >
          <iframe
            src={pdfUrl}
            className="w-full h-full border-0"
            title={title}
            scrolling="yes"
            style={isMobile ? {
              overflow: 'auto',
              WebkitOverflowScrolling: 'touch',
              touchAction: 'pan-y'
            } : { overflow: 'auto' }}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};
