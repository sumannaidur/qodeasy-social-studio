import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { KnowledgeSource } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import {
  FileText,
  Upload,
  Link as LinkIcon,
  CheckCircle2,
  Clock,
  Plus,
  ShieldCheck,
  Search,
  Database,
  Loader2
} from 'lucide-react';

export const KnowledgeView: React.FC = () => {
  const { knowledgeSources, addKnowledgeSource, currentUser, showToast } = useApp();
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [fileName, setFileName] = useState('');
  const [sourceType, setSourceType] = useState<KnowledgeSource['sourceType']>('upload');
  const [isUploading, setIsUploading] = useState(false);

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName.trim()) return;

    setIsUploading(true);
    setTimeout(() => {
      const newSource: KnowledgeSource = {
        id: 'ks_' + Date.now(),
        name: fileName.endsWith('.pdf') || fileName.endsWith('.docx') ? fileName : `${fileName}.pdf`,
        sourceType,
        status: 'ready',
        fileSize: '2.4 MB',
        pageCount: 10,
        ocrConfidence: 99,
        extractedUnitsCount: 20,
        uploadedBy: currentUser.name,
        uploadedAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC',
        accessClassification: 'internal'
      };

      addKnowledgeSource(newSource);
      setIsUploading(false);
      setShowUploadModal(false);
      setFileName('');
    }, 1200);
  };

  return (
    <div id="view-knowledge-sources" className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Internal Knowledge & Retrieval</h1>
          <p className="text-xs text-slate-500 mt-1">
            Authorised enterprise sources (PDF, DOCX, XLSX, SharePoint, Drive, Notion) indexed for location-aware evidence RAG search.
          </p>
        </div>

        <button
          id="knowledge-add-source-btn"
          onClick={() => setShowUploadModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs flex items-center gap-2 transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Knowledge Source</span>
        </button>
      </div>

      {/* Sources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {knowledgeSources.map(ks => (
          <div key={ks.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 hover:border-indigo-300 transition-all">
            <div className="flex items-start justify-between gap-2">
              <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                <FileText className="w-5 h-5" />
              </div>
              <StatusBadge status={ks.status} size="sm" />
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug">{ks.name}</h3>
              <span className="text-[10px] text-slate-400 font-mono block mt-1 uppercase">
                {ks.sourceType} • {ks.accessClassification}
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">OCR Confidence:</span>
                <span className="font-extrabold text-emerald-700">{ks.ocrConfidence}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Extracted Units:</span>
                <span className="font-bold text-slate-800">{ks.extractedUnitsCount} chunks</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Page Count:</span>
                <span className="font-bold text-slate-800">{ks.pageCount || 'N/A'} pages</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-100">
              <span>By: {ks.uploadedBy}</span>
              <span>{ks.uploadedAt}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Knowledge Source Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleUploadSubmit}
            className="bg-white rounded-2xl border border-slate-200 p-6 max-w-lg w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Ingest Knowledge Source</h3>
              <button type="button" onClick={() => setShowUploadModal(false)} className="text-slate-400 hover:text-slate-600">
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Source Type</label>
                <select
                  value={sourceType}
                  onChange={e => setSourceType(e.target.value as any)}
                  className="w-full border border-slate-200 rounded-xl p-2.5 font-semibold text-slate-800 outline-none"
                >
                  <option value="upload">File Upload (PDF, DOCX, XLSX, CSV, Markdown)</option>
                  <option value="sharepoint">Microsoft SharePoint Connector</option>
                  <option value="google_drive">Google Drive Workspace</option>
                  <option value="confluence">Atlassian Confluence Space</option>
                  <option value="website">Public Web Page URL</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Document Title or Connector Locator</label>
                <input
                  type="text"
                  required
                  value={fileName}
                  onChange={e => setFileName(e.target.value)}
                  placeholder="e.g. Q3_Enterprise_Security_Whitepaper.pdf"
                  className="w-full border border-slate-200 rounded-xl p-2.5 outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isUploading}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-xs flex items-center gap-2"
              >
                {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                <span>Start Ingestion & Indexing</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
