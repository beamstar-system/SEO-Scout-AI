import React, { useEffect, useState } from 'react';
import { Lead, OutreachDraft } from '../types';
import { generateOutreachEmail } from '../services/geminiService';

interface OutreachModalProps {
  lead: Lead | null;
  onClose: () => void;
}

export const OutreachModal: React.FC<OutreachModalProps> = ({ lead, onClose }) => {
  const [draft, setDraft] = useState<OutreachDraft | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (lead) {
      setDraft(null);
      setCopied(false);
      setIsGenerating(true);
      generateOutreachEmail(lead).then((generatedDraft) => {
        setDraft(generatedDraft);
        setIsGenerating(false);
      });
    }
  }, [lead]);

  const handleCopy = () => {
    if (draft) {
      const text = `Subject: ${draft.subject}\n\n${draft.body}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!lead) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Drafting Outreach</h3>
            <p className="text-sm text-slate-500">Target: {lead.name}</p>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {isGenerating ? (
            <div className="flex flex-col items-center justify-center h-48 space-y-4">
              <div className="relative w-12 h-12">
                 <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-200 rounded-full"></div>
                 <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
              </div>
              <p className="text-slate-600 font-medium">Analyzing SEO data & writing email...</p>
            </div>
          ) : draft ? (
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Subject Line</label>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 font-medium">
                  {draft.subject}
                </div>
              </div>
              
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Email Body</label>
                <textarea
                  className="w-full p-4 bg-white border border-slate-200 rounded-lg text-slate-700 min-h-[200px] focus:ring-2 focus:ring-indigo-500 outline-none leading-relaxed resize-none"
                  value={draft.body}
                  readOnly
                />
              </div>
            </div>
          ) : (
             <div className="text-center text-red-500">Failed to generate draft.</div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded-lg font-medium transition-colors"
          >
            Close
          </button>
          {draft && (
            <button
              onClick={handleCopy}
              className={`px-4 py-2 rounded-lg font-medium text-white transition-all flex items-center gap-2
                ${copied ? 'bg-green-600' : 'bg-indigo-600 hover:bg-indigo-700'}`}
            >
              {copied ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                  Copy to Clipboard
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};