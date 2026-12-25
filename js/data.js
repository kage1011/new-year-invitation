/**
 * data.ts — Cấu trúc dữ liệu mẫu dùng chung, tầng lưu trữ đồng bộ,
 * nén/upload ảnh Đầu tàu và tìm kiếm thông minh theo Mã NV / Tên Việt / Tên tiếng Anh
 */
export const STORAGE_KEY = 'chuyen_tau_tat_nien_2026_2027_v2';
export const DEMO_PIN_FALLBACK = '2027';
export const ADMIN_SESSION_PIN_KEY = 'chuyen_tau_admin_pin_session';
/** Dữ liệu mẫu mặc định (có sẵn tên tiếng Anh để test ngay ví dụ Vũ Quang Nam / Peter) */
export const DEFAULT_DATA = {
    version: 2,
    updatedAt: '2026-12-22T00:00:00.000Z',
    event: {
        name: 'Chuyến Tàu Tất Niên 2026 → 2027',
        shortName: 'Tất Niên 2026 → 2027',
        organizer: 'Phòng Công Nghệ & Sản Phẩm',
        tagline: 'Cùng nhìn lại một năm rực rỡ, giữ chặt khoảnh khắc gắn kết và tăng tốc tiến vào năm mới 2027!',
        startTime: '2027-01-22T18:00',
        endTime: '2027-01-22T22:00',
        venueName: 'Sảnh Starlight — Khách sạn Equatorial TP.HCM',
        venueAddress: '242 Trần Bình Trọng, Phường 4, Quận 5, TP. Hồ Chí Minh',
        mapUrl: 'https://maps.google.com/?q=Equatorial+Ho+Chi+Minh+City',
        parkingNote: 'Gửi xe miễn phí tại hầm B1 & B2 (cổng đường Trần Bình Trọng). Vui lòng lấy phiếu tại quầy Check-in Toa 0 để được miễn phí khi ra về.',
        checkinNote: 'Mở cửa đón khách từ 17:30. Mỗi khách nhận 1 vé tàu lưu niệm kèm số may mắn rút thăm lì xì.',
        greetingTitle: 'Chào mừng hành khách lên chuyến tàu đặc biệt cuối năm!',
        greetingBody: 'Năm 2026 đã đi qua với thật nhiều cột mốc đáng nhớ — những đêm chạy deadline sát cánh, những lần ra mắt sản phẩm hồi hộp và cả những tiếng cười vỡ òa sau mỗi buổi tổng kết. Chuyến tàu Tất Niên 2026 → 2027 là dịp để cả team tạm gác bàn phím, nâng ly cảm ơn nhau và cùng nạp đầy năng lượng cho hành trình rực rỡ phía trước.',
        spiritBadge: 'Gắn kết • Bứt phá • Rực rỡ',
        heroImageUrl: '',
        heroImageAlt: 'Ảnh kỷ niệm Chuyến tàu Tất Niên 2026 → 2027',
        heroImageMode: 'combined',
        teamPhotos: [],
        highlights: [
            {
                title: 'Ga Ký Ức 2026',
                description: 'Thước phim recap những khoảnh khắc chân thật nhất, giải thưởng đồng đội vui nhộn và bức tường ảnh polaroid.'
            },
            {
                title: 'Bàn Tiệc & Âm Nhạc',
                description: 'Thực đơn Á – Âu chọn lọc, khu mocktail/cocktail đón xuân và sân khấu acoustic sôi động xuyên suốt buổi tối.'
            },
            {
                title: 'Lì Xì Lộc Xuân 2027',
                description: 'Vòng quay may mắn trên vé tàu với tổng giá trị quà tặng hấp dẫn và phong bao lì xì bất ngờ cho mọi hành khách.'
            }
        ]
    },
    dressCode: {
        summary: 'Lên đồ trẻ trung, có điểm nhấn đỏ cam hoặc vàng ánh kim để lên ảnh thật rực rỡ dưới ánh đèn ga đêm.',
        colors: [
            { name: 'Xanh Đêm Sâu', hex: '#0F1733', note: 'Nền chủ đạo, lịch lãm & dễ phối' },
            { name: 'Đỏ Cam Rực Rỡ', hex: '#FF5A36', note: 'Điểm nhấn năng động đón Tết' },
            { name: 'Vàng Neon Dịu', hex: '#FFD166', note: 'Phụ kiện, cà vạt, khuyên tai' },
            { name: 'Trắng Kem Ấm', hex: '#FFF8EC', note: 'Sơ mi, đầm hoặc áo khoác ngoài' }
        ],
        outfits: [
            {
                id: 'of-1',
                gender: 'nam',
                style: 'nang-dong',
                title: 'Smart-Streetwear Ga Đêm',
                description: 'Áo thun cổ tròn trắng kem phối jacket bomber xanh navy, quần tây ống suông và sneaker trắng.',
                tip: 'Thêm vớ hoặc pin cài áo đỏ cam để bắt trọn vibe chuyến tàu.'
            },
            {
                id: 'of-2',
                gender: 'nu',
                style: 'nang-dong',
                title: 'Chic Năng Động Đón Xuân',
                description: 'Chân váy midi xếp ly vàng đồng hoặc kem, áo len dệt kim đỏ cam và boots cổ thấp.',
                tip: 'Túi mini ánh kim giúp outfit sáng bừng khi chụp góc booth đèn lồng.'
            },
            {
                id: 'of-3',
                gender: 'nam',
                style: 'lich-su',
                title: 'Modern Classic Tối Giản',
                description: 'Blazer tím than/xanh đen khoác ngoài sơ mi trắng kem, quần âu tối màu và giày loafer.',
                tip: 'Khăn túi (pocket square) màu cam đất hoặc vàng nhạt là điểm cộng tinh tế.'
            },
            {
                id: 'of-4',
                gender: 'nu',
                style: 'lich-su',
                title: 'Thanh Lịch Tiệc Tối',
                description: 'Đầm slip dress hoặc jumpsuit lụa xanh đêm sâu kèm áo khoác tweed kem nhẹ nhàng.',
                tip: 'Chọn khuyên tai vàng bản nhỏ và giày gót nhọn để tôn dáng gọn gàng.'
            },
            {
                id: 'of-5',
                gender: 'nam',
                style: 'noi-bat',
                title: 'Tâm Điểm Sân Khấu 2027',
                description: 'Áo sơ mi satin đỏ cam hoặc burgundy mở cổ, phối blazer đen và phụ kiện dây xích/đồng hồ mặt vàng.',
                tip: 'Tự tin lên sân khấu nhận giải hoặc bốc thăm lì xì cực ăn ảnh.'
            },
            {
                id: 'of-6',
                gender: 'nu',
                style: 'noi-bat',
                title: 'Sparkle Xuân Đinh Mùi',
                description: 'Đầm kim tuyến nhẹ tông vàng champagne hoặc đỏ cam san hô kết hợp clutch dự tiệc.',
                tip: 'Layout makeup căng bóng tông đào cam sẽ rất hợp ánh đèn ấm trong sảnh.'
            }
        ]
    },
    schedule: [
        {
            id: 'sc-1',
            time: '17:30 – 18:15',
            title: 'Check-in & Lên Tàu',
            tag: 'Đón khách',
            note: 'Nhận vé tàu số may mắn, chụp ảnh booth Ga Đêm 2026 và thưởng thức đồ uống chào mừng.'
        },
        {
            id: 'sc-2',
            time: '18:15 – 18:45',
            title: 'Khai Tiệc & Phát Biểu',
            tag: 'Khai tiệc',
            note: 'Hồi còi khởi hành chuyến tàu, chiếu video tổng kết 2026 và nâng ly khai tiệc năm mới.'
        },
        {
            id: 'sc-3',
            time: '18:45 – 19:45',
            title: 'Tiệc Tối & Vinh Danh',
            tag: 'Ẩm thực',
            note: 'Dùng bữa tối thân mật kết hợp trao các giải thưởng đồng đội sáng tạo nhất năm.'
        },
        {
            id: 'sc-4',
            time: '19:45 – 20:30',
            title: 'Giao Lưu & Minigame',
            tag: 'Giao lưu',
            note: 'Trò chơi đồng đội siêu vui, acoustic live và phần giao lưu ca hát mở sân khấu.'
        },
        {
            id: 'sc-5',
            time: '20:30 – 21:15',
            title: 'Rút Thăm Lì Xì Lộc Xuân',
            tag: 'Điểm nhấn',
            note: 'Quay số trực tiếp theo mã vé tàu với hàng loạt phần quà công nghệ và bao lì xì vàng.'
        },
        {
            id: 'sc-6',
            time: '21:15 – 22:00',
            title: 'Chụp Ảnh Tập Thể & Hạ Ga',
            tag: 'Kết thúc',
            note: 'Lưu giữ khoảnh khắc toàn đội, phát quà lưu niệm và gửi lời chúc Tết Đinh Mùi 2027.'
        }
    ],
    employees: [
        {
            maNV: 'NV001',
            hoTen: 'Nguyễn Minh Anh',
            tenTiengAnh: 'Mia',
            boPhan: 'Frontend Engineering',
            loiNhan: 'Cảm ơn Minh Anh vì những giao diện mượt mà và tinh thần tỉ mỉ suốt năm 2026. Chúc bạn bước sang năm 2027 thật nhiều cảm hứng sáng tạo, luôn rạng rỡ và bứt phá mạnh mẽ!'
        },
        {
            maNV: 'NV002',
            hoTen: 'Vũ Quang Nam',
            tenTiengAnh: 'Peter',
            boPhan: 'Backend & Cloud',
            loiNhan: 'Hệ thống chạy êm ru cả mùa cao điểm là nhờ đôi tay vững vàng của Quang Nam (Peter). Chúc anh một năm mới code không bug, deploy một phát ăn ngay và sức khỏe dồi dào!'
        },
        {
            maNV: 'NV003',
            hoTen: 'Lê Thảo Vy',
            tenTiengAnh: 'Chloe',
            boPhan: 'Product Design (UI/UX)',
            loiNhan: 'Mỗi màn hình sản phẩm đều có dấu ấn tinh tế của Thảo Vy. Chúc bạn năm 2027 ngập tràn ý tưởng mới, luôn bình an, vui vẻ và thật nhiều chuyến đi đáng nhớ!'
        },
        {
            maNV: 'NV004',
            hoTen: 'Phạm Quốc Bảo',
            tenTiengAnh: 'Ben',
            boPhan: 'QA & Automation',
            loiNhan: 'Cảm ơn Quốc Bảo đã luôn là tấm lá chắn chắc chắn trước mỗi bản phát hành. Chúc Bảo năm mới 2027 gặp thật nhiều may mắn, tài lộc hanh thông và bách phát bách trúng đêm rút thăm!'
        },
        {
            maNV: 'NV005',
            hoTen: 'Võ Ngọc Hân',
            tenTiengAnh: 'Hannah',
            boPhan: 'Product Management',
            loiNhan: 'Cảm ơn Ngọc Hân luôn giữ nhịp cho cả đội giữa hàng tá mục tiêu lớn. Chúc bạn sang năm 2027 vạn sự thuận lợi, mỗi roadmap đều về đích sớm và nhiều niềm vui mới!'
        },
        {
            maNV: 'NV006',
            hoTen: 'Đặng Gia Huy',
            tenTiengAnh: 'Kevin',
            boPhan: 'Mobile Engineering',
            loiNhan: 'Từ iOS đến Android đều mượt nhờ sự kiên nhẫn của Gia Huy. Chúc Huy năm mới 2027 sức khỏe bền bỉ, tinh thần luôn cháy và đạt được mọi mục tiêu cá nhân!'
        },
        {
            maNV: 'NV007',
            hoTen: 'Bùi Khánh Linh',
            tenTiengAnh: 'Lynn',
            boPhan: 'Data & Analytics',
            loiNhan: 'Những con số biết nói của Khánh Linh đã giúp team đi đúng hướng suốt cả năm. Chúc Linh đón Tết Đinh Mùi thật ấm áp, hạnh phúc và rực rỡ như chính nụ cười của bạn!'
        },
        {
            maNV: 'NV008',
            hoTen: 'Hoàng Đức Thịnh',
            tenTiengAnh: 'Lucas',
            boPhan: 'DevOps & SRE',
            loiNhan: 'Cảm ơn Đức Thịnh vì luôn sẵn sàng trực chiến giữ cho dịch vụ ổn định 24/7. Chúc anh năm 2027 thật nhiều thời gian nghỉ ngơi chất lượng, an khang thịnh vượng!'
        }
    ],
    playlist: []
};
/** Tạo bản sao sâu an toàn */
export function cloneData(data) {
    return JSON.parse(JSON.stringify(data));
}
/** Escape HTML để chống XSS khi render chuỗi do người dùng chỉnh sửa */
export function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
/** Chỉ cho phép URL http/https hợp lệ */
export function sanitizeUrl(url) {
    const trimmed = String(url || '').trim();
    if (!trimmed)
        return '#';
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
            return parsed.href;
        }
    }
    catch {
        return '#';
    }
    return '#';
}
/** Trích xuất Video ID từ các dạng link YouTube (youtu.be, youtube.com/watch, shorts, embed, music.youtube.com) */
export function extractYouTubeVideoId(url) {
    const safe = sanitizeUrl(url);
    if (safe === '#')
        return null;
    try {
        const parsed = new URL(safe);
        const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();
        let candidate = '';
        if (host === 'youtu.be') {
            candidate = parsed.pathname.split('/').filter(Boolean)[0] || '';
        }
        else if (host === 'youtube.com' ||
            host === 'm.youtube.com' ||
            host === 'music.youtube.com' ||
            host === 'youtube-nocookie.com') {
            if (parsed.pathname === '/watch') {
                candidate = parsed.searchParams.get('v') || '';
            }
            else {
                const parts = parsed.pathname.split('/').filter(Boolean);
                if (parts.length >= 2 && ['shorts', 'embed', 'live', 'v'].includes(parts[0])) {
                    candidate = parts[1];
                }
            }
        }
        return /^[a-zA-Z0-9_-]{11}$/.test(candidate) ? candidate : null;
    }
    catch {
        return null;
    }
}
/** Kiểm tra nguồn ảnh đầu tàu hợp lệ (an toàn) */
export function sanitizeImageSrc(src) {
    const trimmed = String(src || '').trim();
    if (!trimmed)
        return '';
    if (/^\/uploads\/hero-[a-zA-Z0-9._-]+\.(png|jpg|jpeg|webp|gif)$/i.test(trimmed)) {
        return trimmed;
    }
    if (/^data:image\/(png|jpeg|webp|gif);base64,/i.test(trimmed)) {
        return trimmed;
    }
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:')
            return parsed.href;
    }
    catch {
        return '';
    }
    return '';
}
/** Kiểm tra mã màu hex hợp lệ */
export function sanitizeHex(hex, fallback = '#FFD166') {
    const trimmed = String(hex || '').trim();
    return /^#[0-9a-fA-F]{6}$/.test(trimmed) || /^#[0-9a-fA-F]{3}$/.test(trimmed)
        ? trimmed
        : fallback;
}
/**
 * Chuẩn hóa chuỗi tiếng Việt: chữ thường, bỏ dấu, chuyển đ -> d, gọn khoảng trắng
 * Ví dụ: "Vũ Quang Nam" -> "vu quang nam"
 */
