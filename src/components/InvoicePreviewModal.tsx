import React from 'react';
import { X, FileDown, ExternalLink } from 'lucide-react';
import type { InvoiceInfo } from '../types/order';


interface InvoicePreviewModalProps {
  invoice: InvoiceInfo;
  isOpen: boolean;
  onClose: () => void;
}

export const InvoicePreviewModal: React.FC<InvoicePreviewModalProps> = ({
  invoice,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm sm:text-base font-semibold text-slate-900">
              Счёт {invoice.number} ({invoice.filename})
            </h3>
            <p className="text-xs text-slate-500">{invoice.note}</p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={invoice.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">В новой вкладке</span>
            </a>
            <a
              href={invoice.url}
              download={invoice.filename}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Скачать PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Закрыть"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-100">
          <iframe
            src={invoice.url}
            title={`Счёт ${invoice.number}`}
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
};
