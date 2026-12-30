// Bản chạy độc lập: thay phần lưu trữ bằng trình duyệt + GitHub Gist bí mật, thay phần AI bằng Gemini.
// Mã GitHub và mã Gemini do người dùng dán vào, chỉ nằm trong trình duyệt của máy đó, không nằm trong mã nguồn.
(() => {
  const DATA = 'nmc-web', TOK = 'nmc-gh', GID = 'nmc-gist', GEM = 'nmc-gemini', DIRTY = 'nmc-dirty', FILE = 'nho-mat-chu.json';
  const get = k => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
  const set = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); return true; } catch { return false; } };
  const copy = o => JSON.parse(JSON.stringify(o)), isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const deep = (a, b) => { const o = { ...a }; for (const k in b) o[k] = isObj(b[k]) ? deep(o[k] || {}, b[k]) : b[k]; return o; };
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  /* ---------- Kho: id -> {d: dữ liệu, t: lúc sửa, m: lúc sửa từng kỹ năng} hoặc {x: 1, t} khi đã xóa ---------- */
  const load = () => { try { return JSON.parse(get(DATA)) || {}; } catch { return {}; } };
  let S = load(), cb = null, status = '', timer = 0, last = 0;
  const fire = () => cb && cb({ docs: Object.entries(S).filter(([, e]) => !e.x).map(([id, e]) => ({ id, data: () => copy(e.d) })), metadata: { fromCache: false } });
  const save = () => { if (!set(DATA, JSON.stringify(S))) throw { code: 'quota_exceeded' }; };
  const stamp = id => Math.max(Date.now(), (S[id]?.t || 0) + 1);
  const wrote = () => { save(); set(DIRTY, '1'); clearTimeout(timer); timer = setTimeout(sync, 4000); };
  const doc = id => ({
    set: async d => { const t = stamp(id), m = {}; for (const k in d.s || {}) m[k] = t; S[id] = { d: copy(d), t, m }; wrote(); },
    update: async d => { const e = S[id]; if (!e || e.x) throw { code: 'invalid_argument' }; const t = stamp(id), m = { ...e.m }; for (const k in d.s || {}) m[k] = t; S[id] = { d: deep(e.d, copy(d)), t, m }; wrote(); },
    delete: async () => { S[id] = { x: 1, t: stamp(id) }; wrote(); }
  });
  // gộp hai bản của cùng một mục: bản mới hơn làm gốc, riêng lịch ôn lấy theo từng kỹ năng, nhật ký lấy số lớn hơn
  function join(id, a, b) {
    if (!a) return b; if (!b) return a;
    const [n, o] = b.t > a.t ? [b, a] : [a, b]; if (n.x || o.x) return n;
    if (id.startsWith('log_')) { const d = { ...n.d }; for (const k in o.d) d[k] = Math.max(d[k] || 0, o.d[k] || 0); return { ...n, d }; }
    if (!id.startsWith('w_')) return n;
    const d = copy(n.d), m = { ...n.m }; d.start = d.start && o.d.start ? (d.start < o.d.start ? d.start : o.d.start) : d.start || o.d.start || null;
    for (const k in o.d.s || {}) if ((o.m?.[k] || 0) > (m[k] || 0) || !d.s?.[k]) { (d.s ||= {})[k] = copy(o.d.s[k]); m[k] = o.m?.[k] || 0; }
    return { ...n, d, m };
  }
  function mergeAll(R) {
    const before = JSON.stringify(S), out = {}; for (const id of [...new Set([...Object.keys(S), ...Object.keys(R)])].sort()) out[id] = join(id, S[id], R[id]);
    // hai máy cùng thêm một từ trước khi nối với nhau: giữ bản học nhiều hơn
    const by = {}, rank = e => Object.values(e.d.s || {}).reduce((n, s) => n + (s.n || 0) + (s.l || 0), 0) + (e.d.start ? 1 : 0);
    for (const id in out) if (id.startsWith('w_') && !out[id].x) (by[out[id].d.h] ||= []).push(id);
    for (const h in by) if (by[h].length > 1) { by[h].sort((a, b) => rank(out[b]) - rank(out[a]) || (a < b ? -1 : 1)); for (const id of by[h].slice(1)) out[id] = { x: 1, t: out[id].t + 1 }; }
    S = out; const changed = JSON.stringify(sorted(S)) !== JSON.stringify(sorted(JSON.parse(before))); if (changed) { save(); fire(); } return changed;
  }
  const sorted = o => isObj(o) ? Object.fromEntries(Object.keys(o).sort().map(k => [k, sorted(o[k])])) : o;

  /* ---------- Đồng bộ qua Gist ---------- */
  const say = t => { status = t; const e = document.querySelector('#gh-st'); if (e) e.textContent = t; };
  const banner = t => { const n = document.querySelector('#note'); if (n) { n.hidden = !t; n.firstElementChild.innerHTML = t; } };
  async function gh(path, o = {}) {
    const r = await fetch('https://api.github.com' + path, { cache: 'no-store', ...o, headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + get(TOK), ...o.headers } });
    if (!r.ok) throw { http: r.status, limited: r.status === 429 || r.headers.get('x-ratelimit-remaining') === '0' }; return r.json();
  }
  const pack = () => JSON.stringify({ description: 'Tiến độ app Nhớ mặt chữ Hán', files: { [FILE]: { content: JSON.stringify(S) } } });
  async function find() {
    for (let p = 1; p < 11; p++) { const l = await gh('/gists?per_page=100&page=' + p), g = l.filter(x => x.files[FILE]).sort((a, b) => a.created_at < b.created_at ? -1 : 1)[0]; if (g) return g.id; if (l.length < 100) break; }
    return (await gh('/gists', { method: 'POST', body: JSON.stringify({ ...JSON.parse(pack()), public: false }) })).id;
  }
  async function pull(id) { const f = (await gh('/gists/' + id)).files[FILE]; if (!f) return {}; return JSON.parse(f.truncated ? await (await fetch(f.raw_url, { cache: 'no-store' })).text() : f.content || '{}'); }
  let running = null, again = false;
  function sync() { if (!get(TOK)) return Promise.resolve(); if (running) { again = true; return running; } return running = once().finally(() => { running = null; if (again) { again = false; clearTimeout(timer); timer = setTimeout(sync, 1500); } }); }
  async function once(retry) {
    say('Đang đồng bộ…');
    try {
      let id = get(GID); if (!id) { id = await find(); set(GID, id); }
      const R = await pull(id); mergeAll(R); const mine = JSON.stringify(sorted(S));
      if (mine !== JSON.stringify(sorted(R))) await gh('/gists/' + id, { method: 'PATCH', body: pack() });
      if (JSON.stringify(sorted(S)) === mine) set(DIRTY, ''); last = Date.now(); say('Đã đồng bộ lúc ' + new Date().toLocaleTimeString('vi-VN')); if (bad) { bad = false; banner(''); }
    } catch (e) {
      if (e?.http === 404 && !retry && get(GID)) { set(GID, ''); return once(true); }
      if (e?.http === 401 || e?.http === 403 && !e.limited || e?.http === 404) { bad = true; say('Mã GitHub sai, hết hạn hoặc thiếu quyền gist. Hãy tạo mã mới.'); banner('Chưa đồng bộ được: mã GitHub không dùng được nữa. Vào <a href="#cai-dat">Cài đặt</a> để dán mã mới. Tiến độ vẫn được lưu trên máy này.'); }
      else say(e?.limited ? 'GitHub báo gọi quá nhiều, app sẽ tự thử lại sau.' : navigator.onLine ? 'Chưa đồng bộ được, app sẽ tự thử lại.' : 'Đang mất mạng. Tiến độ lưu trên máy, có mạng app sẽ tự đồng bộ.');
    }
  }
  let bad = false;
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (get(DIRTY)) sync(); } else if (Date.now() - last > 15000) sync(); });
  addEventListener('online', () => sync()); setInterval(() => { if (!document.hidden && navigator.onLine) sync(); }, 90000);
  addEventListener('storage', e => { if (e.key === DATA) { S = load(); fire(); } });

  /* ---------- Gemini ---------- */
  const MODELS = ['gemini-flash-latest', 'gemini-3.8-flash', 'gemini-3.5-flash-lite'];
  const b64 = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(b); });
  const GAPI = 'https://generativelanguage.googleapis.com/v1beta/models';
  // gọi có giới hạn thời gian, tính cả lúc đọc nội dung trả về
  async function call(url, o, ms) { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); try { const r = await fetch(url, { ...o, signal: c.signal }); return { status: r.status, ok: r.ok, body: await r.json().catch(e => { if (c.signal.aborted) throw e; return {}; }) }; } catch { throw { code: c.signal.aborted ? 'timeout' : 'unavailable' }; } finally { clearTimeout(t); } }
  // thử mã bằng cách xin danh sách mô hình: nhanh, không tốn lượt
  async function tryKey(key) { const r = await call(GAPI + '?pageSize=1', { headers: { 'x-goog-api-key': key } }, 15000); if (!r.ok) throw { code: r.status === 429 ? 'rate_limited' : [400, 401, 403].includes(r.status) ? 'not_granted' : 'unavailable', http: r.status, msg: r.body.error?.message }; }
  async function gemini(prompt, { images = [], json, key = get(GEM) } = {}) {
    const parts = [{ text: prompt }]; for (const i of images) parts.push({ inline_data: { mime_type: i.type || 'image/jpeg', data: await b64(i) } });
    let err = { code: 'unavailable' };
    for (const m of MODELS) {
      let r; try { r = await call(`${GAPI}/${m}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify({ contents: [{ role: 'user', parts }], ...(json && { generationConfig: { responseMimeType: 'application/json' } }) }) }, 60000); } catch (e) { if (e.code !== 'timeout') throw e; err = e; continue; }
      const o = r.body;
      if (r.ok) { const t = (o.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join(''); if (t) return t; err = { code: 'empty' }; continue; }
      if (r.status === 401 || r.status === 403 || /API.key/i.test(o.error?.message || '')) throw { code: 'not_granted' };
      err = { code: r.status === 429 ? 'rate_limited' : 'unavailable' };
    }
    throw err;
  }
  const sample = async (p, o) => ({ text: await gemini(p, o) }); sample.limits = async () => ({ images: true });
  sample.json = async (p, o) => { const t = await gemini(p, { ...o, json: true }); try { return JSON.parse(t.replace(/^\s*```(?:json)?|```\s*$/g, '')); } catch { throw { code: 'bad_json' }; } };

  window.claude = { use: async n => n === 'db' ? { collection: () => ({ doc, onSnapshot: f => { cb = f; setTimeout(() => { fire(); sync(); }, 0); } }) } : n === 'user' ? { id: async () => 'toi' } : n === 'sample' && get(GEM) ? sample : null };

  /* ---------- Trang Cài đặt ---------- */
  const NEWTOK = 'https://github.com/settings/tokens/new?scopes=gist&description=' + encodeURIComponent('Nhớ mặt chữ Hán');
  const field = (id, ph) => `<input id="${id}" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${ph}">`;
  const views = {
    'cai-dat': () => `<section class="w stk"><h1>Cài đặt</h1>
    <div class="panel stk"><h2>Dùng chung tiến độ laptop và tablet</h2>${get(TOK) ? `<p id="gh-st" role="status">${esc(status || 'Đã nối với GitHub.')}</p><div class="row"><button class="pri" data-web="sync">Đồng bộ ngay</button><button data-web="ghoff">Bỏ mã trên máy này</button></div><p class="mut">App tự đồng bộ khi mở, vài giây sau khi bạn trả lời và khi bạn chuyển máy. Máy kia làm lại bước này với cùng tài khoản GitHub.</p>`
      : `<ol class="stp"><li><a href="${NEWTOK}" target="_blank" rel="noopener">Mở trang tạo mã của GitHub</a>, đăng nhập đúng tài khoản dùng cho app.</li><li>Ở ô Expiration chọn No expiration. Chỉ để tick ô gist.</li><li>Kéo xuống cuối, bấm Generate token, chép mã bắt đầu bằng ghp_.</li><li>Dán vào đây. Trên máy kia làm lại y như vậy.</li></ol><label>Mã GitHub${field('gh-k', 'ghp_…')}</label><div><button class="pri" data-web="gh">Nối đồng bộ</button></div><p id="gh-st" role="status"></p>`}<p class="mut">Tiến độ nằm trong một Gist bí mật của bạn: không hiện công khai, nhưng ai có đúng đường link của Gist đó thì xem được. Mã chỉ lưu trên máy này, đừng gửi cho ai.</p></div>
    <div class="panel stk"><h2>Gemini đọc ảnh, soạn cách dùng, kể mẹo nhớ</h2>${get(GEM) ? '<p id="gm-st" role="status">Gemini đã bật trên máy này.</p><div><button data-web="gmoff">Tắt Gemini trên máy này</button></div>'
      : `<ol class="stp"><li><a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Mở trang mã của Google AI Studio</a>, đăng nhập tài khoản Google.</li><li>Bấm Create API key rồi chép mã. Máy thứ hai chép lại mã cũ ở cùng trang đó.</li><li>Dán vào đây.</li></ol><label>Mã Gemini${field('gm-k', 'Mã vừa chép')}</label><div><button class="pri" data-web="gm">Bật Gemini</button></div><p id="gm-st" role="status"></p>`}<p class="mut">Gói miễn phí có giới hạn số lượt mỗi ngày và Google được dùng nội dung bạn gửi để cải thiện sản phẩm, nên chỉ chụp trang sách. Google yêu cầu từ 18 tuổi. Đừng bật thanh toán nếu bạn muốn chắc chắn không mất tiền.</p></div>
    <div class="panel stk"><h2>Cài như app, học khi mất mạng</h2><p>Android: menu ⋮ của Chrome, chọn Thêm vào màn hình chính. iPad: mở bằng Safari, bấm Chia sẻ, chọn Thêm vào MH chính. Laptop: bấm biểu tượng cài đặt ở cuối thanh địa chỉ của Chrome hoặc Edge.</p><p id="off-st" role="status" class="mut">${esc(off)}</p></div></section>`
  };
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-web]'); if (!b) return; const a = b.dataset.web, v = id => document.querySelector(id).value.trim();
    if (a === 'sync') return sync();
    if (a === 'ghoff') { set(TOK, ''); set(GID, ''); return location.reload(); } if (a === 'gmoff') { set(GEM, ''); return location.reload(); }
    if (a === 'gh') { const k = v('#gh-k'); if (!k) return say('Hãy dán mã trước.'); b.disabled = true; set(TOK, k); set(GID, ''); await sync(); if (last && !bad && /^Đã/.test(status)) location.reload(); else { set(TOK, ''); b.disabled = false; } }
    if (a === 'gm') { const st = document.querySelector('#gm-st'), k = v('#gm-k'); if (!k) return st.textContent = 'Hãy dán mã trước.'; b.disabled = true; st.textContent = 'Đang thử mã…';
      try { await tryKey(k); set(GEM, k); location.reload(); } catch (x) { if (x.code === 'rate_limited') { set(GEM, k); return location.reload(); } b.disabled = false; st.textContent = x.code === 'not_granted' ? `Google chưa nhận mã này. Mã mới tạo có thể cần chờ một phút, hãy thử lại. (Lỗi ${x.http}: ${x.msg || 'không rõ'})` : x.code === 'timeout' ? 'Google không trả lời sau 15 giây. Hãy bấm thử lại, hoặc tắt VPN và tiện ích chặn quảng cáo rồi thử.' : x.http ? `Google đang trục trặc (lỗi ${x.http}), hãy thử lại sau.` : 'Không kết nối được tới Google. Hãy kiểm tra mạng, VPN hoặc tiện ích chặn quảng cáo.'; } }
  });
  window.WEB = { views, after(t) { if (!bad && !get(TOK)) banner(t === 'cai-dat' ? '' : 'Tiến độ đang chỉ lưu trên máy này. Vào <a href="#cai-dat">Cài đặt</a> để dùng chung laptop và tablet.'); } };

  /* ---------- Dùng khi mất mạng ---------- */
  let off = 'Chưa tải dữ liệu nét chữ về máy.';
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').then(async () => {
    await navigator.serviceWorker.ready; if (navigator.connection?.saveData) return; await new Promise(r => setTimeout(r, 8000));
    const l = ['core', 'parts', ...Array.from({ length: 48 }, (_, i) => 's' + i)]; let n = 0;
    for (const f of l) { try { const u = 'net/' + f + '.json'; if (!await caches.match(u)) { const r = await fetch(u); if (r.ok) { const c = await caches.open('nmc-net-1'); if (!await c.match(u)) await c.put(u, r); } } n++; } catch { } off = n === l.length ? 'Đã tải đủ dữ liệu nét chữ, học được khi mất mạng.' : `Đang tải dữ liệu nét chữ: ${n} trên ${l.length}.`; const e = document.querySelector('#off-st'); if (e) e.textContent = off; }
  }).catch(() => { });
})();
