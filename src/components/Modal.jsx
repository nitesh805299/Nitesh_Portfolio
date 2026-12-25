import React, { useEffect } from 'react';
import { ExternalLink, Printer, X } from 'lucide-react';

export default function Modal({ data, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!data) return null;

  return (
    <div
      className="modal-bg"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
        <span className="eyebrow">{data.eyebrow}</span>
        <h3>{data.title}</h3>
        <p>{data.desc}</p>

        {data.sectionsList?.map((sec) => (
          <div key={sec.heading}>
            <h4>{sec.heading}</h4>
            <ul>
              {sec.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}

        {data.highlights?.length > 0 && (
          <div>
            <h4>Key Highlights</h4>
            <ul>
              {data.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        )}

        {data.stack?.length > 0 && (
          <div>
            <h4>Tech Stack</h4>
            <div className="acc-tags" style={{ marginBottom: 0 }}>
              {data.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
        )}

        {data.note && (
          <p style={{ marginTop: 14, fontSize: '0.8rem', opacity: 0.8 }}>{data.note}</p>
        )}

        <div className="acc-actions" style={{ marginTop: 22 }}>
          {data.live && (
            <a className="acc-btn primary" href={data.live} target="_blank" rel="noopener noreferrer">
              <span>Live Demo</span>
              <ExternalLink size={14} />
            </a>
          )}
          {data.repo && (
            <a className="acc-btn" href={data.repo} target="_blank" rel="noopener noreferrer">
              <span>View GitHub Repo</span>
            </a>
          )}
          {data.showPrint && (
            <button className="acc-btn primary" type="button" onClick={() => window.print()}>
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
