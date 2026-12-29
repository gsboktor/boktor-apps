import { motion } from 'motion/react';
import { Document, Page } from 'react-pdf';
import { RESUME_URL } from '../openResume';

const options = {
  cMapUrl: '/cmaps/',
  cMapPacked: true,
};

const DocumentMessage = ({ color, children }: { color: string; children: string }) => {
  return <div style={{ display: 'flex', justifyContent: 'center', padding: '20px', color }}>{children}</div>;
};

type ResumeDocumentProps = {
  width: number;
  showPage: boolean;
  onLoadSuccess: () => void;
};

export const ResumeDocument = ({ width, showPage, onLoadSuccess }: ResumeDocumentProps) => {
  return (
    <Document
      options={options}
      file={RESUME_URL}
      onLoadSuccess={onLoadSuccess}
      loading={<DocumentMessage color="#666">Loading PDF...</DocumentMessage>}
      error={<DocumentMessage color="#e74c3c">Failed to load PDF file.</DocumentMessage>}
    >
      {showPage && (
        <motion.div
          initial={{ filter: `blur(8px)` }}
          animate={{ filter: `blur(0px)` }}
          transition={{ delay: 0.25 }}
          style={{
            overflow: 'hidden',
            transformStyle: 'preserve-3d',
            borderRadius: '12px',
            boxShadow: '0 4px 24px rgba(0, 0, 0, 0.1)',
            backgroundColor: 'white',
            padding: '10px',
            width: 'fit-content',
          }}
        >
          <Page pageNumber={1} width={width} renderTextLayer={false} renderAnnotationLayer={false} />
        </motion.div>
      )}
    </Document>
  );
};
