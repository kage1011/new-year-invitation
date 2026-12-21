/**
 * server.ts — Máy chủ Node.js viết bằng TypeScript (không cần cài package ngoài khi chạy)
 * Chức năng:
 * 1. Phục vụ file tĩnh (index.html, admin.html, css/, js/, uploads/)
 * 2. Lưu dữ liệu sự kiện dùng chung tại data/event-data.json để mọi thiết bị đều đồng bộ
 * 3. Hỗ trợ upload ảnh đại diện/banner cho mục Khởi đầu (Đầu tàu) lưu tại data/uploads/
 * 4. Bảo vệ thao tác ghi/upload dữ liệu bằng mã PIN (mặc định demo: 2027, đổi qua ADMIN_PIN hoặc trang Admin)
 */

import http, { IncomingMessage, ServerResponse } from 'http';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

// Khi chạy từ dist-server/server.js, ROOT_DIR là thư mục gốc của project
const ROOT_DIR = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.join(ROOT_DIR, 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const DATA_FILE = path.join(DATA_DIR, 'event-data.json');
const CONFIG_FILE = path.join(DATA_DIR, 'config.json');
const MAX_BODY_SIZE = 7 * 1024 * 1024; // 7MB (đủ cho payload upload ảnh nén base64)
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // Giới hạn file ảnh tối đa 5MB

interface PinConfig {
  pinSalt: string;
  pinHash: string;
  isDefaultDemo?: boolean;
  updatedAt?: string;
  source?: 'env' | 'file';
}

interface UploadPayload {
  filename?: string;
  dataUrl?: string;
}

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.ics': 'text/calendar; charset=utf-8',
  '.webp': 'image/webp',
  '.gif': 'image/gif'
};

const IMAGE_MIME_EXT: Record<string, string> = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/webp': '.webp',
  'image/gif': '.gif'
};

const PUBLIC_ROOT_FILES = new Set(['/index.html', '/admin.html', '/favicon.ico']);
const PUBLIC_PREFIXES = ['/css/', '/js/'];

/** Đảm bảo thư mục data/ và data/uploads/ tồn tại */
function ensureDataDirs(): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

/** Băm mã PIN bằng scrypt kèm salt ngẫu nhiên */
function hashPin(pin: string, salt?: string): { salt: string; hash: string } {
  const usedSalt = salt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(pin), usedSalt, 32).toString('hex');
  return { salt: usedSalt, hash };
}

/** Kiểm tra mã PIN an toàn chống timing attack */
function verifyPinHash(pin: string, config: PinConfig | null): boolean {
  if (!pin || !config?.pinSalt || !config?.pinHash) return false;
  const candidate = crypto.scryptSync(String(pin), config.pinSalt, 32);
  const expected = Buffer.from(config.pinHash, 'hex');
  if (candidate.length !== expected.length) return false;
  return crypto.timingSafeEqual(candidate, expected);
}

/** Đọc hoặc khởi tạo cấu hình PIN quản trị */
function loadConfig(): PinConfig {
  ensureDataDirs();
  if (process.env.ADMIN_PIN) {
    const { salt, hash } = hashPin(process.env.ADMIN_PIN);
    return { pinSalt: salt, pinHash: hash, source: 'env' };
  }
  if (fs.existsSync(CONFIG_FILE)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8')) as PinConfig;
      if (parsed.pinSalt && parsed.pinHash) {
        return { ...parsed, source: 'file' };
      }
    } catch {
      // Nếu file lỗi sẽ khởi tạo lại bản demo
    }
  }
  const { salt, hash } = hashPin('2027');
  const initial: PinConfig = { pinSalt: salt, pinHash: hash, isDefaultDemo: true };
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(initial, null, 2), 'utf8');
  return { ...initial, source: 'file' };
}

/** Lưu mã PIN mới vào data/config.json */
function savePin(newPin: string): PinConfig {
  ensureDataDirs();
  const { salt, hash } = hashPin(newPin);
  const updated: PinConfig = {
    pinSalt: salt,
    pinHash: hash,
    isDefaultDemo: false,
    updatedAt: new Date().toISOString()
  };
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(updated, null, 2), 'utf8');
  return updated;
}

