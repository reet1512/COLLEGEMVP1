import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { StorageService } from '../services/storageService';
import { extractTextFromImage, summarizeNote } from '../services/geminiService';
import { Note } from '../types';
import { Save, ArrowLeft, Camera, Loader2, Sparkles, Image as ImageIcon, FileText, X } from 'lucide-react';

export const NoteEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const user = StorageService.getUser() || { id: 'default_user', username: 'Student' };
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [isOCR, setIsOCR] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize
  useEffect(() => {
    const loadNote = async () => {
      if (id && id !== 'new') {
        setLoading(true);
        try {
          const note = await StorageService.getNote(id);
          if (note) {
            setTitle(note.title);
            setBody(note.body);
            setIsOCR(note.isOCR);
          } else {
            navigate('/');
          }
        } catch (err) {
          console.error(err);
          setError('Failed to load note');
        } finally {
          setLoading(false);
        }
      }
    };
    loadNote();
  }, [id, navigate]);

  const handleSave = async () => {
    if (!title.trim() || !body.trim() || !user) return;

    setLoading(true);
    try {
      if (id === 'new') {
        await StorageService.createNote({
          userId: user.id,
          title,
          body,
          isOCR
        });
      } else if (id) {
        await StorageService.updateNote(id, { title, body });
      }
      navigate('/');
    } catch (err) {
      console.error(err);
      setError('Failed to save note');
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsScanning(true);
    setError(null);

    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        try {
          // Use Gemini for OCR
          const extractedText = await extractTextFromImage(base64String, file.type);

          setBody(prev => {
            const separator = prev ? '\n\n--- OCR Scan Result ---\n' : '';
            return prev + separator + extractedText;
          });
          setIsOCR(true);

          if (!title) {
            setTitle(`Scanned Note ${new Date().toLocaleDateString()}`);
          }
        } catch (ocrError) {
          console.error(ocrError);
          setError("Failed to extract text. Please ensure the image is clear.");
        } finally {
          setIsScanning(false);
          // Reset input
          if (fileInputRef.current) fileInputRef.current.value = '';
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error(err);
      setError("Error processing image file.");
      setIsScanning(false);
    }
  };

  const handleSummarize = async () => {
    if (!title.trim() || !body.trim()) {
      setError('Please add content to your note before summarizing.');
      return;
    }

    setIsSummarizing(true);
    setError(null);

    try {
      const generatedSummary = await summarizeNote(title, body);
      setSummary(generatedSummary);
      setShowSummary(true);
    } catch (err) {
      console.error(err);
      setError('Failed to generate summary. Please try again.');
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
      {/* Header Actions */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back</span>
        </button>

        <div className="flex gap-3">
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isScanning || loading}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors disabled:opacity-50 font-medium shadow-sm"
          >
            {isScanning ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Camera className="w-4 h-4" />
            )}
            <span className="hidden sm:inline">{isScanning ? 'Scanning...' : 'Scan Image'}</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />

          <button
            onClick={handleSummarize}
            disabled={isSummarizing || loading || !title.trim() || !body.trim()}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all disabled:opacity-50 font-medium shadow-md disabled:shadow-none"
          >
            {isSummarizing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <FileText className="w-4 h-4" />
            )}
            <span className="hidden sm:inline">{isSummarizing ? 'Summarizing...' : 'AI Summary'}</span>
          </button>


          <button
            onClick={handleSave}
            disabled={loading || isScanning || !title.trim() || !body.trim()}
            className="flex items-center gap-2 px-6 py-2 bg-primary hover:bg-blue-700 text-white rounded-lg transition-colors shadow-md disabled:opacity-50 disabled:shadow-none font-medium"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save
          </button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
        {error && (
          <div className="bg-red-50 text-red-600 px-6 py-3 text-sm border-b border-red-100 flex items-center gap-2">
            <span>⚠️</span> {error}
          </div>
        )}

        <div className="p-6 border-b border-slate-100">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note Title"
            className="w-full text-3xl font-bold text-slate-900 placeholder:text-slate-300 outline-none bg-transparent"
          />
          <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
            <span>{new Date().toLocaleDateString()}</span>
            {isOCR && (
              <span className="flex items-center gap-1 text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                <Sparkles className="w-3 h-3" /> Scanned
              </span>
            )}
          </div>
        </div>

        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={isScanning ? "Extracting text from image..." : "Start typing or scan an image to extract text..."}
          className={`flex-1 w-full p-6 resize-none outline-none text-lg leading-relaxed text-slate-700 placeholder:text-slate-300 ${isScanning ? 'animate-pulse bg-slate-50' : ''}`}
        />

        {isScanning && (
          <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center z-10 backdrop-blur-sm">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-slate-200 border-t-primary rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <ImageIcon className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="mt-4 font-semibold text-slate-800">Processing Image</h3>
            <p className="text-slate-500 text-sm">Using Gemini AI to extract text...</p>
          </div>
        )}
      </div>

      {/* AI Summary Modal */}
      {showSummary && summary && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn"
          onClick={() => setShowSummary(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-6 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">AI Summary</h2>
                    <p className="text-purple-100 text-sm mt-1">Generated by Gemini AI</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSummary(false)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(80vh-140px)]">
              <div className="prose prose-slate max-w-none">
                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-100">
                  <h3 className="text-lg font-semibold text-slate-800 mb-3 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-purple-600" />
                    Summary of: {title}
                  </h3>
                  <div
                    className="text-slate-700 leading-relaxed whitespace-pre-wrap"
                    dangerouslySetInnerHTML={{
                      __html: summary.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                        .replace(/\*(.*?)\*/g, '<em>$1</em>')
                        .replace(/^- (.+)$/gm, '• $1')
                        .replace(/\n/g, '<br/>')
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(summary);
                  alert('Summary copied to clipboard!');
                }}
                className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-100 transition-colors font-medium"
              >
                Copy Summary
              </button>
              <button
                onClick={() => setShowSummary(false)}
                className="px-6 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all font-medium shadow-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};