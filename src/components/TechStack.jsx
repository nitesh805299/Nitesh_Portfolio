import React, { useState } from 'react';
import { STACK_CATEGORIES, STACK_ELEMENTS } from '../data/stackData';

export default function TechStack() {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(
    STACK_ELEMENTS.find((e) => e.sym === 'Jv') || STACK_ELEMENTS[0]
  );

  return (
    <section className="block section-bg-wrap" id="stack">
      <div className="container">
        <div className="reveal">
          <span className="eyebrow">// 02 • Technical Stack</span>
          <h2 className="sec-heading">
            The periodic table <span className="serif-it">of my stack.</span>
          </h2>
          <p className="sec-sub">
            Hover or click any tile to illuminate its full color and explore what it does inside the side panel.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="stack-filters reveal" role="tablist" aria-label="Filter tech stack">
          {STACK_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`stack-filter-btn ${category === cat ? 'active' : ''}`}
              onClick={() => {
                setCategory(cat);
                if (cat !== 'All' && selected.category !== cat) {
                  const first = STACK_ELEMENTS.find((e) => e.category === cat);
                  if (first) setSelected(first);
                }
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 7-column layout on desktop: 6×6 Periodic Grid + side panel spanning exact middle rows 2–4 (tiles 12, 18, 24) */}
        <div className="periodic-grid-wrap reveal">
          {STACK_ELEMENTS.map((el, idx) => {
            const matches = category === 'All' || el.category === category;
            const isSelected = selected.sym === el.sym;
            const col = (idx % 6) + 1;
            return (
              <button
                key={el.sym}
                type="button"
                className={`pt-tile pt-row-${el.row} pt-col-${col} ${el.darkText ? 'dark-ink' : ''} ${matches ? '' : 'dimmed'} ${isSelected ? 'selected' : ''}`}
                style={{ '--tile-accent': el.color }}
                onClick={() => setSelected(el)}
                onMouseEnter={() => {
                  if (matches) setSelected(el);
                }}
              >
                <span className="pt-num">{String(el.num).padStart(2, '0')}</span>
                <span className="pt-sym">{el.sym}</span>
                <span className="pt-name">{el.name}</span>
              </button>
            );
          })}

          {/* Compact 3-row Detail Card aligned exactly with tiles 12, 18, and 24 */}
          <aside className="liquid-glass pt-detail-card" style={{ '--tile-accent': selected.color }}>
            <div className="pt-bg-watermark" aria-hidden="true">
              {selected.logo ? (
                <img
                  key={selected.sym}
                  src={selected.logo}
                  alt=""
                  className="pt-wm-img"
                />
              ) : (
                <span key={selected.sym} className="pt-wm-text">
                  {selected.customMark || selected.sym}
                </span>
              )}
            </div>

            <div className="pt-detail-inner">
              <span className="pt-detail-pill">
                {String(selected.num).padStart(2, '0')} • {selected.category}
              </span>
              <h3 className="pt-detail-title">{selected.name}</h3>
              <p className="pt-detail-desc">{selected.desc}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
