/**
 * message-car.ts — Toa 5: Tìm lời nhắn riêng thông minh
 * Hỗ trợ tìm theo:
 * - Mã nhân viên (VD: NV002)
 * - Tên tiếng Việt có hoặc không dấu (VD: Vũ Quang Nam / vu quang nam / quang nam / nam)
 * - Tên tiếng Anh (VD: Peter)
 * Kèm gợi ý nhanh (autocomplete) ngay khi gõ để chọn tức thì mà không lộ nội dung lời chúc.
 */

import type { Employee, EventData, EventInfo } from '../types.js';
import { escapeHtml, findEmployees, sanitizeImageSrc } from '../data.js';
import { ICONS, renderBlossomSvg, renderEnvelopeSealSvg, renderHangingCardArtSvg } from './svg-assets.js';
import { showToast } from './toast.js';

function formatEmployeeDisplayName(emp: Employee): string {
  return emp.tenTiengAnh ? `${emp.hoTen} (${emp.tenTiengAnh})` : emp.hoTen;
}

/** Chọn ảnh treo trên thiệp: ưu tiên ảnh riêng của nhân viên, rồi đến ảnh sự kiện/team, mặc định là tranh SVG Tết 2027 */
function renderCardHangingPhoto(emp: Employee, event: EventInfo | undefined): string {
  const candidates = [emp.hinhAnh, event?.heroImageUrl, ...(event?.teamPhotos || [])];
  const validSrc = candidates.map((u) => sanitizeImageSrc(u)).find(Boolean);

  const mediaHtml = validSrc
    ? `<img src="${escapeHtml(validSrc)}" alt="Ảnh kỷ niệm dành cho ${escapeHtml(emp.hoTen)}" loading="lazy" />`
    : renderHangingCardArtSvg();

  return `
    <figure class="card-hanging-photo" aria-label="Hình ảnh kỷ niệm treo trên thiệp">
      <span class="photo-clip" aria-hidden="true"></span>
      <div class="card-photo-inner">${mediaHtml}</div>
      <figcaption class="card-photo-caption">${emp.hinhAnh ? escapeHtml(emp.maNV) : '2026 → 2027'}</figcaption>
    </figure>
  `;
}

function renderEnvelopeCard(emp: Employee, event: EventInfo | undefined): string {
  const eventName = event?.name || 'Chuyến Tàu Tất Niên 2026 → 2027';
  return `
    <div class="hanging-card-scene">
      <div class="hanging-rod" aria-hidden="true">
        <span class="rod-ornament left"></span>
        <span class="rod-ornament right"></span>
      </div>

      <div class="hanging-card-sway">
        <div class="hanging-strings" aria-hidden="true">
          <span class="hanging-string"></span>
          <span class="hanging-string"></span>
        </div>

        <article class="lucky-envelope hanging-greeting-card" aria-label="Lời nhắn riêng dành cho ${escapeHtml(emp.hoTen)}">
          <div class="envelope-header">
            <div>
              <div class="envelope-kicker">Thiệp Thông Điệp • Vé Tàu Danh Dự</div>
              <div class="envelope-event-name">${escapeHtml(eventName)}</div>
            </div>
            <span class="envelope-code">${escapeHtml(emp.maNV)}</span>
          </div>

          <div class="envelope-body">
            <div class="envelope-top-row">
              <div class="envelope-recipient-info">
                <h3 class="envelope-name">
                  ${escapeHtml(emp.hoTen)}
                  ${emp.tenTiengAnh ? `<span class="envelope-en-name">${escapeHtml(emp.tenTiengAnh)}</span>` : ''}
                </h3>
                <div class="envelope-dept">${escapeHtml(emp.boPhan || 'Thành viên chuyến tàu')}</div>
                <div class="envelope-seal-inline">${renderEnvelopeSealSvg()}</div>
              </div>
              ${renderCardHangingPhoto(emp, event)}
            </div>

            <div class="envelope-message-card">
              <p>${escapeHtml(emp.loiNhan || 'Chúc bạn một năm mới 2027 an khang, rực rỡ và tràn đầy niềm vui!')}</p>
            </div>
          </div>

          <div class="envelope-footer">
            <span>Chúc mừng năm mới Đinh Mùi 2027</span>
            <span style="display:inline-flex;align-items:center;gap:5px;">${ICONS.sparkles} Hẹn gặp tại sảnh tiệc!</span>
          </div>
        </article>
      </div>
    </div>
  `;
}

