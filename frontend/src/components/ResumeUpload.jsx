import { useState } from 'react';
import { UploadCloud } from 'lucide-react';
import { useAppContext } from '../context/AppContext.jsx';
import { uploadResumes } from '../utils/api.js';

function ResumeUpload() {
  const { state, dispatch, setSettings } = useAppContext();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const onFilesSelected = async (files) => {
    if (!files || !files.length) return;
    const formData = new FormData();
    Array.from(files)
      .slice(0, 3)
      .forEach((file) => formData.append('files', file));

    try {
      setUploading(true);
      setError(null);
      const res = await uploadResumes(formData);
      dispatch({ type: 'SET_RESUMES', resumes: res.resumes || [] });
    } catch (err) {
      setError(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-2xl p-5 space-y-4">
        <h2 className="text-base font-heading font-semibold text-slate-50">
          Resumes & email settings
        </h2>
        <p className="text-xs text-slate-300">
          Upload up to 3 tailored resumes and configure where job digests should be
          sent. Each job will be matched against all 3 resumes.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <div
            className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-500/60 bg-slate-900/60 px-4 py-6 text-center cursor-pointer hover:border-electric transition"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              onFilesSelected(e.dataTransfer.files);
            }}
          >
            <UploadCloud className="h-6 w-6 text-electric" />
            <p className="text-xs text-slate-200">
              Drag and drop your resumes here
            </p>
            <p className="text-[11px] text-slate-400">
              PDF, DOCX, or TXT • up to 3 files
            </p>
            <label className="mt-2 inline-flex cursor-pointer items-center rounded-full bg-electric px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-blue-500 transition">
              Browse files
              <input
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx,.txt"
                multiple
                onChange={(e) => onFilesSelected(e.target.files)}
              />
            </label>
            {uploading && (
              <p className="text-[11px] text-slate-400 mt-2">
                Parsing resumes…
              </p>
            )}
            {error && (
              <p className="text-[11px] text-rose-300 mt-2">{error}</p>
            )}
          </div>

          <div className="space-y-3 text-xs">
            {['Resume 1 (e.g. Analytics Engineer)', 'Resume 2 (e.g. Data Scientist)', 'Resume 3 (e.g. Data Engineer)'].map(
              (label, idx) => {
                const file = state.resumes[idx];
                return (
                  <div
                    key={label}
                    className="rounded-xl border border-white/10 bg-slate-900/60 p-3"
                  >
                    <div className="text-[11px] text-slate-400 mb-1">
                      {label}
                    </div>
                    {file ? (
                      <>
                        <div className="text-slate-200 text-xs">
                          {file.filename}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {file.chars_extracted} characters parsed
                        </div>
                        <div className="mt-2 rounded bg-slate-950/70 p-2 text-[10px] text-slate-300 max-h-24 overflow-auto">
                          {file.preview}
                        </div>
                      </>
                    ) : (
                      <div className="text-[11px] text-slate-500">
                        Not uploaded yet
                      </div>
                    )}
                  </div>
                );
              }
            )}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 pt-2 border-t border-white/5">
          <div className="space-y-2 text-xs">
            <label className="block text-[11px] text-slate-300">
              Digest email address
            </label>
            <input
              type="email"
              value={state.settings.email}
              onChange={(e) => setSettings({ email: e.target.value })}
              placeholder="you@purdue.edu"
              className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-electric focus:outline-none"
            />
            <p className="text-[11px] text-slate-500">
              Used for on-demand digests and optional 12-hour scheduled digests.
            </p>
          </div>
          <div className="space-y-2 text-xs">
            <label className="block text-[11px] text-slate-300">
              Auto-digest
            </label>
            <label className="inline-flex items-center gap-2 text-slate-300">
              <input
                type="checkbox"
                checked={state.settings.autoDigest}
                onChange={(e) =>
                  setSettings({ autoDigest: e.target.checked })
                }
                className="h-3 w-3 rounded border-slate-500 bg-slate-900 text-electric"
              />
              <span>Send digest every 12 hours (8am & 8pm)</span>
            </label>
            <p className="text-[11px] text-slate-500">
              Configure backend schedule once deployed and API keys are in place.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumeUpload;

