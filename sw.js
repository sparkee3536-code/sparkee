// Sparkee service worker: the app shell and the 3D pet files are cached so the app opens fast and works with a weak signal.
// 2026-10-11: big files (3D models, textures, face-detector files, three.js from the CDN) are cache-first with NO
// background re-download — before, every visit to the pet page re-downloaded the models in the background.
// When a model file changes, bump CACHE so everyone fetches the new one once.
const CACHE = 'sparkee-v59';   // 2026-12-10：審核者可以提早定案遊具照片（v58：2026-12-06：公園尋寶每座公園每天一輪、補領 3 小時內（v57：2026-12-05：明信片直拍用直式、照片不再切掉（v56：2026-12-05：公園頁開拓者卡、開拓者名字跟著玩家名稱（v55：2026-12-05：開拓者獎勵加大（審核 +150、第一次開拓禮物、分紅、地圖小旗子）（v54：2026-12-05：拼好的字放進框裡（原本被切掉一半）、關掉下拉重新整理（v53：2026-11-29：咻咻相關徽章 3 枚（公園升級推手、地圖完成者、探路飛鼠 咻咻）、尋寶當天回到公園可以補領（v52：2026-11-29：番外篇「開拓者」探路飛鼠 咻咻（故事頁、領蛋與孵化、寵物頁 glider.html、商店、拼圖、說明）（v51：2026-11-27：公園資訊 10 格、小調查進度與改答、說明文字精簡、玩法說明、新手教學 8 步（v50：2026-11-20：審核網站「最近按了已修好」可以改回（v49：2026-11-20：停車場改讀政府資料快照（全台）、按鈕確認框、碎片頁手機版不被壓扁、審核網站新增公園（v48：2026-11-19：自選拼圖片、片拿齊就開下一層、節日拼圖跳過拿齊的、尋寶拼圖片新圖示、「我的」頁換小夥伴、停車場只列有名字（v47：2026-11-18：打卡頁改版、章節提醒、公園範圍（v46：2026-11-17：節日活動（每年自動開關）、節日拼圖、紀念徽章、常客、每月公園小任務、企鵝冬天路線（v45：2026-11-17：孵化頁看得到 3D 小白兔（共用 usePetReady）（v44：2026-11-17：複製網址保留 ?src=、隱私權頁補 Gmail 寄信（v43：2026-11-16：記錄玩家從哪個連結來（v42：2026-11-15：商店拿掉擺設退款提示（v41：2026-11-15：太快按 START 先等資料、地圖從上次位置打開、對話框等資料到齊（v40：2026-11-14：拼圖提醒改成新片看過就消失、拿齊了才強提醒（v39：2026-11-14：長大通知、成年提醒、寵物頁載入、商店買完下一步（v38：2026-11-14：換片翻牌後可以繼續換（v37：2026-11-14：公園尋寶時間不暫停（v36：2026-11-14：回報問題／給建議（回饋）（v35：2026-11-13：Google 登入（登入頁 Google 為主、Email 驗證碼備用；App 內建瀏覽器先提醒改用 Safari／Chrome）（v34：2026-11-13：地圖小卡封面改用大家選的封面（和公園頁同一個 pickCover）（v33：2026-11-13 第 5d 批：說明文字對照規則更正、價格從常數拿、消息保留 7 天（v32：2026-11-12 第 5c 批：明信片自己按快門、睡覺不變暗、成年明信片換樣子、成長階段卡精簡（v31：2026-11-12 第 5b 批：新手教學改版（13 步＋舊玩家新玩法導覽 4 步）（v30：2026-11-12 第 5a 批：模擬兩年參數定案（拼圖取得、成年 1,200、遇見條件、商店降價）（v29：2026-11-12 模擬兩年修正：拼圖板不再撐寬頁面、積分紀錄只讀新的、雷克斯說明（v28：2026-11-11 第 4c-2 批：讀繪本進故事書的繪本分頁（v27：2026-11-11 第 4c-1 批：尋寶格子顯示找到誰（v26：2026-11-11 第 4c 批：番外篇拼圖 14 位×8 張＋全家福 3 張、公園尋寶、碎片與卡包（v25：2026-11-10 第 4b 批：遊具照片一輪 7 天、3 張候選、大家投票選一張（v24：2026-11-10 第 4a 批：每隻小夥伴自己長大、徽章送拼圖碎片與卡包（v23：2026-11-10 第 3m 批：明信片截圖不再卡住、提示不擋右上角積分、雷克斯蛋說明（v22：2026-11-07 第 3l 批：明信片只拍待機＋轉角度同步、小夥伴對話框不再跑出螢幕、新徽章排最前面（v21：2026-11-07 第 3k 批：雷克斯少年、成年換新造型（新模型 rexteen2_、rexadult2_）（v20：2026-11-06 第 3j 批：小夥伴看真正的打卡紀錄（打卡過會說幾點後可以再打卡）、「我的」照片收合、明信片橫向滑動（v19：第 3i 批：擺設取消（退積分）、明信片版型＋貼紙、拍照只留寵物＋影子、設施狀況回報改版（v18：實機試玩修正：停留細條、啟動畫面黑底、設施確認進度＋落地頁、隱私權頁（v17：第 3g 批照片縮圖、新徽章圖案（v16：第 3f-3 批：在線回報、審核網站統計（v15：第 3f-2 批審核網站 admin.html、清理照片（v14：第 3f-1 批手機審核頁改版、照片 1024（v13：第 3e 批徽章 62 枚、只計 C 級以上（v12：傳說少年成年、寶寶 2048 貼圖、合併 parkscenes、背景音樂（theme.js 等小檔照舊：先用快取、背景更新））））））））））））））））））））））））））））））））））））））））
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const BIG = /(_model\.json|\/food\/[a-z_]+\.json|\.jpe?g|\.png|\.webp|\.wasm|\.onnx|\.mjs)$/i;   // 食物模型也是大檔；4c 拼圖插畫 .webp
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const sameOrigin = u.origin === location.origin;
  const cdn = /cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.host);
  if (!sameOrigin && !cdn) return;                       // Supabase, map tiles: always network
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request);
    if (hit && (cdn || BIG.test(u.pathname) || u.pathname.includes('/assets/'))) return hit;   // never changes under the same name: no re-download
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit && !u.pathname.endsWith('/') && !u.pathname.endsWith('.html') ? hit : net;   // pages: network first; small scripts: cached copy now, refreshed in the background
  }));
});