export function normalizeVietnamese(str) {
    return String(str || '')
        .trim()
        .toLowerCase()
        .replace(/đ/g, 'd')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\s+/g, ' ');
}
/**
 * Tìm kiếm nhân viên thông minh & xếp hạng theo độ khớp:
 * Hỗ trợ: Mã NV, tên tiếng Việt đầy đủ (có/không dấu), tên đệm + tên ("quang nam"),
 * tên gọi ngắn ("nam"), hoặc tên tiếng Anh ("peter")
 */
export function matchEmployeesRanked(employees, rawQuery) {
    const query = normalizeVietnamese(rawQuery);
    if (!query)
        return [];
    const qTokens = query.split(' ').filter(Boolean);
    const results = [];
    for (const employee of employees || []) {
        const code = normalizeVietnamese(employee.maNV);
        const fullName = normalizeVietnamese(employee.hoTen);
        const englishName = normalizeVietnamese(employee.tenTiengAnh);
        const vnTokens = fullName.split(' ').filter(Boolean);
        const enTokens = englishName.split(' ').filter(Boolean);
        let score = 0;
        let reason = 'partial';
        if (code && code === query) {
            score = 100;
            reason = 'code';
        }
        else if (fullName && fullName === query) {
            score = 98;
            reason = 'fullName';
        }
        else if (englishName && englishName === query) {
            score = 96;
            reason = 'englishName';
        }
        else if (fullName && (fullName.endsWith(` ${query}`) || vnTokens[vnTokens.length - 1] === query)) {
            // Khớp trực tiếp tên gọi hoặc cụm tên cuối (VD: "nam" hoặc "quang nam" cho "Vũ Quang Nam")
            score = 90;
            reason = 'givenName';
        }
        else if (englishName && enTokens.includes(query)) {
            score = 88;
            reason = 'englishName';
        }
        else if (vnTokens.includes(query)) {
            score = 80;
            reason = 'givenName';
        }
        else if (qTokens.length > 1 && qTokens.every((t) => vnTokens.includes(t) || enTokens.includes(t))) {
            // Gõ nhiều từ không liền kề nhưng đều thuộc tên Việt/Anh
            score = 75;
            reason = 'partial';
        }
        else if (code && code.includes(query)) {
            score = 70;
            reason = 'code';
        }
        else if (englishName && englishName.includes(query)) {
            score = 65;
            reason = 'englishName';
        }
        else if (fullName && fullName.includes(query)) {
            score = 60;
            reason = 'partial';
        }
        if (score > 0) {
            results.push({ employee, score, reason });
        }
    }
    return results.sort((a, b) => b.score - a.score || a.employee.hoTen.localeCompare(b.employee.hoTen, 'vi'));
}
/** Trả về danh sách Employee đã sắp xếp theo độ liên quan */
export function findEmployees(employees, rawQuery) {
    return matchEmployeesRanked(employees, rawQuery).map((m) => m.employee);
}
/** Đọc dữ liệu từ localStorage */
export function readLocalData() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw)
            return null;
        const parsed = JSON.parse(raw);
        return validateDataShape(parsed) ? parsed : null;
    }
    catch {
        return null;
    }
}
/** Lưu bản sao vào localStorage */
export function writeLocalData(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
    catch {
        // Bỏ qua nếu trình duyệt đầy dung lượng hoặc chặn storage
    }
}
/** Kiểm tra cấu trúc dữ liệu tối thiểu */
export function validateDataShape(obj) {
    if (!obj || typeof obj !== 'object')
        return false;
    const rec = obj;
    return Boolean(rec.event &&
        typeof rec.event === 'object' &&
        Array.isArray(rec.schedule) &&
        Array.isArray(rec.employees) &&
        rec.dressCode &&
        Array.isArray(rec.dressCode.colors) &&
        Array.isArray(rec.dressCode.outfits));
}
/** Hợp nhất dữ liệu cũ/mới với mặc định để tránh thiếu trường */
export function mergeWithDefaults(partial) {
    if (!validateDataShape(partial))
        return cloneData(DEFAULT_DATA);
    return {
        version: partial.version || 2,
        updatedAt: partial.updatedAt || DEFAULT_DATA.updatedAt,
        event: {
            ...DEFAULT_DATA.event,
            ...partial.event,
            heroImageMode: partial.event.heroImageMode === 'replace' ? 'replace' : 'combined',
            teamPhotos: Array.isArray(partial.event.teamPhotos) ? partial.event.teamPhotos.filter((url) => typeof url === 'string').slice(0, 3) : [],
            highlights: Array.isArray(partial.event.highlights) && partial.event.highlights.length > 0
                ? partial.event.highlights
                : cloneData(DEFAULT_DATA.event.highlights)
        },
        dressCode: {
            summary: partial.dressCode.summary ?? DEFAULT_DATA.dressCode.summary,
            colors: Array.isArray(partial.dressCode.colors) ? partial.dressCode.colors : [],
            outfits: Array.isArray(partial.dressCode.outfits) ? partial.dressCode.outfits : []
        },
        schedule: Array.isArray(partial.schedule) ? partial.schedule : [],
        employees: Array.isArray(partial.employees)
            ? partial.employees.map((e) => ({
                maNV: String(e.maNV || '').trim(),
                hoTen: String(e.hoTen || '').trim(),
                tenTiengAnh: String(e.tenTiengAnh || '').trim(),
                boPhan: String(e.boPhan || '').trim(),
                loiNhan: String(e.loiNhan || '').trim(),
                hinhAnh: String(e.hinhAnh || '').trim()
            }))
            : [],
        playlist: Array.isArray(partial.playlist)
            ? partial.playlist
                .map((t, i) => ({
                id: String(t.id || `trk-${i + 1}`),
                title: String(t.title || '').trim(),
                artist: String(t.artist || '').trim(),
                url: String(t.url || '').trim()
            }))
                .filter((t) => t.title && t.url)
            : []
    };
}
/** Tải dữ liệu sự kiện mới nhất (ưu tiên Server API, fallback localStorage) */
export async function loadEventData() {
    try {
        const res = await fetch('/api/data', { cache: 'no-store' });
        if (res.ok) {
            const payload = (await res.json());
            if (payload.data && validateDataShape(payload.data)) {
                const merged = mergeWithDefaults(payload.data);
                writeLocalData(merged);
                return { data: merged, storageMode: 'server', isSeeded: true };
            }
            const seeded = cloneData(DEFAULT_DATA);
            writeLocalData(seeded);
            return { data: seeded, storageMode: 'server', isSeeded: false };
        }
    }
    catch {
        // Fallback localStorage nếu không có backend
    }
    const local = readLocalData();
    if (local) {
        return { data: mergeWithDefaults(local), storageMode: 'local', isSeeded: true };
    }
    return { data: cloneData(DEFAULT_DATA), storageMode: 'local', isSeeded: false };
}
/** Xác thực mã PIN quản trị */
export async function verifyAdminPin(pin) {
    const cleanPin = String(pin || '').trim();
    try {
        const res = await fetch('/api/verify-pin', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pin: cleanPin })
        });
        const body = (await res.json().catch(() => ({})));
        if (res.ok && body.ok) {
            return {
                ok: true,
                storageMode: 'server',
                isDefaultDemoPin: Boolean(body.isDefaultDemoPin),
                pinSource: body.pinSource || 'file'
            };
        }
        if (res.status === 401) {
            return { ok: false, storageMode: 'server', error: body.error || 'Mã PIN không đúng.' };
        }
    }
    catch {
        // Fallback chế độ cục bộ
    }
    const localCustomPin = localStorage.getItem('chuyen_tau_demo_pin') || DEMO_PIN_FALLBACK;
    if (cleanPin === localCustomPin) {
        return {
            ok: true,
            storageMode: 'local',
            isDefaultDemoPin: localCustomPin === DEMO_PIN_FALLBACK,
            pinSource: 'local'
        };
    }
    return { ok: false, storageMode: 'local', error: 'Mã PIN không đúng. Vui lòng thử lại.' };
}
/** Nén ảnh phía client (giới hạn chiều rộng 1400px, chuyển WebP nếu hỗ trợ) để tải cực nhanh */
export function compressImageFile(file, maxDimension = 1400, quality = 0.86) {
    return new Promise((resolve, reject) => {
        if (!/^image\/(png|jpeg|webp|gif)$/i.test(file.type)) {
            reject(new Error('Chỉ hỗ trợ ảnh PNG, JPG, WebP hoặc GIF.'));
            return;
        }
        // Giữ nguyên GIF để không mất hiệu ứng động
        if (file.type === 'image/gif') {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result || ''));
            reader.onerror = () => reject(new Error('Không thể đọc file ảnh.'));
            reader.readAsDataURL(file);
            return;
        }
        const img = new Image();
        const objectUrl = URL.createObjectURL(file);
        img.onload = () => {
            URL.revokeObjectURL(objectUrl);
            let { width, height } = img;
            if (width > maxDimension || height > maxDimension) {
                const scale = maxDimension / Math.max(width, height);
                width = Math.round(width * scale);
                height = Math.round(height * scale);
            }
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
                reject(new Error('Trình duyệt không hỗ trợ xử lý ảnh.'));
                return;
            }
            ctx.drawImage(img, 0, 0, width, height);
            // Giữ PNG nếu ảnh có thể cần nền trong suốt, còn lại ưu tiên WebP/JPEG
            const outType = file.type === 'image/png' ? 'image/png' : 'image/webp';
            const dataUrl = canvas.toDataURL(outType, quality);
            if (dataUrl.startsWith(`data:${outType}`)) {
                resolve(dataUrl);
            }
            else {
                resolve(canvas.toDataURL('image/jpeg', quality));
            }
        };
        img.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            reject(new Error('File ảnh bị lỗi hoặc không đọc được.'));
        };
        img.src = objectUrl;
    });
}
/** Upload ảnh Đầu tàu lên máy chủ (/api/upload) hoặc trả về Data URL khi ở chế độ cục bộ */
export async function uploadHeroImage(file, pin, storageMode) {
    const dataUrl = await compressImageFile(file);
    if (storageMode === 'server') {
        const res = await fetch('/api/upload', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Admin-Pin': pin
            },
            body: JSON.stringify({ filename: file.name, dataUrl })
        });
        const body = (await res.json().catch(() => ({})));
        if (!res.ok || !body.ok || !body.url) {
            throw new Error(body.error || 'Không thể tải ảnh lên máy chủ.');
        }
        return { ok: true, url: body.url, storageMode: 'server' };
    }
    return { ok: true, url: dataUrl, storageMode: 'local' };
}
/** Lưu dữ liệu sự kiện lên máy chủ + cache vào localStorage */
export async function saveEventData(data, pin, storageMode) {
    const prepared = mergeWithDefaults({ ...data, updatedAt: new Date().toISOString() });
    writeLocalData(prepared);
    if (storageMode === 'server') {
        const res = await fetch('/api/data', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'X-Admin-Pin': pin
            },
            body: JSON.stringify(prepared)
        });
        const body = (await res.json().catch(() => ({})));
        if (!res.ok || !body.ok) {
            const error = new Error(body.error || 'Không thể lưu dữ liệu lên máy chủ.');
            error.status = res.status;
            throw error;
        }
        const saved = mergeWithDefaults(body.data || prepared);
        writeLocalData(saved);
        return { data: saved, storageMode: 'server' };
    }
    return { data: prepared, storageMode: 'local' };
}
/** Khôi phục dữ liệu mẫu */
export async function resetEventData(pin, storageMode) {
    const fresh = cloneData(DEFAULT_DATA);
    fresh.updatedAt = new Date().toISOString();
    writeLocalData(fresh);
    if (storageMode === 'server') {
        const res = await fetch('/api/reset', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Admin-Pin': pin
            },
            body: JSON.stringify({ data: fresh })
        });
        const body = (await res.json().catch(() => ({})));
        if (!res.ok || !body.ok) {
            throw new Error(body.error || 'Không thể khôi phục dữ liệu trên máy chủ.');
        }
        return { data: mergeWithDefaults(body.data || fresh), storageMode: 'server' };
    }
    return { data: fresh, storageMode: 'local' };
}
/** Đổi mã PIN quản trị */
export async function changeAdminPin(currentPin, newPin, storageMode) {
    if (storageMode === 'server') {
        const res = await fetch('/api/pin', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'X-Admin-Pin': currentPin
            },
            body: JSON.stringify({ newPin })
        });
        const body = (await res.json().catch(() => ({})));
        if (!res.ok || !body.ok) {
            throw new Error(body.error || 'Không thể đổi mã PIN.');
        }
        return true;
    }
    localStorage.setItem('chuyen_tau_demo_pin', String(newPin).trim());
    return true;
}
/** Định dạng ngày giờ tiếng Việt */
export function formatVietnameseDateTime(isoLocal) {
    const date = new Date(isoLocal);
    if (Number.isNaN(date.getTime())) {
        return { dateText: 'Đang cập nhật ngày', timeText: '--:--', fullText: 'Đang cập nhật' };
    }
    const weekdays = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const mins = String(date.getMinutes()).padStart(2, '0');
    const dateText = `${weekdays[date.getDay()]}, ${day}/${month}/${year}`;
    const timeText = `${hours}:${mins}`;
    return { dateText, timeText, fullText: `${timeText} • ${dateText}` };
}
function escapeIcs(text) {
    return String(text || '')
        .replace(/\\/g, '\\\\')
        .replace(/\n/g, '\\n')
        .replace(/,/g, '\\,')
        .replace(/;/g, '\\;');
}
function toIcsUtc(date) {
    return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}
