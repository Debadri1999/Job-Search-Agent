import { useAppContext } from '../context/AppContext.jsx';
import { buildEmailDigestHtml } from '../utils/emailPreviewHtml.js';

function EmailPreview() {
  const { state } = useAppContext();
  const html = buildEmailDigestHtml(
    state.jobs || [],
    new Date().toLocaleString()
  );

  return (
    <div className="glass-panel rounded-2xl p-4">
      <h3 className="mb-2 text-sm font-semibold text-slate-100">
        Email digest preview
      </h3>
      <div className="h-80 overflow-auto rounded-xl bg-white">
        <iframe
          title="Email preview"
          srcDoc={html}
          className="h-full w-full border-none"
        />
      </div>
    </div>
  );
}

export default EmailPreview;