/** Đọc dữ liệu sự kiện dùng chung */
function readEventData(): Record<string, unknown> | null {
  ensureDataDirs();
  if (!fs.existsSync(DATA_FILE)) return null;
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')) as Record<string, unknown>;
}

/** Ghi dữ liệu sự kiện nguyên tử (ghi file tạm rồi đổi tên) */
function writeEventData(payload: Record<string, unknown>): Record<string, unknown> {
  ensureDataDirs();
  const tmpFile = `${DATA_FILE}.tmp`;
  const dataWithMeta = { ...payload, updatedAt: new Date().toISOString() };
  fs.writeFileSync(tmpFile, JSON.stringify(dataWithMeta, null, 2), 'utf8');
  fs.renameSync(tmpFile, DATA_FILE);
  return dataWithMeta;
}

/** Kiểm tra cấu trúc dữ liệu sự kiện hợp lệ */
function isValidEventData(obj: unknown): obj is Record<string, unknown> {
  if (!obj || typeof obj !== 'object') return false;
  const rec = obj as Record<string, unknown>;
  if (!rec.event || typeof rec.event !== 'object') return false;
  if (!Array.isArray(rec.schedule) || !Array.isArray(rec.employees)) return false;
  if (!rec.dressCode || typeof rec.dressCode !== 'object') return false;
  const dc = rec.dressCode as Record<string, unknown>;
  return Array.isArray(dc.colors) && Array.isArray(dc.outfits);
}