/** Tạo và tải xuống file lịch .ics chuẩn UTF-8 */
export function downloadIcsFile(event) {
    const start = new Date(event.startTime);
    if (Number.isNaN(start.getTime()))
        return false;
    let end = event.endTime ? new Date(event.endTime) : new Date(start.getTime() + 4 * 60 * 60 * 1000);
    if (Number.isNaN(end.getTime()) || end <= start) {
        end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
    }
    const location = [event.venueName, event.venueAddress].filter(Boolean).join(', ');
    const description = [
        event.tagline,
        event.organizer ? `Tổ chức bởi: ${event.organizer}` : '',
        event.checkinNote ? `Check-in: ${event.checkinNote}` : '',
        event.parkingNote ? `Gửi xe: ${event.parkingNote}` : '',
        event.mapUrl ? `Bản đồ: ${event.mapUrl}` : ''
    ]
        .filter(Boolean)
        .join('\n');
    const lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Chuyen Tau Tat Nien//2026-2027//VI',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        'BEGIN:VEVENT',
        'UID:chuyen-tau-tat-nien-2026-2027@local',
        `DTSTAMP:${toIcsUtc(new Date())}`,
        `DTSTART:${toIcsUtc(start)}`,
        `DTEND:${toIcsUtc(end)}`,
        `SUMMARY:${escapeIcs(event.name)}`,
        `DESCRIPTION:${escapeIcs(description)}`,
        `LOCATION:${escapeIcs(location)}`,
        'STATUS:CONFIRMED',
        'END:VEVENT',
        'END:VCALENDAR'
    ];
    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'chuyen-tau-tat-nien-2026-2027.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return true;
}
/** Tải xuống file text (JSON hoặc CSV) */
export function triggerDownload(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}
function escapeCsvCell(value) {
    const str = String(value ?? '');
    return /[",\n\r]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}
/** Xuất danh sách nhân viên ra CSV kèm cột tenTiengAnh và hinhAnh (BOM UTF-8 chuẩn Excel) */
export function employeesToCsv(employees) {
    const header = ['maNV', 'hoTen', 'tenTiengAnh', 'boPhan', 'loiNhan', 'hinhAnh'];
    const rows = (employees || []).map((emp) => header.map((key) => escapeCsvCell(emp[key] || '')).join(','));
    return '\uFEFF' + [header.join(','), ...rows].join('\r\n');
}
function parseCsvLine(line) {
    const cells = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i += 1) {
        const ch = line[i];
        const next = line[i + 1];
        if (ch === '"' && inQuotes && next === '"') {
            current += '"';
            i += 1;
        }
        else if (ch === '"') {
            inQuotes = !inQuotes;
        }
        else if (ch === ',' && !inQuotes) {
            cells.push(current.trim());
            current = '';
        }
        else {
            current += ch;
        }
    }
    cells.push(current.trim());
    return cells;
}
/** Phân tích dữ liệu nhập hàng loạt nhân viên từ JSON hoặc CSV (hỗ trợ cả tenTiengAnh) */
export function parseEmployeesBulk(rawText) {
    const trimmed = String(rawText || '').replace(/^\uFEFF/, '').trim();
    if (!trimmed) {
        throw new Error('Nội dung trống. Vui lòng dán JSON hoặc CSV.');
    }
    if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
        const parsed = JSON.parse(trimmed);
        const list = Array.isArray(parsed)
            ? parsed
            : parsed.employees;
        if (!Array.isArray(list)) {
            throw new Error('JSON cần là mảng nhân viên hoặc đối tượng có khóa "employees".');
        }
        return list
            .map((rawItem) => {
            const item = rawItem;
            return {
                maNV: String(item.maNV ?? item.code ?? '').trim(),
                hoTen: String(item.hoTen ?? item.name ?? '').trim(),
                tenTiengAnh: String(item.tenTiengAnh ?? item.englishName ?? item.tenAnh ?? item.nickname ?? '').trim(),
                boPhan: String(item.boPhan ?? item.department ?? '').trim(),
                loiNhan: String(item.loiNhan ?? item.message ?? '').trim(),
                hinhAnh: String(item.hinhAnh ?? item.image ?? item.photo ?? '').trim()
            };
        })
            .filter((item) => item.maNV && item.hoTen);
    }
    const lines = trimmed
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
    if (lines.length === 0)
        throw new Error('Không tìm thấy dòng dữ liệu CSV nào.');
    const firstCells = parseCsvLine(lines[0]).map((c) => normalizeVietnamese(c));
    const hasHeader = firstCells.includes('manv') ||
        firstCells.includes('hoten') ||
        firstCells.includes('tentienganh') ||
        firstCells.includes('englishname');
    const dataLines = hasHeader ? lines.slice(1) : lines;
    const idx = {
        maNV: hasHeader ? firstCells.indexOf('manv') : 0,
        hoTen: hasHeader ? firstCells.indexOf('hoten') : 1,
        tenTiengAnh: hasHeader
            ? firstCells.findIndex((c) => ['tentienganh', 'englishname', 'tenanh', 'nickname'].includes(c))
            : -1,
        boPhan: hasHeader ? firstCells.indexOf('bophan') : 2,
        loiNhan: hasHeader ? firstCells.indexOf('loinhan') : 3,
        hinhAnh: hasHeader ? firstCells.findIndex((c) => ['hinhanh', 'image', 'photo'].includes(c)) : -1
    };
    // Tương thích ngược cả CSV 4 cột, 5 cột, và 6 cột có hinhAnh
    return dataLines
        .map((line) => {
        const cells = parseCsvLine(line);
        const isFiveColNoHeader = !hasHeader && cells.length >= 5;
        return {
            maNV: String(cells[idx.maNV >= 0 ? idx.maNV : 0] || '').trim(),
            hoTen: String(cells[idx.hoTen >= 0 ? idx.hoTen : 1] || '').trim(),
            tenTiengAnh: isFiveColNoHeader
                ? String(cells[2] || '').trim()
                : idx.tenTiengAnh >= 0
                    ? String(cells[idx.tenTiengAnh] || '').trim()
                    : '',
            boPhan: isFiveColNoHeader
                ? String(cells[3] || '').trim()
                : String(cells[idx.boPhan >= 0 ? idx.boPhan : 2] || '').trim(),
            loiNhan: isFiveColNoHeader
                ? String(cells[4] || '').trim()
                : String(cells[idx.loiNhan >= 0 ? idx.loiNhan : 3] || '').trim(),
            hinhAnh: !hasHeader && cells.length >= 6
                ? String(cells[5] || '').trim()
                : idx.hinhAnh >= 0
                    ? String(cells[idx.hinhAnh] || '').trim()
                    : ''
        };
    })
        .filter((item) => item.maNV && item.hoTen);
}
