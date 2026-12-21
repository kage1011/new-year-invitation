/**
 * summary-car.ts — Toa 1: Tóm tắt (Lời chào, tinh thần buổi tiệc và 3 điểm nhấn)
 */

import type { EventInfo } from '../types.js';
import { escapeHtml } from '../data.js';
import { ICONS, renderBlossomSvg } from './svg-assets.js';

const HIGHLIGHT_ICONS = [ICONS.camera, ICONS.utensils, ICONS.gift];

export function renderSummaryCar(event: EventInfo): string {
  const highlights = (event.highlights || []).slice(0, 3);
  const cardsHtml = highlights
    .map(
      (item, idx) => `
        <article class="highlight-card">
          <div class="highlight-icon">${HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length]}</div>
          <div class="highlight-index">Điểm nhấn 0${idx + 1}</div>
          <h3 class="highlight-title">${escapeHtml(item.title)}</h3>
          <p class="highlight-desc">${escapeHtml(item.description)}</p>
        </article>
      `
    )
    .join('');

  return `
    <section class="train-car" id="car-1" data-car-index="1" aria-label="Toa 1 - Tóm tắt">
      <div class="car-inner">
        <div class="carriage-shell">
          <span class="car-connector left" aria-hidden="true"></span>
          <div class="car-blossom-deco">${renderBlossomSvg('gold', 54)}</div>

          <header class="car-header">
            <div>
              <div class="car-eyebrow">${ICONS.ticket} Toa 01 • Tóm tắt hành trình</div>
              <h2 class="car-title">Lời chào từ Ban Tổ Chức</h2>
            </div>
            <span class="badge">${escapeHtml(event.spiritBadge || 'Gắn kết • Bứt phá • Rực rỡ')}</span>
          </header>

          <div class="summary-hero-card">
            <h3 class="summary-greeting-title">${escapeHtml(event.greetingTitle)}</h3>
            <p class="summary-greeting-body">${escapeHtml(event.greetingBody)}</p>
          </div>

          <div class="highlights-grid">
            ${cardsHtml}
          </div>

          <div style="margin-top: 22px; display:flex; justify-content:flex-end;">
            <button type="button" class="btn btn-gold btn-sm" data-car-target="2">
              Tiếp tục tới Toa 02 ${ICONS.arrowRight}
            </button>
          </div>
          <span class="car-connector right" aria-hidden="true"></span>
        </div>
      </div>
    </section>
  `;
}
