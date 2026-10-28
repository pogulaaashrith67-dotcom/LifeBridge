import React, { useState, useEffect } from 'react';
import {
  FileText,
  Copy,
  Save,
  Printer,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Scale,
  Sparkles
} from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { LegalDraft } from '../../types';

export const LetterGenerator: React.FC = () => {
  const { user } = useAuth();
  const [drafts, setDrafts] = useState<LegalDraft[]>([]);
  const [selectedDraftId, setSelectedDraftId] = useState<string | null>(null);

  // Form Fields
  const [draftTitle, setDraftTitle] = useState('Consumer Notice - Defective Goods');
  const [recipient, setRecipient] = useState('Grievance Officer, ABC Retail Private Limited');
  const [issueCategory, setIssueCategory] = useState('Defective Electronics / Refusal of Refund');
  const [incidentDate, setIncidentDate] = useState('2026-10-10');
  const [referenceNumber, setReferenceNumber] = useState('INV-99214');
  const [description, setDescription] = useState(
    'Purchased a laptop on October 10th which failed to power on within 48 hours of delivery. Despite contacting customer support on three separate occasions, no technician visit or refund was initiated.'
  );
  const [previousActions, setPreviousActions] = useState(
    'Raised ticket #8841 via customer support portal and sent emails on October 12th and 14th without substantive response.'
  );
  const [desiredResolution, setDesiredResolution] = useState(
    'Full refund of the purchase amount (₹45,000) or immediate replacement with a sealed defect-free unit within 15 business days.'
  );
  const [senderName, setSenderName] = useState(user?.name || 'Your Full Name');
  const [senderAddress, setSenderAddress] = useState('Bengaluru, Karnataka | Phone: +91 98765 43210');

  // Generated letter preview & editing
  const [letterContent, setLetterContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchDrafts = async () => {
    if (!user) return;
    try {
      const res = await api.get('/legal/drafts');
      if (res.data?.success) {
        setDrafts(res.data.drafts);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchDrafts();
  }, [user]);

  const handleGenerateLetter = async () => {
    setLoading(true);
    try {
      const res = await api.post('/legal/generate-letter', {
        recipient,
        issueCategory,
        incidentDate,
        referenceNumber,
        description,
        previousActions,
        desiredResolution,
        senderName,
        senderAddress
      });
      if (res.data?.success) {
        setLetterContent(res.data.letterText);
        setNotification({ type: 'success', text: 'Letter formatted successfully. You can edit the text directly.' });
      }
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message || 'Failed to generate letter.' });
    } finally {
      setLoading(false);
      setTimeout(() => setNotification(null), 3500);
    }
  };

  // Generate on first mount
  useEffect(() => {
    handleGenerateLetter();
  }, []);

  const handleSaveDraft = async () => {
    if (!user) {
      setNotification({ type: 'error', text: 'Please sign in to save legal drafts to your account.' });
      return;
    }

    if (!letterContent.trim()) {
      setNotification({ type: 'error', text: 'Please generate or enter letter content before saving.' });
      return;
    }

    setSaving(true);
    const payload = {
      draftTitle,
      issueCategory,
      recipient,
      incidentDate,
      referenceNumber,
      description,
      previousActions,
      desiredResolution,
      checklist: ['Invoice Copy', 'Customer Support Chat Transcripts', 'Payment Receipt'],
      draftContent: letterContent
    };

    try {
      if (selectedDraftId) {
        await api.patch(`/legal/drafts/${selectedDraftId}`, payload);
        setNotification({ type: 'success', text: 'Draft updated in database.' });
      } else {
        const res = await api.post('/legal/drafts', payload);
        if (res.data?.draft?._id) {
          setSelectedDraftId(res.data.draft._id);
        }
        setNotification({ type: 'success', text: 'Draft saved to database.' });
      }
      fetchDrafts();
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message || 'Failed to save.' });
    } finally {
      setSaving(false);
      setTimeout(() => setNotification(null), 3000);
    }
  };

  const handleLoadDraft = (d: LegalDraft) => {
    setSelectedDraftId(d._id);
    setDraftTitle(d.draftTitle);
    setIssueCategory(d.issueCategory);
    setRecipient(d.recipient);
    setIncidentDate(d.incidentDate || '');
    setReferenceNumber(d.referenceNumber || '');
    setDescription(d.description);
    setPreviousActions(d.previousActions || '');
    setDesiredResolution(d.desiredResolution || '');
    setLetterContent(d.draftContent);
    setNotification({ type: 'success', text: `Loaded draft "${d.draftTitle}".` });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDeleteDraft = async () => {
    if (!selectedDraftId) return;
    if (!confirm('Are you sure you want to delete this draft?')) return;

    try {
      await api.delete(`/legal/drafts/${selectedDraftId}`);
      setSelectedDraftId(null);
      fetchDrafts();
      setNotification({ type: 'success', text: 'Draft deleted.' });
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message || 'Failed to delete draft.' });
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(letterContent);
    setNotification({ type: 'success', text: 'Letter copied to clipboard.' });
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header and Actions */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 text-cyan-800 text-xs font-semibold uppercase tracking-wider mb-2">
            <Scale className="w-4 h-4" />
            Formal Notice & Grievance Drafter
          </div>
          <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight">Complaint Letter Generator</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {drafts.length > 0 && (
            <select
              onChange={(e) => {
                const found = drafts.find(d => d._id === e.target.value);
                if (found) handleLoadDraft(found);
              }}
              value={selectedDraftId || ''}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium text-slate-700 bg-white"
            >
              <option value="">Load Saved Draft ({drafts.length})</option>
              {drafts.map(d => (
                <option key={d._id} value={d._id}>
                  {d.draftTitle} ({new Date(d.updatedAt).toLocaleDateString()})
                </option>
              ))}
            </select>
          )}

          <button
            onClick={handleSaveDraft}
            disabled={saving}
            className="px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-400" /> : <Save className="w-3.5 h-3.5" />}
            {selectedDraftId ? 'Update in DB' : 'Save Draft to DB'}
          </button>

          <button
            onClick={handleCopy}
            className="px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Copy className="w-3.5 h-3.5" /> Copy Text
          </button>

          <button
            onClick={() => window.print()}
            className="px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Printer className="w-3.5 h-3.5" /> Print / Export PDF
          </button>

          {selectedDraftId && (
            <button
              onClick={handleDeleteDraft}
              className="p-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs transition-colors"
              title="Delete draft"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {notification && (
        <div
          className={`p-3.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
            notification.type === 'success' ? 'bg-teal-50 text-teal-800 border border-teal-200' : 'bg-red-50 text-red-700 border border-red-200'
          }`}
        >
          <Sparkles className="w-4 h-4 text-teal-600 shrink-0" />
          {notification.text}
        </div>
      )}

      {/* Main Grid: Inputs Left, Output Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Inputs */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-navy-900">Particulars & Dispute Details</h2>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Draft Label / Title</label>
            <input
              type="text"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Recipient (Company / Authority)</label>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="e.g. Grievance Officer, XYZ Services Ltd"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Issue Category</label>
            <input
              type="text"
              value={issueCategory}
              onChange={(e) => setIssueCategory(e.target.value)}
              placeholder="e.g. Defective Goods / Non-Payment of Salary"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Incident Date</label>
              <input
                type="text"
                value={incidentDate}
                onChange={(e) => setIncidentDate(e.target.value)}
                placeholder="2026-10-10"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Order / Ref Number</label>
              <input
                type="text"
                value={referenceNumber}
                onChange={(e) => setReferenceNumber(e.target.value)}
                placeholder="Optional Ref #"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Description of Grievance</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Previous Actions Undertaken</label>
            <textarea
              rows={2}
              value={previousActions}
              onChange={(e) => setPreviousActions(e.target.value)}
              placeholder="Emails sent, customer support calls, etc."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Remedy / Desired Resolution</label>
            <textarea
              rows={2}
              value={desiredResolution}
              onChange={(e) => setDesiredResolution(e.target.value)}
              placeholder="Refund, compensation, or immediate service"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Sender Name</label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Sender Contact</label>
              <input
                type="text"
                value={senderAddress}
                onChange={(e) => setSenderAddress(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs bg-white"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleGenerateLetter}
            disabled={loading}
            className="w-full py-2.5 bg-navy-900 text-white rounded-xl text-xs font-semibold hover:bg-navy-800 transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin text-teal-400" /> : 'Regenerate Draft Template'}
          </button>
        </div>

        {/* Output Panel (Editable) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Formal Correspondence Output</h2>
              <p className="text-xs text-slate-400">Directly editable before printing or saving.</p>
            </div>
            <span className="text-[10px] font-mono uppercase bg-slate-100 px-2 py-0.5 rounded text-slate-600">
              Draft Mode
            </span>
          </div>

          <textarea
            rows={22}
            value={letterContent}
            onChange={(e) => setLetterContent(e.target.value)}
            className="w-full p-4 rounded-2xl border border-slate-300 font-mono text-xs sm:text-sm leading-relaxed text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50/50"
          />

          <div className="p-3.5 rounded-xl bg-slate-100 text-slate-600 text-xs leading-relaxed">
            <strong>Important Notice:</strong> Saving this draft in LifeBridge stores the document securely in your private account. It does not automatically dispatch emails or file complaints with courts or authorities.
          </div>
        </div>
      </div>
    </div>
  );
};