export function renderMessageCar(data: EventData): string {
  const sampleEmployees = (data.employees || []).slice(0, 3);
  const sampleChips = sampleEmployees
    .map((emp) => {
      const chipQuery = emp.tenTiengAnh || emp.maNV;
      const chipLabel = emp.tenTiengAnh
        ? `${emp.tenTiengAnh} (${emp.hoTen.split(' ').slice(-1)[0]})`
        : `${emp.maNV} • ${emp.hoTen.split(' ').slice(-2).join(' ')}`;
      return `
        <button type="button" class="sample-chip" data-sample-query="${escapeHtml(chipQuery)}">
          ${escapeHtml(chipLabel)}
        </button>
      `;
    })
    .join('');

  return `
    <section class="train-car" id="car-5" data-car-index="5" aria-label="Toa 5 - Tìm lời nhắn riêng">
      <div class="car-inner">
        <div class="carriage-shell">
          <span class="car-connector left" aria-hidden="true"></span>
          <div class="car-blossom-deco">${renderBlossomSvg('gold', 54)}</div>

          <header class="car-header">
            <div>
              <div class="car-eyebrow">${ICONS.mail} Toa 05 • Trạm cuối đặc biệt</div>
              <h2 class="car-title">Tìm lời nhắn riêng của bạn</h2>
              <p class="car-subtitle">Nhập mã nhân viên, tên tiếng Việt (đầy đủ hoặc tên ngắn, không dấu) hay tên tiếng Anh đều được.</p>
            </div>
          </header>

          <div class="message-layout">
            <div class="search-panel">
              <form id="employee-search-form" novalidate>
                <label class="search-label" for="employee-query-input">Mã NV / Tên tiếng Việt / Tên tiếng Anh</label>
                <div class="search-input-wrap">
                  <div class="search-input-row">
                    <input
                      id="employee-query-input"
                      class="search-input"
                      type="text"
                      placeholder="VD: NV002, vu quang nam, nam, hoặc peter"
                      autocomplete="off"
                      aria-autocomplete="list"
                      aria-controls="employee-suggestions"
                    />
                    <button type="submit" class="btn btn-primary">
                      ${ICONS.search} Mở phong bao
                    </button>
                  </div>
                  <div class="autocomplete-list" id="employee-suggestions" role="listbox" aria-label="Gợi ý hành khách"></div>
                </div>
              </form>

              <p class="search-hint">
                Ví dụ: <strong>Vũ Quang Nam</strong> có thể gõ <em>nam</em>, <em>quang nam</em>, <em>vu quang nam</em>, mã <em>NV002</em> hoặc tên tiếng Anh <em>peter</em>.
              </p>

              ${
                sampleChips
                  ? `<div class="search-hint" style="margin-top:14px;color:var(--text-secondary);">Thử nhanh với dữ liệu mẫu:</div>
                     <div class="sample-chips">${sampleChips}</div>`
                  : ''
              }

              <div class="multiple-matches" id="multiple-matches-list" aria-live="polite"></div>
            </div>

            <div class="message-stage" id="message-stage" aria-live="polite">
              <div class="ticket-placeholder">
                <div class="ticket-placeholder-icon">${ICONS.mail}</div>
                <h3 style="font-size:1.1rem;font-weight:700;color:var(--text-cream);">Phong bao của bạn đang chờ mở</h3>
                <p style="font-size:0.9rem;color:var(--text-secondary);max-width:340px;">
                  Nhập Mã NV, tên tiếng Việt hoặc tên tiếng Anh bên cạnh để nhận tấm vé lưu niệm và lời chúc năm mới 2027.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function bindMessageCarEvents(data: EventData): void {
  const form = document.getElementById('employee-search-form') as HTMLFormElement | null;
  const input = document.getElementById('employee-query-input') as HTMLInputElement | null;
  const stage = document.getElementById('message-stage');
  const matchesList = document.getElementById('multiple-matches-list');
  const suggestionsEl = document.getElementById('employee-suggestions');

  if (!form || !input || !stage || !matchesList || !suggestionsEl) return;

  let suggestTimer: number | null = null;

  function celebrate(): void {
    const rect = stage!.getBoundingClientRect();
    window.dispatchEvent(
      new CustomEvent('tatnien:celebrate', {
        detail: { x: rect.left + rect.width / 2, y: rect.top + rect.height * 0.35, count: 34 }
      })
    );
  }

  function hideSuggestions(): void {
    suggestionsEl!.innerHTML = '';
    suggestionsEl!.classList.remove('is-open');
  }

  function showEmployee(emp: Employee): void {
    hideSuggestions();
    stage!.innerHTML = renderEnvelopeCard(emp, data.event);
    celebrate();
    showToast(`Đã mở lời nhắn dành cho ${formatEmployeeDisplayName(emp)}!`, 'success');
  }

  /** Render gợi ý autocomplete (không lộ lời nhắn riêng) */
  function renderSuggestions(rawQuery: string): void {
    const trimmed = rawQuery.trim();
    if (!trimmed) {
      hideSuggestions();
      return;
    }
    const found = findEmployees(data.employees || [], trimmed).slice(0, 5);
    if (found.length === 0) {
      hideSuggestions();
      return;
    }
    suggestionsEl!.innerHTML = found
      .map(
        (emp, idx) => `
          <button type="button" class="autocomplete-item" role="option" data-suggest-idx="${idx}">
            <span>
              <strong>${escapeHtml(emp.hoTen)}</strong>
              ${emp.tenTiengAnh ? `<span class="suggest-en">• ${escapeHtml(emp.tenTiengAnh)}</span>` : ''}
              <small>${escapeHtml(emp.boPhan)}</small>
            </span>
            <span class="badge" style="padding:2px 9px;font-size:0.72rem;">${escapeHtml(emp.maNV)}</span>
          </button>
        `
      )
      .join('');
    suggestionsEl!.classList.add('is-open');

    suggestionsEl!.querySelectorAll<HTMLButtonElement>('[data-suggest-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-suggest-idx'));
        const chosen = found[idx];
        if (chosen) {
          input!.value = formatEmployeeDisplayName(chosen);
          matchesList!.innerHTML = '';
          showEmployee(chosen);
        }
      });
    });
  }

  function handleSearch(rawQuery: string): void {
    const query = rawQuery.trim();
    matchesList!.innerHTML = '';
    hideSuggestions();

    if (!query) {
      stage!.innerHTML = `
        <div class="ticket-not-found">
          <div class="ticket-placeholder-icon" style="color:#ff9a76;background:rgba(255,90,54,0.14);">${ICONS.info}</div>
          <h3 style="font-size:1.08rem;font-weight:700;color:var(--text-cream);">Bạn chưa nhập thông tin tìm kiếm</h3>
          <p style="font-size:0.88rem;color:var(--text-secondary);">Hãy gõ mã NV (<strong>NV002</strong>), tên tiếng Việt (<strong>nam</strong>, <strong>quang nam</strong>) hoặc tên tiếng Anh (<strong>peter</strong>).</p>
        </div>
      `;
      input!.focus();
      return;
    }

    const matches = findEmployees(data.employees || [], query);

    if (matches.length === 0) {
      stage!.innerHTML = `
        <div class="ticket-not-found">
          <div class="ticket-placeholder-icon" style="color:#ff9a76;background:rgba(255,90,54,0.14);">${ICONS.search}</div>
          <h3 style="font-size:1.1rem;font-weight:700;color:var(--text-cream);">Chưa tìm thấy "${escapeHtml(query)}"</h3>
          <p style="font-size:0.89rem;color:var(--text-secondary);max-width:360px;">
            Bạn thử kiểm tra lại chính tả, gõ tên gọi ngắn (VD: <em>nam</em>), tên không dấu (VD: <em>vu quang nam</em>), tên tiếng Anh (VD: <em>peter</em>) hoặc mã nhân viên nhé!
          </p>
        </div>
      `;
      return;
    }

    showEmployee(matches[0]);

    if (matches.length > 1) {
      matchesList!.innerHTML = `
        <div style="font-size:0.8rem;color:var(--accent-gold);font-weight:600;margin-top:4px;">
          Tìm thấy ${matches.length} kết quả khớp, chọn để xem:
        </div>
        ${matches
          .map(
            (emp, i) => `
              <button type="button" class="match-option-btn" data-match-idx="${i}">
                <span>
                  <strong style="display:block;font-size:0.9rem;color:var(--text-cream);">${escapeHtml(formatEmployeeDisplayName(emp))}</strong>
                  <span style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(emp.boPhan)}</span>
                </span>
                <span class="badge" style="padding:3px 10px;">${escapeHtml(emp.maNV)}</span>
              </button>
            `
          )
          .join('')}
      `;

      matchesList!.querySelectorAll<HTMLButtonElement>('[data-match-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-match-idx'));
          if (matches[idx]) showEmployee(matches[idx]);
        });
      });
    }
  }

  input.addEventListener('input', () => {
    if (suggestTimer !== null) window.clearTimeout(suggestTimer);
    suggestTimer = window.setTimeout(() => renderSuggestions(input.value), 110);
  });

  document.addEventListener('click', (e) => {
    if (!form.contains(e.target as Node)) hideSuggestions();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleSearch(input.value);
  });

  document.querySelectorAll<HTMLButtonElement>('[data-sample-query]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = btn.getAttribute('data-sample-query') || '';
      input.value = q;
      handleSearch(q);
    });
  });
}