/** Đọc body JSON từ HTTP request */
function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => {
      size += chunk.length;
      if (size > MAX_BODY_SIZE) {
        reject(new Error('BODY_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? (JSON.parse(text) as Record<string, unknown>) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

/** Trả JSON kèm header an toàn */
function sendJson(res: ServerResponse, statusCode: number, body: unknown): void {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(JSON.stringify(body));
}

/** Xác thực header X-Admin-Pin */
function isAuthorized(req: IncomingMessage): boolean {
  const headerPin = req.headers['x-admin-pin'];
  const pin = Array.isArray(headerPin) ? headerPin[0] : headerPin || '';
  return verifyPinHash(pin, loadConfig());
}

/** Lưu ảnh base64 upload cho mục Khởi đầu vào data/uploads/ */
function saveUploadedImage(dataUrl: string): { filename: string; url: string } {
  const match = /^data:(image\/(?:png|jpeg|webp|gif));base64,([A-Za-z0-9+/=\s]+)$/.exec(dataUrl.trim());
  if (!match) {
    throw new Error('INVALID_IMAGE_FORMAT');
  }
  const mimeType = match[1];
  const ext = IMAGE_MIME_EXT[mimeType];
  const buffer = Buffer.from(match[2].replace(/\s+/g, ''), 'base64');

  if (buffer.length === 0) {
    throw new Error('EMPTY_IMAGE');
  }
  if (buffer.length > MAX_IMAGE_BYTES) {
    throw new Error('IMAGE_TOO_LARGE');
  }

  ensureDataDirs();
  const safeName = `hero-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
  const dest = path.join(UPLOADS_DIR, safeName);
  fs.writeFileSync(dest, buffer);
  return { filename: safeName, url: `/uploads/${safeName}` };
}

/** Xử lý các route API */
async function handleApi(req: IncomingMessage, res: ServerResponse, pathname: string): Promise<void> {
  if (pathname === '/api/health' && req.method === 'GET') {
    const config = loadConfig();
    sendJson(res, 200, {
      ok: true,
      storage: 'server',
      hasSavedData: fs.existsSync(DATA_FILE),
      isDefaultDemoPin: Boolean(config.isDefaultDemo)
    });
    return;
  }

  if (pathname === '/api/data' && req.method === 'GET') {
    try {
      const data = readEventData();
      sendJson(res, 200, { data, storage: 'server', seeded: Boolean(data) });
    } catch (err) {
      console.error('Lỗi đọc event-data.json:', err);
      sendJson(res, 500, { error: 'Không thể đọc dữ liệu trên máy chủ.' });
    }
    return;
  }

  if (pathname === '/api/verify-pin' && req.method === 'POST') {
    try {
      const body = await readJsonBody(req);
      const config = loadConfig();
      const valid = verifyPinHash(String(body.pin || ''), config);
      if (!valid) {
        sendJson(res, 401, { ok: false, error: 'Mã PIN không đúng. Vui lòng thử lại.' });
        return;
      }
      sendJson(res, 200, {
        ok: true,
        isDefaultDemoPin: Boolean(config.isDefaultDemo),
        pinSource: config.source
      });
    } catch {
      sendJson(res, 400, { ok: false, error: 'Yêu cầu không hợp lệ.' });
    }
    return;
  }

  // Upload ảnh tùy chỉnh cho Đầu tàu (cần PIN quản trị)
  if (pathname === '/api/upload' && req.method === 'POST') {
    if (!isAuthorized(req)) {
      sendJson(res, 401, { ok: false, error: 'Phiên quản trị chưa được xác thực bằng mã PIN.' });
      return;
    }
    try {
      const body = (await readJsonBody(req)) as UploadPayload;
      if (!body.dataUrl || typeof body.dataUrl !== 'string') {
        sendJson(res, 400, { ok: false, error: 'Thiếu dữ liệu ảnh upload.' });
        return;
      }
      const saved = saveUploadedImage(body.dataUrl);
      sendJson(res, 200, { ok: true, url: saved.url, filename: saved.filename, storage: 'server' });
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg === 'BODY_TOO_LARGE' || msg === 'IMAGE_TOO_LARGE') {
        sendJson(res, 413, { ok: false, error: 'Ảnh vượt quá giới hạn dung lượng 5MB.' });
        return;
      }
      if (msg === 'INVALID_IMAGE_FORMAT' || msg === 'EMPTY_IMAGE') {
        sendJson(res, 400, { ok: false, error: 'Chỉ hỗ trợ file ảnh PNG, JPG, WebP hoặc GIF hợp lệ.' });
        return;
      }
      console.error('Lỗi upload ảnh:', err);
      sendJson(res, 500, { ok: false, error: 'Không thể lưu ảnh trên máy chủ.' });
    }
    return;
  }

  if (pathname === '/api/data' && req.method === 'PUT') {
    if (!isAuthorized(req)) {
      sendJson(res, 401, { ok: false, error: 'Phiên quản trị chưa được xác thực bằng mã PIN.' });
      return;
    }
    try {
      const body = await readJsonBody(req);
      if (!isValidEventData(body)) {
        sendJson(res, 400, { ok: false, error: 'Cấu trúc dữ liệu không hợp lệ.' });
        return;
      }
      const saved = writeEventData(body);
      sendJson(res, 200, { ok: true, data: saved, storage: 'server' });
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg === 'BODY_TOO_LARGE') {
        sendJson(res, 413, { ok: false, error: 'Dữ liệu vượt quá giới hạn dung lượng.' });
        return;
      }
      if (msg === 'INVALID_JSON') {
        sendJson(res, 400, { ok: false, error: 'Nội dung JSON không hợp lệ.' });
        return;
      }
      console.error('Lỗi ghi event-data.json:', err);
      sendJson(res, 500, { ok: false, error: 'Không thể lưu dữ liệu trên máy chủ.' });
    }
    return;
  }

  if (pathname === '/api/pin' && req.method === 'PUT') {
    if (!isAuthorized(req)) {
      sendJson(res, 401, { ok: false, error: 'Mã PIN hiện tại không đúng.' });
      return;
    }
    const config = loadConfig();
    if (config.source === 'env') {
      sendJson(res, 403, { ok: false, error: 'Mã PIN đang được khóa qua biến môi trường ADMIN_PIN.' });
      return;
    }
    try {
      const body = await readJsonBody(req);
      const newPin = String(body.newPin || '').trim();
      if (newPin.length < 4 || newPin.length > 20) {
        sendJson(res, 400, { ok: false, error: 'Mã PIN mới cần từ 4 đến 20 ký tự.' });
        return;
      }
      savePin(newPin);
      sendJson(res, 200, { ok: true, message: 'Đã cập nhật mã PIN quản trị.' });
    } catch {
      sendJson(res, 400, { ok: false, error: 'Yêu cầu không hợp lệ.' });
    }
    return;
  }

  if (pathname === '/api/reset' && req.method === 'POST') {
    if (!isAuthorized(req)) {
      sendJson(res, 401, { ok: false, error: 'Phiên quản trị chưa được xác thực bằng mã PIN.' });
      return;
    }
    try {
      const body = await readJsonBody(req);
      if (body.data && isValidEventData(body.data)) {
        const saved = writeEventData(body.data);
        sendJson(res, 200, { ok: true, data: saved });
      } else {
        if (fs.existsSync(DATA_FILE)) fs.unlinkSync(DATA_FILE);
        sendJson(res, 200, { ok: true, data: null });
      }
    } catch {
      sendJson(res, 500, { ok: false, error: 'Không thể khôi phục dữ liệu mẫu.' });
    }
    return;
  }

  sendJson(res, 404, { error: 'Không tìm thấy endpoint API.' });
}

/** Phục vụ ảnh đã upload từ data/uploads/ an toàn chống path traversal */
function serveUpload(res: ServerResponse, pathname: string): void {
  const filename = pathname.slice('/uploads/'.length);
  if (!/^hero-[a-zA-Z0-9._-]+\.(png|jpg|jpeg|webp|gif)$/i.test(filename)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Không tìm thấy ảnh.');
    return;
  }
  const resolved = path.resolve(UPLOADS_DIR, filename);
  if (!resolved.startsWith(UPLOADS_DIR + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Truy cập bị từ chối.');
    return;
  }
  fs.stat(resolved, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Không tìm thấy ảnh.');
      return;
    }
    const ext = path.extname(resolved).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff'
    });
    fs.createReadStream(resolved).pipe(res);
  });
}

/** Phục vụ file tĩnh an toàn */
function serveStatic(res: ServerResponse, pathname: string): void {
  let cleanPath = pathname === '/' ? '/index.html' : pathname;
  if (cleanPath === '/admin' || cleanPath === '/admin/') cleanPath = '/admin.html';
  if (cleanPath === '/index') cleanPath = '/index.html';

  const allowed =
    PUBLIC_ROOT_FILES.has(cleanPath) ||
    PUBLIC_PREFIXES.some((prefix) => cleanPath.startsWith(prefix));

  if (!allowed) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Không tìm thấy trang.');
    return;
  }

  const resolvedPath = path.resolve(ROOT_DIR, `.${cleanPath}`);
  if (!resolvedPath.startsWith(ROOT_DIR + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Truy cập bị từ chối.');
    return;
  }

  fs.stat(resolvedPath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Không tìm thấy tệp.');
      return;
    }
    const ext = path.extname(resolvedPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=60',
      'X-Content-Type-Options': 'nosniff'
    });
    fs.createReadStream(resolvedPath).pipe(res);
  });
}

const server = http.createServer(async (req: IncomingMessage, res: ServerResponse) => {
  try {
    const parsedUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = decodeURIComponent(parsedUrl.pathname);

    if (pathname.startsWith('/api/')) {
      await handleApi(req, res, pathname);
      return;
    }

    if (pathname.startsWith('/uploads/')) {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.writeHead(405);
        res.end();
        return;
      }
      serveUpload(res, pathname);
      return;
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Phương thức không được hỗ trợ.');
      return;
    }

    serveStatic(res, pathname);
  } catch (err) {
    console.error('Lỗi máy chủ:', err);
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Lỗi máy chủ nội bộ.');
  }
});

loadConfig();
ensureDataDirs();

server.listen(PORT, () => {
  console.log(`Chuyến tàu Tất Niên 2026 → 2027 (TypeScript) đang chạy tại: http://localhost:${PORT}`);
  console.log(`- Trang thiệp mời: http://localhost:${PORT}/`);
  console.log(`- Trang quản trị : http://localhost:${PORT}/admin.html`);
});
