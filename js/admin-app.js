/**
 * admin-app.ts — Trang quản trị TypeScript (admin.html)
 * Bổ sung:
 * - Upload & xem trước hình ảnh tùy chỉnh cho mục Khởi đầu (Đầu tàu) + chọn chế độ Kết hợp / Thay thế SVG
 * - Quản lý thêm trường Tên tiếng Anh (tenTiengAnh) cho nhân viên (VD: Vũ Quang Nam -> Peter)
 */
import { ADMIN_SESSION_PIN_KEY, changeAdminPin, cloneData, employeesToCsv, escapeHtml, extractYouTubeVideoId, findEmployees, loadEventData, parseEmployeesBulk, resetEventData, sanitizeHex, sanitizeImageSrc, sanitizeUrl, saveEventData, triggerDownload, uploadHeroImage, verifyAdminPin } from './data.js';
import { ICONS, renderLocomotiveSvg } from './components/svg-assets.js';
import { createAudioPlayer } from './components/audio-player.js';
import { showToast } from './components/toast.js';
const GENDER_LABELS = { nam: 'Nam', nu: 'Nữ', unisex: 'Unisex' };
const STYLE_LABELS = { 'nang-dong': 'Năng động', 'lich-su': 'Lịch sự', 'noi-bat': 'Nổi bật' };
const state = {
    pin: '',
    storageMode: 'server',
    isDefaultDemoPin: true,
    pinSource: 'file',
    data: null,
    activeTab: 'general',
    employeeSearch: '',
    dirty: false
};
let modalOnSubmit = null;
function requireData() {
    if (!state.data)
        throw new Error('Dữ liệu chưa được tải.');
    return state.data;
}
function markDirty(flag = true) {
    state.dirty = flag;
    const pill = document.getElementById('unsaved-pill');
    if (pill)
        pill.classList.toggle('is-visible', flag);
}
function renderPinGate(errorMessage = '') {
    const root = document.getElementById('admin-app');
    if (!root)
        return;
    root.innerHTML = `
    <main class="pin-gate">
      <section class="pin-card" aria-label="Xác thực quản trị">
        <div class="pin-icon">${ICONS.lock}</div>
        <h1>Cổng Quản Trị</h1>
        <p class="pin-subtitle">Chuyến Tàu Tất Niên 2026 → 2027<br />Nhập mã PIN để chỉnh sửa nội dung thiệp mời.</p>

        <form class="pin-form" id="pin-form" novalidate>
          <input
            type="password"
            inputmode="numeric"
            class="pin-input"
            id="pin-input"
            placeholder="••••"
            autocomplete="current-password"
            aria-label="Mã PIN quản trị"
            required
          />
          <div class="pin-error" id="pin-error" role="alert">${escapeHtml(errorMessage)}</div>
          <button type="submit" class="btn btn-primary" id="pin-submit-btn">
            ${ICONS.lock} Mở trang quản trị
          </button>
        </form>

        <p class="pin-hint">Mã PIN demo mặc định: <strong style="color:var(--accent-gold);">2027</strong> (có thể đổi trong mục Thông tin chung).</p>
        <a href="index.html" class="pin-back-link">${ICONS.chevronLeft} Quay lại thiệp mời</a>
      </section>
    </main>
  `;
    const form = document.getElementById('pin-form');
    const input = document.getElementById('pin-input');
    const errorEl = document.getElementById('pin-error');
    const submitBtn = document.getElementById('pin-submit-btn');
    input?.focus();
    form?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const enteredPin = input?.value.trim() || '';
        if (!enteredPin) {
            if (errorEl)
                errorEl.textContent = 'Vui lòng nhập mã PIN.';
            return;
        }
        if (submitBtn)
            submitBtn.disabled = true;
        if (errorEl)
            errorEl.textContent = '';
        const result = await verifyAdminPin(enteredPin);
        if (submitBtn)
            submitBtn.disabled = false;
        if (!result.ok) {
            if (errorEl)
                errorEl.textContent = result.error || 'Mã PIN không đúng.';
            input?.select();
            return;
        }
        state.pin = enteredPin;
        state.storageMode = result.storageMode;
        state.isDefaultDemoPin = Boolean(result.isDefaultDemoPin);
        state.pinSource = result.pinSource || 'file';
        sessionStorage.setItem(ADMIN_SESSION_PIN_KEY, enteredPin);
        const loaded = await loadEventData();
        state.data = cloneData(loaded.data);
        state.storageMode = loaded.storageMode;
        markDirty(false);
        renderDashboard();
        showToast('Đăng nhập quản trị thành công!', 'success');
    });
}
function formatUpdatedAt(iso) {
    const d = new Date(iso);
    return Number.isNaN(d.getTime()) ? 'Chưa rõ' : d.toLocaleString('vi-VN');
}
function renderHeroImagePreviewHtml(ev) {
    const safeSrc = sanitizeImageSrc(ev.heroImageUrl);
    if (!safeSrc) {
        return `
      <div class="hero-upload-empty">
        <div style="max-width:260px;margin:0 auto 8px;opacity:0.9;">${renderLocomotiveSvg()}</div>
        <p style="font-size:0.84rem;color:var(--text-muted);">Chưa tải ảnh riêng — đang dùng minh họa đầu tàu SVG mặc định.</p>
      </div>
    `;
    }
    return `
    <div class="hero-upload-preview-wrap">
      <img src="${escapeHtml(safeSrc)}" alt="${escapeHtml(ev.heroImageAlt || 'Ảnh Đầu tàu')}" class="hero-upload-preview-img" />
      <button type="button" class="btn btn-danger btn-sm hero-remove-img-btn" id="btn-remove-hero-img">
        ${ICONS.trash} Gỡ ảnh
      </button>
    </div>
  `;
}
function renderGeneralTab() {
    const ev = requireData().event;
    const highlights = [0, 1, 2].map((i) => ev.highlights?.[i] || { title: '', description: '' });
    const currentMode = ev.heroImageMode === 'replace' ? 'replace' : 'combined';
    return `
    <div class="admin-card">
      <div class="admin-card-header">
        <div>
          <h2 class="admin-card-title">${ICONS.image} Hình ảnh mục Khởi đầu (Đầu tàu)</h2>
          <p class="admin-card-desc">Tải lên ảnh tập thể công ty hoặc poster sự kiện (PNG, JPG, WebP, GIF). Ảnh được tự động nén gọn để mở mượt trên điện thoại.</p>
        </div>
      </div>

      <div class="hero-upload-grid">
        <div class="hero-upload-dropzone" id="hero-upload-dropzone" role="button" tabindex="0" aria-label="Chọn hoặc kéo thả ảnh cho mục Khởi đầu">
          <div class="upload-icon-circle">${ICONS.upload}</div>
          <div style="font-weight:700;color:var(--text-cream);margin-bottom:4px;">Kéo thả ảnh vào đây hoặc bấm để chọn</div>
          <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:12px;">Hỗ trợ PNG, JPG, WebP, GIF • Tự tối ưu kích thước tối đa 1400px</div>
          <label class="btn btn-gold btn-sm" style="cursor:pointer;">
            ${ICONS.image} Chọn ảnh từ thiết bị
            <input type="file" id="hero-image-file-input" accept="image/png,image/jpeg,image/webp,image/gif" hidden />
          </label>
          <div id="hero-upload-status" style="margin-top:10px;font-size:0.82rem;color:var(--accent-gold);"></div>
        </div>

        <div class="hero-upload-preview-card" id="hero-upload-preview-card">
          ${renderHeroImagePreviewHtml(ev)}
        </div>
      </div>

      <div class="form-grid" style="margin-top:16px;">
        <div class="form-field">
          <label for="ev-hero-mode">Cách hiển thị ảnh ở Đầu tàu</label>
          <select id="ev-hero-mode" class="form-select" data-event-field="heroImageMode">
            <option value="combined" ${currentMode === 'combined' ? 'selected' : ''}>Kết hợp: Khung ảnh nổi + Đầu tàu SVG phía dưới</option>
            <option value="replace" ${currentMode === 'replace' ? 'selected' : ''}>Thay thế hoàn toàn minh họa Đầu tàu SVG</option>
          </select>
        </div>
        <div class="form-field">
          <label for="ev-hero-alt">Mô tả ngắn / Chú thích ảnh (alt text)</label>
          <input id="ev-hero-alt" class="form-input" data-event-field="heroImageAlt" value="${escapeHtml(ev.heroImageAlt || '')}" placeholder="Ví dụ: Tập thể phòng Công Nghệ năm 2026" />
        </div>
      </div>

      <div class="form-field" style="margin-top:20px;">
        <label>Ảnh team treo trang Khởi đầu (tối đa 3 ảnh)</label>
        <p class="admin-card-desc">Ảnh sẽ được lưu trong thư mục uploads và lắc lư nhẹ trên thiệp mời.</p>
        <div id="team-photos-list" class="team-photos-admin-list">${(ev.teamPhotos || []).slice(0, 3).map((url, i) => `<div class="team-photo-admin-item"><img src="${escapeHtml(sanitizeImageSrc(url))}" alt="Ảnh team ${i + 1}"/><button type="button" class="btn btn-danger btn-sm" data-remove-team-photo="${i}">${ICONS.trash} Gỡ ảnh</button></div>`).join('')}</div>
        <label class="btn btn-gold btn-sm" style="color:black;cursor:pointer;margin-top:10px;">${ICONS.upload} Thêm ảnh team<input id="team-photo-file-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden ${(ev.teamPhotos || []).length >= 3 ? 'disabled' : ''}/></label>
        <span id="team-photo-status" style="margin-left:10px;font-size:.82rem;color:var(--accent-gold);"></span>
      </div>
    </div>

    <div class="admin-card">
      <div class="admin-card-header">
        <div>
          <h2 class="admin-card-title">Thông tin sự kiện & Địa điểm</h2>
          <p class="admin-card-desc">Cập nhật thời gian bắt đầu sẽ tự động đồng bộ đồng hồ Countdown ở Đầu tàu.</p>
        </div>
      </div>

      <div class="form-grid">
        <div class="form-field">
          <label for="ev-name">Tên sự kiện</label>
          <input id="ev-name" class="form-input" data-event-field="name" value="${escapeHtml(ev.name)}" />
        </div>
        <div class="form-field">
          <label for="ev-short">Tên ngắn trên thanh điều hướng</label>
          <input id="ev-short" class="form-input" data-event-field="shortName" value="${escapeHtml(ev.shortName || '')}" />
        </div>
        <div class="form-field">
          <label for="ev-org">Bộ phận / Đơn vị tổ chức</label>
          <input id="ev-org" class="form-input" data-event-field="organizer" value="${escapeHtml(ev.organizer)}" />
        </div>
        <div class="form-field">
          <label for="ev-spirit">Khẩu hiệu tinh thần (Toa 1)</label>
          <input id="ev-spirit" class="form-input" data-event-field="spiritBadge" value="${escapeHtml(ev.spiritBadge || '')}" />
        </div>
        <div class="form-field full-width">
          <label for="ev-tagline">Câu tagline (Đầu tàu)</label>
          <textarea id="ev-tagline" class="form-textarea" data-event-field="tagline">${escapeHtml(ev.tagline)}</textarea>
        </div>
        <div class="form-field">
          <label for="ev-start">Thời gian bắt đầu (giờ G)</label>
          <input id="ev-start" type="datetime-local" class="form-input" data-event-field="startTime" value="${escapeHtml(ev.startTime)}" />
        </div>
        <div class="form-field">
          <label for="ev-end">Thời gian kết thúc (dùng cho file .ics)</label>
          <input id="ev-end" type="datetime-local" class="form-input" data-event-field="endTime" value="${escapeHtml(ev.endTime || '')}" />
        </div>
        <div class="form-field">
          <label for="ev-venue">Tên địa điểm / Sảnh</label>
          <input id="ev-venue" class="form-input" data-event-field="venueName" value="${escapeHtml(ev.venueName)}" />
        </div>
        <div class="form-field">
          <label for="ev-map">Link bản đồ (Google Maps)</label>
          <input id="ev-map" type="url" class="form-input" data-event-field="mapUrl" value="${escapeHtml(ev.mapUrl)}" />
        </div>
        <div class="form-field full-width">
          <label for="ev-address">Địa chỉ chi tiết</label>
          <input id="ev-address" class="form-input" data-event-field="venueAddress" value="${escapeHtml(ev.venueAddress)}" />
        </div>
        <div class="form-field">
          <label for="ev-checkin">Ghi chú check-in</label>
          <textarea id="ev-checkin" class="form-textarea" data-event-field="checkinNote">${escapeHtml(ev.checkinNote || '')}</textarea>
        </div>
        <div class="form-field">
          <label for="ev-parking">Ghi chú gửi xe</label>
          <textarea id="ev-parking" class="form-textarea" data-event-field="parkingNote">${escapeHtml(ev.parkingNote || '')}</textarea>
        </div>
      </div>
    </div>

    <div class="admin-card">
      <div class="admin-card-header">
        <div>
          <h2 class="admin-card-title">Nội dung Toa 1 — Lời chào & 3 điểm nhấn</h2>
          <p class="admin-card-desc">Tóm tắt tinh thần buổi tiệc xuất hiện ngay sau khi khách bấm "Lên tàu ngay".</p>
        </div>
      </div>
      <div class="form-grid" style="margin-bottom:16px;">
        <div class="form-field full-width">
          <label for="ev-greeting-title">Tiêu đề lời chào</label>
          <input id="ev-greeting-title" class="form-input" data-event-field="greetingTitle" value="${escapeHtml(ev.greetingTitle || '')}" />
        </div>
        <div class="form-field full-width">
          <label for="ev-greeting-body">Nội dung lời chào</label>
          <textarea id="ev-greeting-body" class="form-textarea" data-event-field="greetingBody">${escapeHtml(ev.greetingBody || '')}</textarea>
        </div>
      </div>

      <div class="highlight-editor-grid">
        ${highlights
        .map((h, i) => `
              <div class="sub-box">
                <div class="sub-box-title">Điểm nhấn 0${i + 1}</div>
                <div class="form-field">
                  <label>Tiêu đề</label>
                  <input class="form-input" data-highlight-idx="${i}" data-highlight-key="title" value="${escapeHtml(h.title)}" />
                </div>
                <div class="form-field">
                  <label>Mô tả ngắn</label>
                  <textarea class="form-textarea" style="min-height:76px;" data-highlight-idx="${i}" data-highlight-key="description">${escapeHtml(h.description)}</textarea>
                </div>
              </div>
            `)
        .join('')}
      </div>
    </div>

    <div class="admin-card">
      <div class="admin-card-header">
        <div>
          <h2 class="admin-card-title">Bảo mật — Đổi mã PIN quản trị</h2>
          <p class="admin-card-desc">
            ${state.pinSource === 'env'
        ? 'Mã PIN hiện đang được đặt qua biến môi trường ADMIN_PIN trên máy chủ.'
        : 'Đổi mã PIN demo mặc định (2027) để tránh người khác vô tình chỉnh sửa.'}
          </p>
        </div>
      </div>
      ${state.pinSource === 'env'
        ? `<p style="font-size:0.88rem;color:var(--text-muted);">Để đổi mã PIN, hãy cập nhật biến môi trường <code>ADMIN_PIN</code> và khởi động lại server.</p>`
        : `<div class="form-grid" style="max-width:520px;">
               <div class="form-field">
                 <label for="new-pin-input">Mã PIN mới (4–20 ký tự)</label>
                 <input id="new-pin-input" type="password" class="form-input" placeholder="Nhập PIN mới" />
               </div>
               <div class="form-field" style="justify-content:flex-end;">
                 <button type="button" class="btn btn-gold" id="btn-change-pin">${ICONS.lock} Cập nhật PIN</button>
               </div>
             </div>`}
    </div>
  `;
}
function renderDressCodeTab() {
    const dc = requireData().dressCode;
    const colorRows = (dc.colors || [])
        .map((c, idx) => {
        const hex = sanitizeHex(c.hex);
        return `
        <tr>
          <td><span class="color-preview-dot" style="background:${escapeHtml(hex)};"></span><strong>${escapeHtml(c.name)}</strong></td>
          <td><code>${escapeHtml(hex.toUpperCase())}</code></td>
          <td>${escapeHtml(c.note || '')}</td>
          <td class="cell-actions">
            <div class="cell-actions-inner">
              <button type="button" class="btn btn-ghost btn-sm" data-edit-color="${idx}" title="Sửa">${ICONS.edit}</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-color="${idx}" aria-label="Xóa màu">${ICONS.trash}</button>
            </div>
          </td>
        </tr>
      `;
    })
        .join('');
    const outfitRows = (dc.outfits || [])
        .map((o, idx) => `
        <tr>
          <td><strong>${escapeHtml(o.title)}</strong></td>
          <td>${escapeHtml(GENDER_LABELS[o.gender] || o.gender)}</td>
          <td>${escapeHtml(STYLE_LABELS[o.style] || o.style)}</td>
          <td>${escapeHtml(o.description)}</td>
          <td class="cell-actions">
            <div class="cell-actions-inner">
              <button type="button" class="btn btn-ghost btn-sm" data-edit-outfit="${idx}" title="Sửa">${ICONS.edit}</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-outfit="${idx}" aria-label="Xóa outfit">${ICONS.trash}</button>
            </div>
          </td>
        </tr>
      `)
        .join('');
    return `
    <div class="admin-card">
      <div class="admin-card-header">
        <div>
          <h2 class="admin-card-title">Mô tả Dress code & Bảng màu chủ đạo</h2>
          <p class="admin-card-desc">Bấm "Thêm màu" hoặc chỉnh sửa trực tiếp các mã màu hiển thị ở Toa 3.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btn-add-color">${ICONS.plus} Thêm màu</button>
      </div>

      <div class="form-field" style="margin-bottom:16px;">
        <label for="dc-summary">Lời nhắn Dress code ngắn</label>
        <input id="dc-summary" class="form-input" value="${escapeHtml(dc.summary || '')}" />
      </div>

      <div class="table-wrap">
        <table class="admin-table">
          <thead><tr><th>Tên màu</th><th>Mã màu</th><th>Ghi chú</th><th style="width:140px;">Thao tác</th></tr></thead>
          <tbody>${colorRows || '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);">Chưa có màu nào.</td></tr>'}</tbody>
        </table>
      </div>
    </div>

    <div class="admin-card">
      <div class="admin-card-header">
        <div>
          <h2 class="admin-card-title">Gợi ý phối đồ Nam / Nữ</h2>
          <p class="admin-card-desc">Hỗ trợ lọc theo phong cách Năng động / Lịch sự / Nổi bật trên trang thiệp mời.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btn-add-outfit">${ICONS.plus} Thêm gợi ý đồ</button>
      </div>

      <div class="table-wrap">
        <table class="admin-table">
          <thead><tr><th>Tên outfit</th><th>Giới tính</th><th>Phong cách</th><th>Mô tả</th><th style="width:140px;">Thao tác</th></tr></thead>
          <tbody>${outfitRows || '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">Chưa có gợi ý phối đồ nào.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
}
function renderScheduleTab() {
    const rows = (requireData().schedule || [])
        .map((item, idx, arr) => `
        <tr>
          <td style="font-weight:700;color:var(--accent-gold);white-space:nowrap;">${escapeHtml(item.time)}</td>
          <td><strong>${escapeHtml(item.title)}</strong></td>
          <td><span class="badge" style="padding:3px 10px;">${escapeHtml(item.tag || 'Mốc')}</span></td>
          <td>${escapeHtml(item.note || '')}</td>
          <td class="cell-actions">
            <div class="cell-actions-inner">
              <button type="button" class="btn btn-ghost btn-sm" data-move-sched="${idx}" data-dir="-1" ${idx === 0 ? 'disabled' : ''} aria-label="Di chuyển lên">↑</button>
              <button type="button" class="btn btn-ghost btn-sm" data-move-sched="${idx}" data-dir="1" ${idx === arr.length - 1 ? 'disabled' : ''} aria-label="Di chuyển xuống">↓</button>
              <button type="button" class="btn btn-ghost btn-sm" data-edit-sched="${idx}" aria-label="Sửa mốc">${ICONS.edit}</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sched="${idx}" aria-label="Xóa mốc">${ICONS.trash}</button>
            </div>
          </td>
        </tr>
      `)
        .join('');
    return `
    <div class="admin-card">
      <div class="admin-card-header">
        <div>
          <h2 class="admin-card-title">Lịch trình trong tiệc (Toa 4)</h2>
          <p class="admin-card-desc">Thêm, sửa, xóa hoặc đổi thứ tự các mốc chương trình (Khai tiệc, Giao lưu, Rút thăm lì xì...).</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btn-add-sched">${ICONS.plus} Thêm mốc mới</button>
      </div>

      <div class="table-wrap">
        <table class="admin-table">
          <thead><tr><th>Thời gian</th><th>Tiêu đề</th><th>Nhãn</th><th>Ghi chú</th><th style="width:190px;">Thao tác</th></tr></thead>
          <tbody>${rows || '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">Chưa có mốc lịch trình nào.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
}
function renderEmployeesTab() {
    const all = requireData().employees || [];
    const filtered = state.employeeSearch.trim() ? findEmployees(all, state.employeeSearch) : all;
    const rows = filtered
        .map((emp) => {
        const realIndex = all.indexOf(emp);
        const safePhoto = sanitizeImageSrc(emp.hinhAnh);
        return `
        <tr>
          <td><span class="badge" style="padding:3px 10px;">${escapeHtml(emp.maNV)}</span></td>
          <td><strong>${escapeHtml(emp.hoTen)}</strong></td>
          <td>${emp.tenTiengAnh ? `<span class="badge badge-coral" style="padding:2px 10px;">${escapeHtml(emp.tenTiengAnh)}</span>` : '<span style="color:var(--text-muted);">—</span>'}</td>
          <td>${escapeHtml(emp.boPhan || '')}</td>
          <td>
            ${safePhoto
            ? `<img src="${escapeHtml(safePhoto)}" alt="Ảnh ${escapeHtml(emp.hoTen)}" class="emp-thumb-img" />`
            : `<span class="emp-thumb-empty" title="Dùng ảnh chung hoặc tranh mặc định">${ICONS.image}</span>`}
          </td>
          <td style="max-width:320px;">${escapeHtml(emp.loiNhan || '')}</td>
          <td class="cell-actions">
            <div class="cell-actions-inner">
              <button type="button" class="btn btn-ghost btn-sm" data-edit-emp="${realIndex}" aria-label="Sửa ${escapeHtml(emp.hoTen)}">${ICONS.edit}</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-emp="${realIndex}" aria-label="Xóa ${escapeHtml(emp.hoTen)}">${ICONS.trash}</button>
            </div>
          </td>
        </tr>
      `;
    })
        .join('');
    return `
    <div class="admin-card">
      <div class="admin-card-header">
        <div>
          <h2 class="admin-card-title">Danh sách lời nhắn riêng (${all.length} nhân viên)</h2>
          <p class="admin-card-desc">Hỗ trợ tra cứu theo Mã NV, tên tiếng Việt đầy đủ/ngắn/không dấu, tên tiếng Anh và upload ảnh riêng cho từng thiệp.</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn-ghost btn-sm" id="btn-bulk-import">${ICONS.upload} Nhập JSON / CSV</button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-export-csv">${ICONS.download} Xuất CSV</button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-export-json">${ICONS.download} Sao lưu JSON</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-add-emp">${ICONS.plus} Thêm nhân viên</button>
        </div>
      </div>

      <div class="toolbar-row">
        <input
          type="search"
          class="form-input"
          id="emp-search-input"
          style="max-width:380px;"
          placeholder="Tìm theo mã NV, tên Việt (nam / quang nam) hoặc tên Anh (peter)..."
          value="${escapeHtml(state.employeeSearch)}"
        />
        <span style="font-size:0.84rem;color:var(--text-muted);">Đang hiển thị ${filtered.length} / ${all.length} người</span>
      </div>

      <div class="table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Mã NV</th>
              <th>Họ tên</th>
              <th>Tên tiếng Anh</th>
              <th>Bộ phận</th>
              <th>Ảnh thiệp</th>
              <th>Lời nhắn riêng</th>
              <th style="width:140px;">Thao tác</th>
            </tr>
          </thead>
          <tbody>${rows || '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);">Không tìm thấy nhân viên nào khớp.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
}
function openModal(title, bodyHtml, submitLabel, onSubmit) {
    const backdrop = document.getElementById('admin-modal-backdrop');
    const titleEl = document.getElementById('admin-modal-title');
    const bodyEl = document.getElementById('admin-modal-body');
    const submitBtn = document.getElementById('admin-modal-submit');
    if (!backdrop || !titleEl || !bodyEl || !submitBtn)
        return;
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    submitBtn.textContent = submitLabel || 'Lưu mục này';
    modalOnSubmit = onSubmit;
    backdrop.classList.add('is-open');
}
function closeModal() {
    document.getElementById('admin-modal-backdrop')?.classList.remove('is-open');
    modalOnSubmit = null;
}
function renderDashboard() {
    const root = document.getElementById('admin-app');
    if (!root || !state.data)
        return;
    const isServer = state.storageMode === 'server';
    root.innerHTML = `
    <header class="admin-header">
      <div class="admin-header-inner">
        <div class="admin-brand">
          <div class="pin-icon" style="width:40px;height:40px;margin:0;border-radius:12px;">${ICONS.train}</div>
          <div>
            <div class="admin-brand-title">Quản Trị Thiệp Mời Tất Niên <span style="font-size:0.72rem;color:var(--accent-gold);font-weight:700;">TS</span></div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:2px;">
              <span class="unsaved-pill${state.dirty ? ' is-visible' : ''}" id="unsaved-pill">Có thay đổi chưa lưu</span>
            </div>
          </div>
        </div>

        <div class="admin-header-actions">
          <button type="button" class="btn btn-primary btn-sm" id="btn-save-all">${ICONS.save} Lưu thay đổi</button>
          <a href="index.html" target="_blank" rel="noopener" class="btn btn-gold btn-sm">${ICONS.eye} Xem trước thiệp mời</a>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-reset-demo">${ICONS.refresh} Khôi phục dữ liệu mẫu</button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-logout">Khóa</button>
        </div>
      </div>
    </header>

    <main class="admin-main">
      <div class="storage-banner">
        <span style="font-size:0.78rem;color:var(--text-muted);" id="last-updated-text">
          Cập nhật: ${escapeHtml(formatUpdatedAt(state.data.updatedAt))}
        </span>
      </div>

      <nav class="admin-tabs" role="tablist" aria-label="Danh mục quản trị">
        <button type="button" class="tab-btn${state.activeTab === 'general' ? ' is-active' : ''}" data-tab="general" role="tab">
          ${ICONS.info} Thông tin chung
        </button>
        <button type="button" class="tab-btn${state.activeTab === 'dresscode' ? ' is-active' : ''}" data-tab="dresscode" role="tab">
          ${ICONS.shirt} Dress code & Đề xuất đồ mặc
        </button>
        <button type="button" class="tab-btn${state.activeTab === 'schedule' ? ' is-active' : ''}" data-tab="schedule" role="tab">
          ${ICONS.clock} Lịch trình tiệc
        </button>
        <button type="button" class="tab-btn${state.activeTab === 'employees' ? ' is-active' : ''}" data-tab="employees" role="tab">
          ${ICONS.users} Lời nhắn riêng (Nhân viên)
        </button>
        <button type="button" class="tab-btn${state.activeTab === 'music' ? ' is-active' : ''}" data-tab="music" role="tab">
          ${ICONS.music} Nhạc nền (Playlist)
        </button>
      </nav>

      <section id="tab-content-area"></section>
    </main>

    <div class="modal-backdrop" id="admin-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="admin-modal-title">
      <div class="modal-dialog">
        <h3 class="modal-title" id="admin-modal-title"></h3>
        <form id="admin-modal-form">
          <div id="admin-modal-body"></div>
          <div class="modal-actions">
            <button type="button" class="btn btn-ghost" id="admin-modal-cancel">Hủy</button>
            <button type="submit" class="btn btn-primary" id="admin-modal-submit">Lưu</button>
          </div>
        </form>
      </div>
    </div>
  `;
    document.querySelectorAll('[data-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.activeTab = btn.getAttribute('data-tab') || 'general';
            document.querySelectorAll('[data-tab]').forEach((el) => el.classList.toggle('is-active', el === btn));
            renderActiveTab();
        });
    });
    document.getElementById('admin-modal-cancel')?.addEventListener('click', closeModal);
    document.getElementById('admin-modal-backdrop')?.addEventListener('click', (e) => {
        if (e.target.id === 'admin-modal-backdrop')
            closeModal();
    });
    document.getElementById('admin-modal-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (modalOnSubmit) {
            const keepOpen = modalOnSubmit(new FormData(e.target)) === false;
            if (!keepOpen)
                closeModal();
        }
    });
    document.getElementById('btn-save-all')?.addEventListener('click', async () => {
        const saveBtn = document.getElementById('btn-save-all');
        if (saveBtn)
            saveBtn.disabled = true;
        try {
            const saved = await saveEventData(requireData(), state.pin, state.storageMode);
            state.data = cloneData(saved.data);
            markDirty(false);
            const updatedEl = document.getElementById('last-updated-text');
            if (updatedEl)
                updatedEl.textContent = `Cập nhật: ${formatUpdatedAt(state.data.updatedAt)}`;
            showToast(state.storageMode === 'server'
                ? 'Đã lưu lên máy chủ! Mọi thiết bị sẽ thấy bản mới nhất.'
                : 'Đã lưu vào localStorage trình duyệt này.', 'success');
        }
        catch (err) {
            const error = err;
            if (error.status === 401) {
                sessionStorage.removeItem(ADMIN_SESSION_PIN_KEY);
                renderPinGate('Phiên quản trị hết hạn hoặc mã PIN đã đổi. Vui lòng nhập lại.');
                return;
            }
            showToast(error.message || 'Lỗi khi lưu dữ liệu.', 'error');
        }
        finally {
            if (saveBtn)
                saveBtn.disabled = false;
        }
    });
    document.getElementById('btn-reset-demo')?.addEventListener('click', async () => {
        if (!window.confirm('Khôi phục toàn bộ dữ liệu về bản mẫu ban đầu? Thao tác này sẽ ghi đè dữ liệu hiện tại.'))
            return;
        try {
            const result = await resetEventData(state.pin, state.storageMode);
            state.data = cloneData(result.data);
            state.employeeSearch = '';
            markDirty(false);
            renderDashboard();
            showToast('Đã khôi phục dữ liệu mẫu thành công!', 'success');
        }
        catch (err) {
            showToast(err.message || 'Không thể khôi phục dữ liệu.', 'error');
        }
    });
    document.getElementById('btn-logout')?.addEventListener('click', () => {
        if (state.dirty && !window.confirm('Bạn có thay đổi chưa lưu. Vẫn muốn khóa trang quản trị?'))
            return;
        sessionStorage.removeItem(ADMIN_SESSION_PIN_KEY);
        state.pin = '';
        markDirty(false);
        renderPinGate();
    });
    renderActiveTab();
}
function renderActiveTab() {
    const host = document.getElementById('tab-content-area');
    if (!host)
        return;
    if (state.activeTab === 'general') {
        host.innerHTML = renderGeneralTab();
        bindGeneralTab();
    }
    else if (state.activeTab === 'dresscode') {
        host.innerHTML = renderDressCodeTab();
        bindDressCodeTab();
    }
    else if (state.activeTab === 'schedule') {
        host.innerHTML = renderScheduleTab();
        bindScheduleTab();
    }
    else if (state.activeTab === 'employees') {
        host.innerHTML = renderEmployeesTab();
        bindEmployeesTab();
    }
    else {
        host.innerHTML = renderMusicTab();
        bindMusicTab();
    }
}
function bindHeroImageUpload() {
    const fileInput = document.getElementById('hero-image-file-input');
    const dropzone = document.getElementById('hero-upload-dropzone');
    const statusEl = document.getElementById('hero-upload-status');
    const previewCard = document.getElementById('hero-upload-preview-card');
    const bindRemoveBtn = () => {
        document.getElementById('btn-remove-hero-img')?.addEventListener('click', () => {
            const ev = requireData().event;
            ev.heroImageUrl = '';
            if (previewCard)
                previewCard.innerHTML = renderHeroImagePreviewHtml(ev);
            markDirty(true);
            showToast('Đã gỡ ảnh — nhớ bấm "Lưu thay đổi" để cập nhật thiệp mời.', 'info');
        });
    };
    bindRemoveBtn();
    const handleFile = async (file) => {
        if (!file)
            return;
        if (statusEl)
            statusEl.textContent = 'Đang tối ưu & tải ảnh lên...';
        try {
            const uploaded = await uploadHeroImage(file, state.pin, state.storageMode);
            const ev = requireData().event;
            ev.heroImageUrl = uploaded.url;
            if (previewCard)
                previewCard.innerHTML = renderHeroImagePreviewHtml(ev);
            bindRemoveBtn();
            markDirty(true);
            if (statusEl)
                statusEl.textContent = 'Tải ảnh thành công! Bấm "Lưu thay đổi" để hiển thị lên thiệp.';
            showToast('Đã tải ảnh Đầu tàu lên thành công!', 'success');
        }
        catch (err) {
            if (statusEl)
                statusEl.textContent = '';
            showToast(err.message || 'Không thể tải ảnh lên.', 'error');
        }
        finally {
            if (fileInput)
                fileInput.value = '';
        }
    };
    fileInput?.addEventListener('change', () => {
        handleFile(fileInput.files?.[0]);
    });
    if (dropzone) {
        ['dragenter', 'dragover'].forEach((evt) => {
            dropzone.addEventListener(evt, (e) => {
                e.preventDefault();
                dropzone.classList.add('is-dragover');
            });
        });
        ['dragleave', 'drop'].forEach((evt) => {
            dropzone.addEventListener(evt, (e) => {
                e.preventDefault();
                dropzone.classList.remove('is-dragover');
            });
        });
        dropzone.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            handleFile(dt?.files?.[0]);
        });
        dropzone.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInput?.click();
            }
        });
    }
}
function bindGeneralTab() {
    bindHeroImageUpload();
    document.querySelectorAll('[data-remove-team-photo]').forEach((btn) => btn.addEventListener('click', () => {
        const photos = requireData().event.teamPhotos || [];
        photos.splice(Number(btn.dataset.removeTeamPhoto), 1);
        requireData().event.teamPhotos = photos;
        markDirty(true);
        renderActiveTab();
    }));
    const teamInput = document.getElementById('team-photo-file-input');
    teamInput?.addEventListener('change', async () => {
        const file = teamInput.files?.[0];
        if (!file)
            return;
        const status = document.getElementById('team-photo-status');
        try {
            if (status)
                status.textContent = 'Đang tải ảnh…';
            const uploaded = await uploadHeroImage(file, state.pin, state.storageMode);
            const photos = requireData().event.teamPhotos || [];
            if (photos.length < 3)
                photos.push(uploaded.url);
            requireData().event.teamPhotos = photos;
            markDirty(true);
            renderActiveTab();
            showToast('Đã thêm ảnh team. Nhớ lưu thay đổi.', 'success');
        }
        catch (err) {
            showToast(err.message || 'Không thể tải ảnh.', 'error');
        }
    });
    document.querySelectorAll('[data-event-field]').forEach((el) => {
        const handler = () => {
            const key = el.getAttribute('data-event-field');
            requireData().event[key] = el.value;
            markDirty(true);
        };
        el.addEventListener('input', handler);
        if (el.tagName === 'SELECT')
            el.addEventListener('change', handler);
    });
    document.querySelectorAll('[data-highlight-idx]').forEach((el) => {
        el.addEventListener('input', () => {
            const idx = Number(el.getAttribute('data-highlight-idx'));
            const key = el.getAttribute('data-highlight-key');
            const ev = requireData().event;
            while (ev.highlights.length <= idx)
                ev.highlights.push({ title: '', description: '' });
            ev.highlights[idx][key] = el.value;
            markDirty(true);
        });
    });
    document.getElementById('btn-change-pin')?.addEventListener('click', async () => {
        const input = document.getElementById('new-pin-input');
        const newPin = String(input?.value || '').trim();
        if (newPin.length < 4 || newPin.length > 20) {
            showToast('Mã PIN mới cần từ 4 đến 20 ký tự.', 'warning');
            return;
        }
        try {
            await changeAdminPin(state.pin, newPin, state.storageMode);
            state.pin = newPin;
            sessionStorage.setItem(ADMIN_SESSION_PIN_KEY, newPin);
            if (input)
                input.value = '';
            showToast('Đã cập nhật mã PIN quản trị mới!', 'success');
        }
        catch (err) {
            showToast(err.message || 'Không thể đổi mã PIN.', 'error');
        }
    });
}
function bindDressCodeTab() {
    document.getElementById('dc-summary')?.addEventListener('input', (e) => {
        requireData().dressCode.summary = e.target.value;
        markDirty(true);
    });
    const openColorModal = (idx = null) => {
        const item = idx !== null ? requireData().dressCode.colors[idx] : { name: '', hex: '#FF5A36', note: '' };
        openModal(idx !== null ? 'Chỉnh sửa mã màu' : 'Thêm mã màu mới', `
        <div class="form-grid">
          <div class="form-field full-width">
            <label>Tên màu</label>
            <input name="name" class="form-input" required value="${escapeHtml(item.name)}" />
          </div>
          <div class="form-field full-width">
            <label>Mã màu (HEX)</label>
            <div class="color-input-pair">
              <input type="color" id="modal-color-picker" class="color-picker-native" value="${escapeHtml(sanitizeHex(item.hex, '#FF5A36'))}" />
              <input name="hex" id="modal-color-hex" class="form-input" required value="${escapeHtml(item.hex)}" />
            </div>
          </div>
          <div class="form-field full-width">
            <label>Ghi chú ngắn</label>
            <input name="note" class="form-input" value="${escapeHtml(item.note || '')}" />
          </div>
        </div>
      `, 'Áp dụng', (fd) => {
            const record = {
                name: String(fd.get('name') || '').trim(),
                hex: sanitizeHex(String(fd.get('hex') || ''), '#FFD166'),
                note: String(fd.get('note') || '').trim()
            };
            if (!record.name) {
                showToast('Vui lòng nhập tên màu.', 'warning');
                return false;
            }
            const colors = requireData().dressCode.colors;
            if (idx !== null)
                colors[idx] = record;
            else
                colors.push(record);
            markDirty(true);
            renderActiveTab();
        });
        const picker = document.getElementById('modal-color-picker');
        const hexInput = document.getElementById('modal-color-hex');
        picker?.addEventListener('input', () => {
            if (hexInput)
                hexInput.value = picker.value.toUpperCase();
        });
        hexInput?.addEventListener('input', () => {
            if (picker && /^#[0-9a-fA-F]{6}$/.test(hexInput.value.trim()))
                picker.value = hexInput.value.trim();
        });
    };
    const openOutfitModal = (idx = null) => {
        const item = idx !== null
            ? requireData().dressCode.outfits[idx]
            : { id: `of-${Date.now()}`, gender: 'nam', style: 'nang-dong', title: '', description: '', tip: '' };
        openModal(idx !== null ? 'Chỉnh sửa gợi ý phối đồ' : 'Thêm gợi ý phối đồ', `
        <div class="form-grid">
          <div class="form-field full-width">
            <label>Tên gợi ý</label>
            <input name="title" class="form-input" required value="${escapeHtml(item.title)}" />
          </div>
          <div class="form-field">
            <label>Giới tính</label>
            <select name="gender" class="form-select">
              <option value="nam" ${item.gender === 'nam' ? 'selected' : ''}>Nam</option>
              <option value="nu" ${item.gender === 'nu' ? 'selected' : ''}>Nữ</option>
              <option value="unisex" ${item.gender === 'unisex' ? 'selected' : ''}>Unisex</option>
            </select>
          </div>
          <div class="form-field">
            <label>Phong cách</label>
            <select name="style" class="form-select">
              <option value="nang-dong" ${item.style === 'nang-dong' ? 'selected' : ''}>Năng động</option>
              <option value="lich-su" ${item.style === 'lich-su' ? 'selected' : ''}>Lịch sự</option>
              <option value="noi-bat" ${item.style === 'noi-bat' ? 'selected' : ''}>Nổi bật</option>
            </select>
          </div>
          <div class="form-field full-width">
            <label>Mô tả cách phối</label>
            <textarea name="description" class="form-textarea" required>${escapeHtml(item.description)}</textarea>
          </div>
          <div class="form-field full-width">
            <label>Mẹo nhỏ</label>
            <input name="tip" class="form-input" value="${escapeHtml(item.tip || '')}" />
          </div>
        </div>
      `, 'Áp dụng', (fd) => {
            const record = {
                id: item.id || `of-${Date.now()}`,
                title: String(fd.get('title') || '').trim(),
                gender: fd.get('gender') || 'nam',
                style: fd.get('style') || 'nang-dong',
                description: String(fd.get('description') || '').trim(),
                tip: String(fd.get('tip') || '').trim()
            };
            if (!record.title || !record.description) {
                showToast('Vui lòng nhập đầy đủ tên và mô tả.', 'warning');
                return false;
            }
            const outfits = requireData().dressCode.outfits;
            if (idx !== null)
                outfits[idx] = record;
            else
                outfits.push(record);
            markDirty(true);
            renderActiveTab();
        });
    };
    document.getElementById('btn-add-color')?.addEventListener('click', () => openColorModal(null));
    document.querySelectorAll('[data-edit-color]').forEach((btn) => btn.addEventListener('click', () => openColorModal(Number(btn.getAttribute('data-edit-color')))));
    document.querySelectorAll('[data-del-color]').forEach((btn) => btn.addEventListener('click', () => {
        requireData().dressCode.colors.splice(Number(btn.getAttribute('data-del-color')), 1);
        markDirty(true);
        renderActiveTab();
    }));
    document.getElementById('btn-add-outfit')?.addEventListener('click', () => openOutfitModal(null));
    document.querySelectorAll('[data-edit-outfit]').forEach((btn) => btn.addEventListener('click', () => openOutfitModal(Number(btn.getAttribute('data-edit-outfit')))));
    document.querySelectorAll('[data-del-outfit]').forEach((btn) => btn.addEventListener('click', () => {
        requireData().dressCode.outfits.splice(Number(btn.getAttribute('data-del-outfit')), 1);
        markDirty(true);
        renderActiveTab();
    }));
}
function bindScheduleTab() {
    const openSchedModal = (idx = null) => {
        const item = idx !== null ? requireData().schedule[idx] : { id: `sc-${Date.now()}`, time: '', title: '', tag: '', note: '' };
        openModal(idx !== null ? 'Chỉnh sửa mốc lịch trình' : 'Thêm mốc lịch trình', `
        <div class="form-grid">
          <div class="form-field">
            <label>Khung giờ</label>
            <input name="time" class="form-input" required value="${escapeHtml(item.time)}" placeholder="18:15 – 18:45" />
          </div>
          <div class="form-field">
            <label>Nhãn ngắn</label>
            <input name="tag" class="form-input" value="${escapeHtml(item.tag || '')}" placeholder="Khai tiệc / Giao lưu" />
          </div>
          <div class="form-field full-width">
            <label>Tiêu đề mốc chương trình</label>
            <input name="title" class="form-input" required value="${escapeHtml(item.title)}" />
          </div>
          <div class="form-field full-width">
            <label>Ghi chú nhỏ</label>
            <textarea name="note" class="form-textarea">${escapeHtml(item.note || '')}</textarea>
          </div>
        </div>
      `, 'Áp dụng', (fd) => {
            const record = {
                id: item.id || `sc-${Date.now()}`,
                time: String(fd.get('time') || '').trim(),
                tag: String(fd.get('tag') || '').trim(),
                title: String(fd.get('title') || '').trim(),
                note: String(fd.get('note') || '').trim()
            };
            if (!record.time || !record.title) {
                showToast('Vui lòng nhập thời gian và tiêu đề.', 'warning');
                return false;
            }
            const schedule = requireData().schedule;
            if (idx !== null)
                schedule[idx] = record;
            else
                schedule.push(record);
            markDirty(true);
            renderActiveTab();
        });
    };
    document.getElementById('btn-add-sched')?.addEventListener('click', () => openSchedModal(null));
    document.querySelectorAll('[data-edit-sched]').forEach((btn) => btn.addEventListener('click', () => openSchedModal(Number(btn.getAttribute('data-edit-sched')))));
    document.querySelectorAll('[data-del-sched]').forEach((btn) => btn.addEventListener('click', () => {
        requireData().schedule.splice(Number(btn.getAttribute('data-del-sched')), 1);
        markDirty(true);
        renderActiveTab();
    }));
    document.querySelectorAll('[data-move-sched]').forEach((btn) => btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-move-sched'));
        const dir = Number(btn.getAttribute('data-dir'));
        const list = requireData().schedule;
        const target = idx + dir;
        if (target < 0 || target >= list.length)
            return;
        [list[idx], list[target]] = [list[target], list[idx]];
        markDirty(true);
        renderActiveTab();
    }));
}
function bindEmployeesTab() {
    const searchInput = document.getElementById('emp-search-input');
    searchInput?.addEventListener('input', () => {
        const pos = searchInput.selectionStart ?? searchInput.value.length;
        state.employeeSearch = searchInput.value;
        renderActiveTab();
        const nextInput = document.getElementById('emp-search-input');
        if (nextInput) {
            nextInput.focus();
            nextInput.setSelectionRange(pos, pos);
        }
    });
    const openEmpModal = (idx = null) => {
        const item = idx !== null
            ? requireData().employees[idx]
            : { maNV: '', hoTen: '', tenTiengAnh: '', boPhan: '', loiNhan: '', hinhAnh: '' };
        const safeInitialImg = sanitizeImageSrc(item.hinhAnh);
        openModal(idx !== null ? 'Chỉnh sửa lời nhắn nhân viên' : 'Thêm nhân viên & lời nhắn', `
        <div class="form-grid">
          <div class="form-field">
            <label>Mã nhân viên (maNV)</label>
            <input name="maNV" class="form-input" required value="${escapeHtml(item.maNV)}" placeholder="NV009" />
          </div>
          <div class="form-field">
            <label>Tên tiếng Anh (tenTiengAnh)</label>
            <input name="tenTiengAnh" class="form-input" value="${escapeHtml(item.tenTiengAnh || '')}" placeholder="Ví dụ: Peter" />
          </div>
          <div class="form-field">
            <label>Họ và tên tiếng Việt (hoTen)</label>
            <input name="hoTen" class="form-input" required value="${escapeHtml(item.hoTen)}" placeholder="Vũ Quang Nam" />
          </div>
          <div class="form-field">
            <label>Bộ phận (boPhan)</label>
            <input name="boPhan" class="form-input" value="${escapeHtml(item.boPhan || '')}" placeholder="Backend & Cloud" />
          </div>
          <div class="form-field full-width">
            <label>Ảnh kỷ niệm treo trên thiệp (tùy chọn)</label>
            <input type="hidden" name="hinhAnh" id="emp-photo-url-input" value="${escapeHtml(safeInitialImg)}" />
            <div class="emp-photo-upload-row">
              <div class="emp-photo-preview" id="emp-photo-preview">
                ${safeInitialImg
            ? `<img src="${escapeHtml(safeInitialImg)}" alt="Ảnh thiệp" />`
            : `<span style="font-size:0.8rem;color:var(--text-muted);">Chưa có ảnh riêng</span>`}
              </div>
              <div class="emp-photo-controls">
                <label class="btn btn-ghost btn-sm" style="cursor:pointer;">
                  ${ICONS.upload} Tải ảnh lên
                  <input type="file" id="emp-photo-file-input" accept="image/png,image/jpeg,image/webp,image/gif" hidden />
                </label>
                <button type="button" class="btn btn-danger btn-sm" id="emp-photo-remove-btn" ${safeInitialImg ? '' : 'style="display:none;"'}>
                  ${ICONS.trash} Gỡ ảnh
                </button>
                <span id="emp-photo-status" style="font-size:0.78rem;color:var(--text-muted);">Để trống sẽ dùng ảnh sự kiện hoặc tranh Tết mặc định.</span>
              </div>
            </div>
          </div>
          <div class="form-field full-width">
            <label>Lời nhắn riêng (loiNhan)</label>
            <textarea name="loiNhan" class="form-textarea" style="min-height:110px;">${escapeHtml(item.loiNhan || '')}</textarea>
          </div>
        </div>
      `, 'Áp dụng', (fd) => {
            const record = {
                maNV: String(fd.get('maNV') || '').trim(),
                hoTen: String(fd.get('hoTen') || '').trim(),
                tenTiengAnh: String(fd.get('tenTiengAnh') || '').trim(),
                boPhan: String(fd.get('boPhan') || '').trim(),
                loiNhan: String(fd.get('loiNhan') || '').trim(),
                hinhAnh: String(fd.get('hinhAnh') || '').trim()
            };
            if (!record.maNV || !record.hoTen) {
                showToast('Vui lòng nhập Mã NV và Họ tên.', 'warning');
                return false;
            }
            const employees = requireData().employees;
            if (idx !== null)
                employees[idx] = record;
            else
                employees.push(record);
            markDirty(true);
            renderActiveTab();
        });
        const hiddenUrlInput = document.getElementById('emp-photo-url-input');
        const fileInput = document.getElementById('emp-photo-file-input');
        const previewEl = document.getElementById('emp-photo-preview');
        const removeBtn = document.getElementById('emp-photo-remove-btn');
        const statusEl = document.getElementById('emp-photo-status');
        fileInput?.addEventListener('change', async () => {
            const file = fileInput.files?.[0];
            if (!file)
                return;
            if (statusEl)
                statusEl.textContent = 'Đang nén và tải ảnh lên...';
            try {
                const uploaded = await uploadHeroImage(file, state.pin, state.storageMode);
                if (hiddenUrlInput)
                    hiddenUrlInput.value = uploaded.url;
                if (previewEl)
                    previewEl.innerHTML = `<img src="${escapeHtml(uploaded.url)}" alt="Ảnh thiệp" />`;
                if (removeBtn)
                    removeBtn.style.display = 'inline-flex';
                if (statusEl)
                    statusEl.textContent = 'Đã tải ảnh xong! Bấm "Áp dụng" và "Lưu thay đổi".';
            }
            catch (err) {
                if (statusEl)
                    statusEl.textContent = err.message || 'Không thể tải ảnh.';
                showToast(err.message || 'Lỗi tải ảnh.', 'error');
            }
            finally {
                fileInput.value = '';
            }
        });
        removeBtn?.addEventListener('click', () => {
            if (hiddenUrlInput)
                hiddenUrlInput.value = '';
            if (previewEl)
                previewEl.innerHTML = `<span style="font-size:0.8rem;color:var(--text-muted);">Chưa có ảnh riêng</span>`;
            removeBtn.style.display = 'none';
            if (statusEl)
                statusEl.textContent = 'Đã gỡ ảnh riêng.';
        });
    };
    document.getElementById('btn-add-emp')?.addEventListener('click', () => openEmpModal(null));
    document.querySelectorAll('[data-edit-emp]').forEach((btn) => btn.addEventListener('click', () => openEmpModal(Number(btn.getAttribute('data-edit-emp')))));
    document.querySelectorAll('[data-del-emp]').forEach((btn) => btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-del-emp'));
        const emp = requireData().employees[idx];
        if (!window.confirm(`Xóa lời nhắn của "${emp?.hoTen || 'nhân viên này'}"?`))
            return;
        requireData().employees.splice(idx, 1);
        markDirty(true);
        renderActiveTab();
    }));
    document.getElementById('btn-export-csv')?.addEventListener('click', () => {
        const csv = employeesToCsv(requireData().employees);
        triggerDownload('danh-sach-loi-nhan-2026-2027.csv', csv, 'text/csv;charset=utf-8');
        showToast('Đã xuất file CSV (gồm cả cột tenTiengAnh)!', 'success');
    });
    document.getElementById('btn-export-json')?.addEventListener('click', () => {
        triggerDownload('chuyen-tau-tat-nien-backup.json', JSON.stringify(requireData(), null, 2), 'application/json;charset=utf-8');
        showToast('Đã tải file sao lưu JSON!', 'success');
    });
    document.getElementById('btn-bulk-import')?.addEventListener('click', () => {
        openModal('Nhập hàng loạt nhân viên (JSON hoặc CSV)', `
        <div class="bulk-file-row">
          <label class="btn btn-ghost btn-sm" style="cursor:pointer;">
            ${ICONS.upload} Chọn file .json / .csv
            <input type="file" id="bulk-file-input" accept=".json,.csv,.txt" hidden />
          </label>
          <span style="font-size:0.8rem;color:var(--text-muted);">CSV 5 cột: <code>maNV,hoTen,tenTiengAnh,boPhan,loiNhan</code></span>
        </div>
        <div class="form-field" style="margin-bottom:12px;">
          <label>Dán nội dung JSON hoặc CSV</label>
          <textarea name="bulkText" id="bulk-text-input" class="form-textarea" style="min-height:170px;font-family:monospace;font-size:0.82rem;" placeholder='NV009,Vũ Quang Nam,Peter,Engineering,"Chúc mừng năm mới 2027!"'></textarea>
        </div>
        <div class="form-field">
          <label>Chế độ nhập</label>
          <select name="mode" class="form-select">
            <option value="merge">Gộp & cập nhật theo Mã NV (giữ nguyên người cũ)</option>
            <option value="replace">Thay thế toàn bộ danh sách hiện tại</option>
          </select>
        </div>
      `, 'Nhập dữ liệu', (fd) => {
            try {
                const imported = parseEmployeesBulk(String(fd.get('bulkText') || ''));
                if (imported.length === 0) {
                    showToast('Không có dòng hợp lệ nào (cần có maNV và hoTen).', 'warning');
                    return false;
                }
                const data = requireData();
                if (fd.get('mode') === 'replace') {
                    data.employees = imported;
                }
                else {
                    const byCode = new Map(data.employees.map((e) => [e.maNV.toLowerCase(), e]));
                    imported.forEach((emp) => byCode.set(emp.maNV.toLowerCase(), emp));
                    data.employees = Array.from(byCode.values());
                }
                markDirty(true);
                renderActiveTab();
                showToast(`Đã nhập ${imported.length} nhân viên. Nhớ bấm "Lưu thay đổi"!`, 'success');
            }
            catch (err) {
                showToast(err.message || 'Nội dung JSON/CSV không hợp lệ.', 'error');
                return false;
            }
        });
        document.getElementById('bulk-file-input')?.addEventListener('change', async (e) => {
            const file = e.target.files?.[0];
            if (!file)
                return;
            const textarea = document.getElementById('bulk-text-input');
            if (textarea)
                textarea.value = await file.text();
        });
    });
}
let adminPreviewPlayer = null;
let previewingTrackId = null;
function stopPreviewAudio() {
    adminPreviewPlayer?.stop();
    previewingTrackId = null;
}
function renderMusicTab() {
    const list = requireData().playlist || [];
    const rows = list
        .map((track, idx, arr) => {
        const isYouTube = extractYouTubeVideoId(track.url) !== null;
        return `
        <tr>
          <td style="font-weight:700;color:var(--accent-gold);width:54px;">#${idx + 1}</td>
          <td>
            <strong>${escapeHtml(track.title)}</strong>
            <span class="badge ${isYouTube ? 'badge-coral' : ''}" style="margin-left:6px;padding:2px 8px;font-size:0.7rem;">
              ${isYouTube ? 'YouTube' : 'Audio'}
            </span>
          </td>
          <td>${escapeHtml(track.artist || '—')}</td>
          <td style="max-width:300px;word-break:break-all;font-size:0.82rem;color:var(--text-secondary);">${escapeHtml(track.url)}</td>
          <td class="cell-actions">
            <div class="cell-actions-inner">
              <button type="button" class="btn ${previewingTrackId === track.id ? 'btn-gold' : 'btn-ghost'} btn-sm" data-preview-track="${idx}">
                ${previewingTrackId === track.id ? '⏸️' : '▶️'}
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-move-track="${idx}" data-dir="-1" ${idx === 0 ? 'disabled' : ''} aria-label="Di chuyển lên">↑</button>
              <button type="button" class="btn btn-ghost btn-sm" data-move-track="${idx}" data-dir="1" ${idx === arr.length - 1 ? 'disabled' : ''} aria-label="Di chuyển xuống">↓</button>
              <button type="button" class="btn btn-ghost btn-sm" data-edit-track="${idx}" aria-label="Sửa bài nhạc">${ICONS.edit}</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-track="${idx}" aria-label="Xóa bài nhạc">${ICONS.trash}</button>
            </div>
          </td>
        </tr>
      `;
    })
        .join('');
    return `
    <div class="admin-card">
      <div class="admin-card-header">
        <div>
          <h2 class="admin-card-title">${ICONS.music} Danh sách phát nhạc nền (${list.length} bài)</h2>
          <p class="admin-card-desc">Hỗ trợ cả link <strong>YouTube</strong> (youtu.be, youtube.com/watch, music.youtube.com) lẫn link nhạc trực tiếp (.mp3, .m4a, .ogg). Hết bài tự chuyển và lặp vòng liên tục.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btn-add-track">${ICONS.plus} Thêm bài nhạc</button>
      </div>

      <div class="table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Thứ tự</th>
              <th>Tên bài hát</th>
              <th>Nghệ sĩ / Ghi chú</th>
              <th>Link nhạc (YouTube / URL)</th>
              <th style="width:240px;">Thao tác</th>
            </tr>
          </thead>
          <tbody>${rows || '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">Chưa có bài nhạc nào. Bấm "Thêm bài nhạc" để dán link YouTube hoặc MP3.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
}
function bindMusicTab() {
    const openTrackModal = (idx = null) => {
        const list = requireData().playlist || [];
        const item = idx !== null ? list[idx] : { id: `trk-${Date.now()}`, title: '', artist: '', url: '' };
        openModal(idx !== null ? 'Chỉnh sửa bài nhạc' : 'Thêm link nhạc mới', `
        <div class="form-grid">
          <div class="form-field">
            <label>Tên bài hát</label>
            <input name="title" class="form-input" required value="${escapeHtml(item.title)}" placeholder="Ví dụ: Tết Đong Đầy" />
          </div>
          <div class="form-field">
            <label>Nghệ sĩ / Ghi chú (tùy chọn)</label>
            <input name="artist" class="form-input" value="${escapeHtml(item.artist || '')}" placeholder="KHOA, Kay Trần..." />
          </div>
          <div class="form-field full-width">
            <label>Link YouTube hoặc Link nhạc trực tiếp (.mp3 / .m4a / .ogg)</label>
            <input name="url" type="url" class="form-input" required value="${escapeHtml(item.url)}" placeholder="https://youtu.be/... hoặc https://example.com/song.mp3" />
          </div>
        </div>
      `, 'Áp dụng', (fd) => {
            const title = String(fd.get('title') || '').trim();
            const artist = String(fd.get('artist') || '').trim();
            const rawUrl = String(fd.get('url') || '').trim();
            const safeUrl = sanitizeUrl(rawUrl);
            if (!title || safeUrl === '#') {
                showToast('Vui lòng nhập tên bài hát và link http/https hợp lệ.', 'warning');
                return false;
            }
            const data = requireData();
            if (!Array.isArray(data.playlist))
                data.playlist = [];
            const record = { id: item.id || `trk-${Date.now()}`, title, artist, url: safeUrl };
            if (idx !== null)
                data.playlist[idx] = record;
            else
                data.playlist.push(record);
            markDirty(true);
            renderActiveTab();
        });
    };
    document.getElementById('btn-add-track')?.addEventListener('click', () => openTrackModal(null));
    document.querySelectorAll('[data-edit-track]').forEach((btn) => btn.addEventListener('click', () => openTrackModal(Number(btn.getAttribute('data-edit-track')))));
    document.querySelectorAll('[data-del-track]').forEach((btn) => btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-del-track'));
        const list = requireData().playlist || [];
        if (list[idx]?.id === previewingTrackId)
            stopPreviewAudio();
        list.splice(idx, 1);
        markDirty(true);
        renderActiveTab();
    }));
    document.querySelectorAll('[data-move-track]').forEach((btn) => btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-move-track'));
        const dir = Number(btn.getAttribute('data-dir'));
        const list = requireData().playlist || [];
        const target = idx + dir;
        if (target < 0 || target >= list.length)
            return;
        [list[idx], list[target]] = [list[target], list[idx]];
        markDirty(true);
        renderActiveTab();
    }));
    document.querySelectorAll('[data-preview-track]').forEach((btn) => btn.addEventListener('click', async () => {
        const idx = Number(btn.getAttribute('data-preview-track'));
        const track = (requireData().playlist || [])[idx];
        if (!track)
            return;
        if (previewingTrackId === track.id) {
            stopPreviewAudio();
            renderActiveTab();
            return;
        }
        stopPreviewAudio();
        adminPreviewPlayer = createAudioPlayer([track], {
            onError(msg) {
                stopPreviewAudio();
                showToast(msg, 'error');
                if (state.activeTab === 'music')
                    renderActiveTab();
            }
        });
        previewingTrackId = track.id;
        renderActiveTab();
        await adminPreviewPlayer.toggle();
    }));
}
window.addEventListener('beforeunload', (e) => {
    if (state.dirty) {
        e.preventDefault();
        e.returnValue = '';
    }
});
async function initAdminApp() {
    const savedSessionPin = sessionStorage.getItem(ADMIN_SESSION_PIN_KEY);
    if (savedSessionPin) {
        const result = await verifyAdminPin(savedSessionPin);
        if (result.ok) {
            state.pin = savedSessionPin;
            state.storageMode = result.storageMode;
            state.isDefaultDemoPin = Boolean(result.isDefaultDemoPin);
            state.pinSource = result.pinSource || 'file';
            const loaded = await loadEventData();
            state.data = cloneData(loaded.data);
            state.storageMode = loaded.storageMode;
            renderDashboard();
            return;
        }
        sessionStorage.removeItem(ADMIN_SESSION_PIN_KEY);
    }
    renderPinGate();
}
initAdminApp();
