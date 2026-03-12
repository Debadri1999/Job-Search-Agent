export function buildEmailDigestHtml(jobs, generatedAt) {
  const topMatches = jobs.filter((j) => j.relevance_score >= 8);
  const strongMatches = jobs.filter(
    (j) => j.relevance_score >= 6.5 && j.relevance_score < 8
  );
  const worthReviewing = jobs.filter((j) => j.relevance_score < 6.5);

  const renderSection = (title, color, items) => {
    if (!items.length) return '';
    const rows = items
      .map(
        (job) => `
        <tr>
          <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; font-size: 13px; line-height: 1.5;">
            <div style="font-weight: 600; color: #111827;">${escapeHtml(
              job.title
            )}</div>
            <div style="color: #4b5563; margin-top: 2px;">
              ${escapeHtml(job.company)} • ${escapeHtml(job.location || '')}
            </div>
            <div style="margin-top: 4px; color: #6b7280; font-size: 12px;">
              Score: <span style="font-weight:600; color:${color};">${
                job.relevance_score?.toFixed
                  ? job.relevance_score.toFixed(1)
                  : job.relevance_score
              }</span>
              • Visa: ${escapeHtml(job.visa_risk || 'unknown')}
            </div>
            <div style="margin-top: 6px; color: #374151; font-size: 12px;">
              ${escapeHtml(
                (job.match_reasoning || '').slice(0, 180)
              )}${job.match_reasoning &&
        job.match_reasoning.length > 180
        ? '…'
        : ''}
            </div>
          </td>
          <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">
            <a href="${job.apply_link}" target="_blank" rel="noopener noreferrer"
              style="background-color:#2563eb;color:#ffffff;text-decoration:none;padding:8px 14px;border-radius:999px;font-size:13px;font-weight:600;display:inline-block;">
              Apply →
            </a>
          </td>
        </tr>
      `
      )
      .join('');

    return `
      <tr>
        <td colspan="2" style="padding: 16px 0 8px 0;">
          <div style="font-size: 14px; font-weight: 700; color: ${color};">
            ${title}
          </div>
        </td>
      </tr>
      ${rows}
    `;
  };

  return `
  <div style="background-color:#0f172a;padding:24px 0;">
    <table align="center" width="100%" cellpadding="0" cellspacing="0" role="presentation"
      style="max-width:600px;margin:0 auto;background-color:#ffffff;border-radius:16px;overflow:hidden;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
      <tr>
        <td style="padding:20px 24px;background:linear-gradient(135deg,#1d4ed8,#7c3aed);color:#ffffff;">
          <div style="font-size:18px;font-weight:700;">🔍 Job Hunter AI — Daily Digest</div>
          <div style="font-size:12px;margin-top:4px;opacity:0.9;">${escapeHtml(
            generatedAt
          )}</div>
          <div style="font-size:12px;margin-top:8px;opacity:0.9;">
            ${jobs.length} opportunities curated for you in the last 24 hours.
          </div>
        </td>
      </tr>

      <tr>
        <td style="padding:16px 24px 8px 24px;">
          <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
            <tr>
              ${statBox('🎯 Top Matches', topMatches.length, '#16a34a')}
              ${statBox('💼 Strong Matches', strongMatches.length, '#f59e0b')}
              ${statBox('📋 Worth Reviewing', worthReviewing.length, '#6b7280')}
            </tr>
          </table>
        </td>
      </tr>

      <tr>
        <td style="padding:8px 24px 24px 24px;">
          <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
            ${renderSection('🎯 Top Matches', '#16a34a', topMatches)}
            ${renderSection('💼 Strong Matches', '#f59e0b', strongMatches)}
            ${renderSection('📋 Worth Reviewing', '#4b5563', worthReviewing)}
          </table>
        </td>
      </tr>

      <tr>
        <td style="padding:16px 24px 20px 24px;border-top:1px solid #e5e7eb;text-align:center;">
          <div style="font-size:11px;color:#6b7280;">
            Powered by Job Hunter AI • Next digest in ~12 hours
          </div>
        </td>
      </tr>
    </table>
  </div>
  `;
}

function statBox(label, value, color) {
  return `
    <td style="width:33.33%;padding-right:8px;">
      <div style="background-color:#f9fafb;border-radius:12px;padding:10px 8px;text-align:left;border:1px solid #e5e7eb;">
        <div style="font-size:10px;color:#6b7280;text-transform:uppercase;letter-spacing:0.05em;">${label}</div>
        <div style="font-size:18px;font-weight:700;color:${color};margin-top:4px;">${value}</div>
      </div>
    </td>
  `;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

