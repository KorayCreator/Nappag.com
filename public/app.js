<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>NAPPAG</title>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover">
<meta name="theme-color" content="#B91C1C">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="NAPPAG">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link id="appleIconLink" rel="apple-touch-icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect x='8' y='8' width='48' height='48' rx='7' fill='%23B91C1C'/%3E%3Ccircle cx='24' cy='27' r='4.5' fill='%23ffffff'/%3E%3Ccircle cx='40' cy='27' r='4.5' fill='%23ffffff'/%3E%3Cline x1='22' y1='42' x2='42' y2='42' stroke='%23ffffff' stroke-width='4.5' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect x='8' y='8' width='48' height='48' rx='7' fill='%23B91C1C'/%3E%3Ccircle cx='24' cy='27' r='4.5' fill='%23ffffff'/%3E%3Ccircle cx='40' cy='27' r='4.5' fill='%23ffffff'/%3E%3Cline x1='22' y1='42' x2='42' y2='42' stroke='%23ffffff' stroke-width='4.5' stroke-linecap='round'/%3E%3C/svg%3E">
<style>
:root{
  --bg:#F7F5F0;
  --box:#FFFFFF;
  --ink:#161618;
  --line:#DEDAD0;
  --head:#B91C1C;
  --on:#FFFFFF;
  --link:#1D4ED8;
  --name:#0F6E43;
  --sub:#161618;
  --quote:#3F6212;
  --mute:#5C5C63;
  --soft:#EFECE4;
  color-scheme:light
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    --bg:#121316;
    --box:#191B1F;
    --ink:#E6E4DD;
    --line:#2B2E36;
    --head:#DC4C4C;
    --on:#121316;
    --link:#7AA2F7;
    --name:#4ADE80;
    --sub:#E6E4DD;
    --quote:#A3E635;
    --mute:#989AA3;
    --soft:#202329;
    color-scheme:dark
  }
}
:root[data-theme="dark"]{
  --bg:#121316;
  --box:#191B1F;
  --ink:#E6E4DD;
  --line:#2B2E36;
  --head:#DC4C4C;
  --on:#121316;
  --link:#7AA2F7;
  --name:#4ADE80;
  --sub:#E6E4DD;
  --quote:#A3E635;
  --mute:#989AA3;
  --soft:#202329;
  color-scheme:dark
}
*{box-sizing:border-box}
html,body{
  margin:0;
  background:var(--bg);
  color:var(--ink);
  font:15px/1.6 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
  min-height:100vh;
  overflow-x:clip;
  -webkit-text-size-adjust:100%
}
a,.lk{
  color:var(--link);
  cursor:pointer;
  background:none;
  border:0;
  font:inherit;
  padding:0;
  text-decoration:none;
  touch-action:manipulation
}
a:hover,.lk:hover{color:var(--head);text-decoration:underline}
button,input,textarea,select{font:inherit;touch-action:manipulation}
button:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible,a:focus-visible{
  outline:2px solid var(--head);
  outline-offset:2px
}
.top{
  display:flex;
  flex-wrap:wrap;
  gap:8px 16px;
  align-items:center;
  padding:calc(11px + env(safe-area-inset-top)) 16px 11px;
  background:var(--box);
  border-bottom:1px solid var(--line);
  font-size:14px
}
.top .sp{flex:1}
.top a.on{
  font-weight:700;
  color:var(--head);
  border-bottom:2px solid var(--head);
  padding-bottom:2px
}
.wrap{max-width:880px;margin:0 auto;padding:0 14px calc(76px + env(safe-area-inset-bottom))}
.logo{text-align:center;margin:24px 0 16px}
.logo-row{display:inline-flex;align-items:center;justify-content:center;gap:12px}
.logo-mark{width:42px;height:42px;flex:0 0 auto;display:block}
.logo h1{
  margin:0;
  font:800 40px/1 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;
  color:var(--head);
  letter-spacing:-1.2px
}
.card{
  background:var(--box);
  border:1px solid var(--line);
  border-radius:6px;
  padding:15px 18px 18px;
  max-width:460px;
  margin:14px auto
}
.card.w{max-width:none;margin:14px 0}
.card h2{
  margin:-15px -18px 14px;
  background:var(--soft);
  color:var(--ink);
  border-bottom:1px solid var(--line);
  border-radius:6px 6px 0 0;
  font-size:14px;
  font-weight:700;
  letter-spacing:.02em;
  padding:10px 16px
}
label{display:block;margin:11px 0 5px;font-weight:600;font-size:14px}
input[type=text],input[type=email],input[type=password],input[type=url],input[type=number],textarea,select{
  width:100%;
  padding:9px 11px;
  border:1px solid var(--line);
  background:var(--bg);
  color:var(--ink);
  font-size:15px;
  border-radius:4px
}
textarea{min-height:92px;resize:vertical}
.btn{
  background:var(--soft);
  color:var(--ink);
  border:1px solid var(--line);
  padding:8px 15px;
  min-height:38px;
  cursor:pointer;
  margin:8px 6px 0 0;
  border-radius:4px;
  font-weight:500;
  font-size:14px
}
.btn:hover:not(:disabled){border-color:var(--ink)}
.btn:disabled{opacity:.55;cursor:wait}
.pri{
  background:var(--head);
  color:var(--on);
  border-color:var(--head);
  font-weight:600
}
.pri:hover:not(:disabled){opacity:.92;border-color:var(--head)}
.msg{min-height:1.4em;margin-top:9px;font-weight:600;color:var(--head);font-size:14px}
.msg.ok{color:var(--name)}
.pw{position:relative}.pw .lk{position:absolute;right:10px;top:10px;font-size:13px}
.tabs{display:flex;gap:18px;margin-bottom:12px;border-bottom:1px solid var(--line);padding-bottom:6px}
.tabs .lk{font-weight:600;padding:4px 0;font-size:14px}
.tabs .on{color:var(--head);border-bottom:2px solid var(--head);margin-bottom:-7px}
.or{text-align:center;color:var(--mute);margin:10px 0;font-size:13px}
.banner{background:var(--soft);border-bottom:1px solid var(--line);padding:9px 14px;text-align:center;font-size:14px}
.ios-tip{
  background:var(--soft);
  border-bottom:1px solid var(--line);
  padding:9px 14px;
  font-size:13px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:10px;
  flex-wrap:wrap
}
.av{border:1px solid var(--line);border-radius:4px;vertical-align:middle;object-fit:cover;flex:0 0 auto}
.post{
  background:var(--box);
  border:1px solid var(--line);
  border-radius:6px;
  padding:14px 16px;
  margin:14px 0
}
.post.r{
  margin-left:22px;
  padding:11px 14px;
  background:var(--soft)
}
.post.hi{border-color:var(--head)}
.meta{font-size:13px;color:var(--mute);display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.meta .n{color:var(--name);font-weight:700;font-size:14px}
.meta .s{color:var(--sub);font-weight:700;font-size:14px}
.meta .no{color:var(--mute);cursor:pointer;padding:2px 6px;border-radius:3px;background:var(--soft);font-size:12px}
.meta .no:hover{color:var(--ink)}
.body{white-space:pre-wrap;overflow-wrap:anywhere;margin:9px 0 5px;font-size:15px}
.q{color:var(--quote)}
.ref{color:var(--head);cursor:pointer;font-weight:600}
.ref:hover{text-decoration:underline}
.pimg{max-width:100%;width:auto;max-height:320px;display:block;border:1px solid var(--line);border-radius:4px;margin:9px 0}
.vidwrap{margin:9px 0;max-width:480px;width:100%}
.vidbar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:12px;color:var(--mute);margin-bottom:4px}
.pvid{max-width:480px;width:100%;max-height:340px;display:block;border:1px solid var(--line);border-radius:4px;background:#000}
.pembed{max-width:480px;width:100%;aspect-ratio:16/9;display:block;border:1px solid var(--line);border-radius:4px;background:#000}
.acts{
  font-size:13px;
  color:var(--mute);
  display:flex;
  flex-wrap:wrap;
  gap:14px;
  align-items:center;
  margin-top:9px;
  padding-top:7px;
  border-top:1px solid var(--line)
}
.form{
  display:grid;
  grid-template-columns:88px 1fr;
  gap:8px 10px;
  margin:14px 0;
  background:var(--box);
  border:1px solid var(--line);
  border-radius:6px;
  padding:14px
}
.form b{
  color:var(--mute);
  font-size:13px;
  font-weight:600;
  padding:6px 4px;
  display:flex;
  align-items:flex-start
}
.form .full{grid-column:2}
.row{display:flex;gap:16px;align-items:center;flex-wrap:wrap}
.dm{display:grid;grid-template-columns:240px 1fr;gap:14px}
.chat{
  border:1px solid var(--line);
  border-radius:6px;
  background:var(--box);
  height:48vh;
  min-height:230px;
  overflow-y:auto;
  padding:12px;
  font-size:14px;
  -webkit-overflow-scrolling:touch
}
.chat div{margin:6px 0;overflow-wrap:anywhere}
.note{color:var(--mute);font-size:13px}
.bar{display:flex;gap:8px;align-items:center;margin:12px 0;flex-wrap:wrap}
.bar input{max-width:300px;flex:1 1 190px}
.badge{
  display:inline-block;
  font-size:12px;
  padding:1px 8px;
  border-radius:3px;
  border:1px solid var(--line);
  background:var(--soft);
  color:var(--mute);
  font-weight:600;
  margin-left:4px
}
.badge.adm{color:var(--head);border-color:var(--head);background:transparent}
.badge.ntk{color:#854D0E;border-color:#EAB308;background:#FEFCE8}
:root[data-theme="dark"] .badge.ntk{color:#FDE047;border-color:#A16207;background:#27200A}
.cbox{
  border:1px solid var(--line);
  border-radius:5px;
  background:var(--bg);
  padding:11px 14px;
  margin:9px 0;
  font-size:14px
}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:10px 0}
.stat{
  border:1px solid var(--line);
  border-radius:5px;
  background:var(--bg);
  padding:11px 14px
}
.stat b{display:block;font-size:20px;color:var(--head)}
.natoken-side{
  position:fixed;
  right:14px;
  top:62px;
  width:206px;
  background:var(--box);
  border:1px solid var(--line);
  border-radius:6px;
  padding:12px 14px;
  font-size:13px;
  z-index:50
}
.natoken-amt{font-size:20px;font-weight:700;color:var(--head);margin:4px 0}
.shop-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:10px 0}
.shop-item{
  border:1px solid var(--line);
  border-radius:5px;
  background:var(--bg);
  padding:11px 14px;
  display:flex;
  flex-direction:column;
  justify-content:space-between;
  gap:8px;
  font-size:14px
}
.shop-item.active-item{border-color:var(--head)}
.shop-preview-post{
  border:1px solid var(--line);
  border-radius:5px;
  background:var(--bg);
  padding:12px 14px;
  margin:10px 0
}
.shop-chips{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}

/* 30 Tema-Uyumlu Özel İsim Fontu */
.fnt-01{font-family:Georgia,"Times New Roman",serif;font-weight:700;letter-spacing:.2px}
.fnt-02{font-family:Palatino,"Palatino Linotype",Georgia,serif;font-weight:700;letter-spacing:.3px}
.fnt-03{font-family:"Book Antiqua",Palatino,Georgia,serif;font-weight:700;letter-spacing:.4px}
.fnt-04{font-family:Cambria,Georgia,serif;font-weight:700;letter-spacing:.2px}
.fnt-05{font-family:Garamond,Georgia,serif;font-weight:700;letter-spacing:.5px}
.fnt-06{font-family:Georgia,"Times New Roman",serif;font-style:italic;font-weight:700}
.fnt-07{font-family:Palatino,Georgia,serif;font-style:italic;font-weight:700}
.fnt-08{font-family:"Times New Roman",Times,serif;font-weight:700;letter-spacing:.6px}
.fnt-09{font-family:"Courier New",Courier,monospace;font-weight:700;letter-spacing:.2px}
.fnt-10{font-family:Consolas,"Courier New",monospace;font-weight:700;letter-spacing:.3px}
.fnt-11{font-family:Monaco,"Courier New",monospace;font-weight:700;letter-spacing:.2px}
.fnt-12{font-family:"Lucida Console",Monaco,monospace;font-weight:700;letter-spacing:.4px}
.fnt-13{font-family:"Courier New",Courier,monospace;font-style:italic;font-weight:700}
.fnt-14{font-family:Consolas,"Courier New",monospace;letter-spacing:1.2px;font-weight:700}
.fnt-15{font-family:Inter,Arial,sans-serif;letter-spacing:1.6px;font-weight:700}
.fnt-16{font-family:Tahoma,Geneva,sans-serif;letter-spacing:1.3px;font-weight:700}
.fnt-17{font-family:"Trebuchet MS",Helvetica,sans-serif;letter-spacing:1.1px;font-weight:700}
.fnt-18{font-family:Verdana,Geneva,sans-serif;letter-spacing:1.2px;font-weight:700}
.fnt-19{font-family:Arial,Helvetica,sans-serif;letter-spacing:-.5px;font-weight:800}
.fnt-20{font-family:Inter,-apple-system,sans-serif;letter-spacing:-.6px;font-weight:800}
.fnt-21{font-family:Helvetica,Arial,sans-serif;font-style:italic;font-weight:700}
.fnt-22{font-family:Verdana,Geneva,sans-serif;font-style:italic;font-weight:700}
.fnt-23{font-family:"Trebuchet MS",Helvetica,sans-serif;font-style:italic;font-weight:700}
.fnt-24{font-family:"Franklin Gothic Medium","Arial Narrow",Arial,sans-serif;font-weight:700;letter-spacing:.4px}
.fnt-25{font-family:Impact,"Arial Black",sans-serif;font-weight:800;letter-spacing:.5px}
.fnt-26{font-family:"Arial Black",Gadget,sans-serif;font-weight:800;letter-spacing:.2px}
.fnt-27{font-family:"Segoe UI",Roboto,Helvetica,sans-serif;font-weight:700;letter-spacing:.8px}
.fnt-28{font-family:Candara,Calibri,Segoe,sans-serif;font-weight:700;letter-spacing:.5px}
.fnt-29{font-family:Optima,Segoe,"Segoe UI",sans-serif;font-weight:700;letter-spacing:.7px}
.fnt-30{font-family:Didot,"Bodoni MT",Georgia,serif;font-weight:700;letter-spacing:.6px}

.tcol-gold{color:#B45309}
.tcol-cyan{color:#0E7490}
.tcol-coral{color:#BE123C}
.tcol-emerald{color:#15803D}
:root[data-theme="dark"] .tcol-gold{color:#FBBF24}
:root[data-theme="dark"] .tcol-cyan{color:#38BDF8}
:root[data-theme="dark"] .tcol-coral{color:#FB7185}
:root[data-theme="dark"] .tcol-emerald{color:#4ADE80}
.shorts-overlay{
  position:fixed;
  inset:0;
  background:rgba(12,13,16,.97);
  color:#fff;
  z-index:999;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:space-between;
  padding:calc(12px + env(safe-area-inset-top)) env(safe-area-inset-right) calc(12px + env(safe-area-inset-bottom)) env(safe-area-inset-left);
  touch-action:none
}
.shorts-top{width:100%;max-width:520px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px}
.shorts-stage{flex:1;width:100%;max-width:440px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;overflow:hidden;padding:6px 0}
.shorts-card{width:100%;max-height:100%;background:#181a1f;border:1px solid #383c45;border-radius:6px;padding:12px;display:flex;flex-direction:column;gap:6px;overflow-y:auto}
.shorts-vid{width:100%;max-height:60vh;aspect-ratio:9/16;object-fit:contain;background:#000;border:1px solid #2e323b;border-radius:4px}
.shorts-emb{width:100%;aspect-ratio:9/16;max-height:60vh;border:1px solid #2e323b;border-radius:4px;background:#000}
.shorts-nav{width:100%;max-width:520px;display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap}

/* Mesaj bildirimi (toast) ve avatar kataloğu */
.toast{position:fixed;left:50%;transform:translateX(-50%);top:calc(14px + env(safe-area-inset-top));z-index:1000;background:var(--head);color:var(--on);padding:10px 16px;border-radius:6px;font-size:14px;font-weight:600;max-width:90vw;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}
.avgrid{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin:8px 0}
.avgrid button{padding:0;border:2px solid var(--line);border-radius:6px;background:none;cursor:pointer;line-height:0;overflow:hidden}
.avgrid button.sel{border-color:var(--head)}
.avgrid img{width:100%;height:auto;display:block}

@media (max-width:1220px){
  .natoken-side{
    position:static;
    width:auto;
    max-width:880px;
    margin:10px 14px 0;
    display:flex;
    flex-wrap:wrap;
    align-items:center;
    justify-content:space-between;
    gap:10px
  }
  .natoken-side .natoken-amt{margin:0}
}

@media (max-width:768px){
  .top{gap:6px 12px;padding:calc(9px + env(safe-area-inset-top)) 12px 9px;font-size:13px}
  .top a,.top button.lk{padding:4px 2px;min-height:32px;display:inline-flex;align-items:center}
  .logo{margin:16px 0 10px}
  .logo h1{font-size:34px}
  .logo-mark{width:35px;height:35px}
  .post.r{margin-left:10px}
}

@media (max-width:640px){
  .dm{grid-template-columns:1fr}
  .form{grid-template-columns:1fr}
  .form b{padding:4px 0 0}
  .form .full{grid-column:1}
  .stats,.shop-grid{grid-template-columns:1fr}
  .btn{padding:8px 13px;min-height:38px}
  .bar input{max-width:none;width:100%}
  .avgrid{grid-template-columns:repeat(4,1fr)}
}
</style>
</head>
<body>
<div id="app"><p class="note" style="text-align:center;margin-top:80px">Yükleniyor…</p></div>
<script>
(function(){
  function show(t){
    var a=document.getElementById("app");
    if(a && /Yükleniyor/.test(a.textContent||"")){
      a.innerHTML='<div style="max-width:460px;margin:60px auto;padding:0 16px;text-align:center;font:15px/1.6 sans-serif"><p><b>Site yüklenemedi.</b> (sürüm 5)</p><p>'+t+'</p><p><a href="javascript:location.reload()">Yeniden dene</a></p></div>';
    }
  }
  window.addEventListener("error",function(e){ show("Hata: "+(e&&e.message?e.message:"bilinmiyor")); });
  window.addEventListener("unhandledrejection",function(e){ show("Hata: "+((e.reason&&(e.reason.code||e.reason.message))||"bilinmiyor")); });
  setTimeout(function(){ var n=window.__nap||{}; show("Firebase dosyaları yüklenemedi veya veritabanına ulaşılamıyor. Aşama: "+(n.imp?"dosyalar yüklendi":"dosyalar yüklenemedi")+", "+(n.auth?"oturum kontrol edildi":"oturum kontrol edilemedi")+"."+(n.err?" Hata: "+n.err:"")); },20000);
})();
</script>
<script>
(async function () {
window.__nap = window.__nap || {};
const FB_V = "10.12.2";
const FB_SOURCES = [
  ["https://www.gstatic.com/firebasejs/" + FB_V + "/firebase-app.js", "https://www.gstatic.com/firebasejs/" + FB_V + "/firebase-auth.js", "https://www.gstatic.com/firebasejs/" + FB_V + "/firebase-firestore.js"],
  ["https://esm.sh/firebase@" + FB_V + "/app", "https://esm.sh/firebase@" + FB_V + "/auth", "https://esm.sh/firebase@" + FB_V + "/firestore"],
  ["https://cdn.jsdelivr.net/npm/firebase@" + FB_V + "/app/+esm", "https://cdn.jsdelivr.net/npm/firebase@" + FB_V + "/auth/+esm", "https://cdn.jsdelivr.net/npm/firebase@" + FB_V + "/firestore/+esm"]
];
let FBM = null;
for (const src of FB_SOURCES) {
  try {
    FBM = await Promise.all(src.map(u => import(u)));
    break;
  } catch (e) {
    window.__nap.err = String((e && e.message) || e);
  }
}
if (!FBM) throw new Error("Firebase yüklenemedi: " + (window.__nap.err || ""));
const { initializeApp } = FBM[0];
const { getAuth, initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, browserSessionPersistence, inMemoryPersistence, browserPopupRedirectResolver, onAuthStateChanged, signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, updatePassword, sendPasswordResetEmail, sendEmailVerification, reauthenticateWithCredential, EmailAuthProvider } = FBM[1];
const { initializeFirestore, doc, getDoc, setDoc, updateDoc, deleteDoc, writeBatch, collection, query, where, orderBy, limit, onSnapshot, addDoc, arrayUnion, arrayRemove, increment } = FBM[2];

const firebaseConfig = {
  apiKey: "AIzaSyCDY2vSq6EwDMfTjS7n8GkIqRubSXrfYwg",
  authDomain: "nappag-4c9c8.firebaseapp.com",
  projectId: "nappag-4c9c8",
  storageBucket: "nappag-4c9c8.firebasestorage.app",
  messagingSenderId: "355388347642",
  appId: "1:355388347642:web:4012e3546c33c2b469e543"
};

const fb = initializeApp(firebaseConfig);
window.__nap = window.__nap || {};
window.__nap.imp = 1;
let auth;
try {
  auth = initializeAuth(fb, {
    persistence: [indexedDBLocalPersistence, browserLocalPersistence, browserSessionPersistence, inMemoryPersistence],
    popupRedirectResolver: browserPopupRedirectResolver
  });
} catch (e) {
  auth = getAuth(fb);
}
const db = initializeFirestore(fb, { experimentalAutoDetectLongPolling: true });
const app = document.getElementById("app");

const S = { u: null, view: "feed", arg: null, subArg: null, board: "n", subs: [], busy: false, peer: null, q: "" };
let U = {}, F = {}, C = {}, gsubs = [], vidObserver = null, shortsPlaylist = [], shortsCleanup = null;
let deferredInstallPrompt = null, canInstallPwa = false, iosBannerDismissed = false;
let shopCat = "all", shopSearch = "", shopPreviewItem = null;
const BOARDS = [["n", "Genel"], ["g", "Görsel"], ["m", "Müzik"], ["o", "Oyun"]];
const MAX_INLINE_VIDEO_CHARS = 3200000;
const MESSAGE_TOKEN_REWARD = 10;

// ---------- iOS & PWA kurulumu (manifest + service worker)
function isIosBrowser() {
  const ua = navigator.userAgent || "";
  const isAppleDevice = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isStandalone = window.navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
  return isAppleDevice && !isStandalone && !iosBannerDismissed;
}

function createAppIconDataUrl(size = 192) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return "";
  const pad = Math.round(size * 0.12);
  const box = size - pad * 2;
  const rad = Math.round(size * 0.11);

  ctx.fillStyle = "#B91C1C";
  ctx.beginPath();
  ctx.roundRect(pad, pad, box, box, rad);
  ctx.fill();

  ctx.fillStyle = "#FFFFFF";
  const eyeY = Math.round(size * 0.42);
  const eyeR = Math.max(4, Math.round(size * 0.07));
  ctx.beginPath();
  ctx.arc(Math.round(size * 0.375), eyeY, eyeR, 0, Math.PI * 2);
  ctx.arc(Math.round(size * 0.625), eyeY, eyeR, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = Math.max(4, Math.round(size * 0.07));
  ctx.lineCap = "round";
  const mouthY = Math.round(size * 0.65);
  ctx.beginPath();
  ctx.moveTo(Math.round(size * 0.34), mouthY);
  ctx.lineTo(Math.round(size * 0.66), mouthY);
  ctx.stroke();

  return c.toDataURL("image/png");
}

function setupPwa() {
  try {
    const icon192 = createAppIconDataUrl(192);
    const icon512 = createAppIconDataUrl(512);
    if (icon192) {
      const appleLink = document.getElementById("appleIconLink");
      if (appleLink) appleLink.href = icon192;
    }
    const manifest = {
      name: "NAPPAG",
      short_name: "NAPPAG",
      start_url: "./",
      scope: "./",
      display: "standalone",
      background_color: "#F7F5F0",
      theme_color: "#B91C1C",
      orientation: "portrait-primary",
      icons: [
        icon192 ? { src: icon192, sizes: "192x192", type: "image/png", purpose: "any maskable" } : null,
        icon512 ? { src: icon512, sizes: "512x512", type: "image/png", purpose: "any maskable" } : null
      ].filter(Boolean)
    };
    const blob = new Blob([JSON.stringify(manifest)], { type: "application/manifest+json" });
    const mUrl = URL.createObjectURL(blob);
    const mLink = document.createElement("link");
    mLink.rel = "manifest";
    mLink.href = mUrl;
    document.head.append(mLink);
  } catch (e) {}

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    const swCode = `
      const CACHE_NAME = "nappag-pwa-v1";
      self.addEventListener("install", event => {
        event.waitUntil(
          caches.open(CACHE_NAME).then(cache => cache.addAll(["./"]).catch(() => {}))
        );
        self.skipWaiting();
      });
      self.addEventListener("activate", event => {
        event.waitUntil(
          caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
        );
        self.clients.claim();
      });
      self.addEventListener("fetch", event => {
        if (event.request.method !== "GET") return;
        const url = new URL(event.request.url);
        if (url.origin !== location.origin) return;
        event.respondWith(
          fetch(event.request).then(res => {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(event.request, copy)).catch(() => {});
            return res;
          }).catch(() => caches.match(event.request))
        );
      });
    `;
    const swBlob = new Blob([swCode], { type: "application/javascript" });
    const swUrl = URL.createObjectURL(swBlob);
    navigator.serviceWorker.register(swUrl).catch(() => {});
  }
}

setupPwa();

window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  deferredInstallPrompt = e;
  canInstallPwa = true;
  if (S.u) render(true);
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  canInstallPwa = false;
  if (S.u) render(true);
});

async function triggerPwaInstall() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  try {
    await deferredInstallPrompt.userChoice;
  } catch (e) {}
  deferredInstallPrompt = null;
  canInstallPwa = false;
  if (S.u) render(true);
}

function iosInstallBanner() {
  if (!isIosBrowser()) return null;
  return h(
    "div",
    { class: "ios-tip", role: "region", "aria-label": "iOS Ana Ekrana Ekleme" },
    h(
      "span",
      {},
      h("b", {}, "iPhone / iPad Uygulama Kurulumu: "),
      "Safari'de alttaki ",
      h("b", {}, "Paylaş (↑)"),
      " butonuna basıp ",
      h("b", {}, "Ana Ekrana Ekle"),
      " seçeneğini seç."
    ),
    h(
      "button",
      {
        type: "button",
        class: "lk",
        on: {
          click: () => {
            iosBannerDismissed = true;
            if (S.u) render(true);
            else authView("login");
          }
        }
      },
      "[Kapat]"
    )
  );
}

const SHOP_FONTS = [
  { id: "fnt_01", name: "01. Georgia Klasik", price: 25, cls: "fnt-01", preview: "Georgia Klasik İsim" },
  { id: "fnt_02", name: "02. Palatino Baskı", price: 28, cls: "fnt-02", preview: "Palatino Baskı İsim" },
  { id: "fnt_03", name: "03. Book Antiqua", price: 30, cls: "fnt-03", preview: "Book Antiqua İsim" },
  { id: "fnt_04", name: "04. Cambria Dergi", price: 30, cls: "fnt-04", preview: "Cambria Dergi İsim" },
  { id: "fnt_05", name: "05. Garamond Zarif", price: 32, cls: "fnt-05", preview: "Garamond Zarif İsim" },
  { id: "fnt_06", name: "06. Georgia İtalik", price: 32, cls: "fnt-06", preview: "Georgia İtalik İsim" },
  { id: "fnt_07", name: "07. Palatino İtalik", price: 34, cls: "fnt-07", preview: "Palatino İtalik İsim" },
  { id: "fnt_08", name: "08. Times Geniş", price: 35, cls: "fnt-08", preview: "Times Geniş İsim" },
  { id: "fnt_09", name: "09. Courier Daktilo", price: 35, cls: "fnt-09", preview: "Courier_Daktilo" },
  { id: "fnt_10", name: "10. Consolas Kod", price: 38, cls: "fnt-10", preview: "Consolas_Kod_Adi" },
  { id: "fnt_11", name: "11. Monaco Sistem", price: 38, cls: "fnt-11", preview: "Monaco_Sistem" },
  { id: "fnt_12", name: "12. Lucida Konsol", price: 40, cls: "fnt-12", preview: "Lucida_Konsol" },
  { id: "fnt_13", name: "13. Daktilo İtalik", price: 42, cls: "fnt-13", preview: "Daktilo_Italik" },
  { id: "fnt_14", name: "14. Konsol Seyrek", price: 44, cls: "fnt-14", preview: "K O N S O L" },
  { id: "fnt_15", name: "15. Inter Vitrin", price: 45, cls: "fnt-15", preview: "I N T E R  V I T R I N" },
  { id: "fnt_16", name: "16. Tahoma Açık", price: 45, cls: "fnt-16", preview: "T A H O M A  A C I K" },
  { id: "fnt_17", name: "17. Trebuchet Geniş", price: 48, cls: "fnt-17", preview: "Trebuchet Geniş İsim" },
  { id: "fnt_18", name: "18. Verdana Ferah", price: 48, cls: "fnt-18", preview: "Verdana Ferah İsim" },
  { id: "fnt_19", name: "19. Arial Sıkı", price: 50, cls: "fnt-19", preview: "Arial Sıkı Başlık" },
  { id: "fnt_20", name: "20. Inter Kompakt", price: 50, cls: "fnt-20", preview: "Inter Kompakt Başlık" },
  { id: "fnt_21", name: "21. Helvetica Eğik", price: 52, cls: "fnt-21", preview: "Helvetica Eğik İsim" },
  { id: "fnt_22", name: "22. Verdana Eğik", price: 52, cls: "fnt-22", preview: "Verdana Eğik İsim" },
  { id: "fnt_23", name: "23. Trebuchet Eğik", price: 55, cls: "fnt-23", preview: "Trebuchet Eğik İsim" },
  { id: "fnt_24", name: "24. Franklin Gövde", price: 55, cls: "fnt-24", preview: "Franklin Gövde İsim" },
  { id: "fnt_25", name: "25. Impact Kalın", price: 60, cls: "fnt-25", preview: "IMPACT KALIN ISIM" },
  { id: "fnt_26", name: "26. Arial Black Ağır", price: 60, cls: "fnt-26", preview: "Arial Black Ağır İsim" },
  { id: "fnt_27", name: "27. Segoe Modern", price: 62, cls: "fnt-27", preview: "Segoe Modern İsim" },
  { id: "fnt_28", name: "28. Candara Akıcı", price: 64, cls: "fnt-28", preview: "Candara Akıcı İsim" },
  { id: "fnt_29", name: "29. Optima Seçkin", price: 68, cls: "fnt-29", preview: "Optima Seçkin İsim" },
  { id: "fnt_30", name: "30. Didot Editoryal", price: 75, cls: "fnt-30", preview: "Didot Editoryal İsim" }
];

const SHOP_BADGES = [
  { id: "badge_vip", name: "VİP Rozeti", label: "VİP", price: 40 },
  { id: "badge_elmas", name: "Elmas Rozeti", label: "ELMAS", price: 70 },
  { id: "badge_efsane", name: "Efsane Rozeti", label: "EFSANE", price: 100 },
  { id: "badge_mimar", name: "Mimar Rozeti", label: "MİMAR", price: 120 }
];

const SHOP_COLORS = [
  { id: "col_gold", name: "Altın Sarısı", price: 35, cls: "tcol-gold", sample: "Altın parıltılı yazı rengi" },
  { id: "col_cyan", name: "Camgöbeği", price: 35, cls: "tcol-cyan", sample: "Camgöbeği yazı rengi" },
  { id: "col_coral", name: "Mercan Kırmızı", price: 45, cls: "tcol-coral", sample: "Mercan kırmızı yazı rengi" },
  { id: "col_emerald", name: "Zümrüt Yeşili", price: 45, cls: "tcol-emerald", sample: "Zümrüt yeşili yazı rengi" }
];

function getNaTokens(uid) {
  if (!uid || !U[uid]) return 0;
  return Math.max(0, Number(U[uid].naTokens) || 0);
}

function getUserCosmetics(uid) {
  const prof = (uid && U[uid]) || {};
  return {
    owned: Array.isArray(prof.ownedItems) ? prof.ownedItems : [],
    activeFont: prof.activeFont || "",
    activeBadge: prof.activeBadge || "",
    activeTextColor: prof.activeTextColor || ""
  };
}

function getFontClass(fontId) {
  const f = SHOP_FONTS.find(x => x.id === fontId);
  return f ? f.cls : "";
}

function getBadgeLabel(badgeId) {
  const b = SHOP_BADGES.find(x => x.id === badgeId);
  return b ? b.label : "";
}

function getTextColorClass(colorId) {
  const c = SHOP_COLORS.find(x => x.id === colorId);
  return c ? c.cls : "";
}

async function rewardMessageNaTokens(amount = MESSAGE_TOKEN_REWARD) {
  if (!S.u) return;
  const uid = S.u.uid;
  const current = getNaTokens(uid);
  const nextVal = current + amount;
  if (!U[uid]) U[uid] = {};
  U[uid].naTokens = nextVal;
  try {
    await updateDoc(doc(db, "users", uid), { naTokens: increment(amount) });
  } catch (e) {
    try {
      await setDoc(doc(db, "users", uid), { naTokens: nextVal }, { merge: true });
    } catch (x) {}
  }
  const sideVal = document.getElementById("sideNaTokenVal");
  if (sideVal) sideVal.textContent = nextVal + " NaToken";
}

function isAdminUid(uid) {
  if (!uid) return false;
  const u = U[uid];
  if (!u) return false;
  return u.role === "admin" || u.isAdmin === true || String(u.lower || u.name || "").toLowerCase() === "nappag";
}

const isCurrentAdmin = () => !!(S.u && isAdminUid(S.u.uid));

// ---------- mesaj bildirimi (okunmamış rozeti, uygulama içi uyarı, tarayıcı bildirimi)
let DMM = {}, dmFirst = true;
const seenKey = () => "nappag_seen_" + (S.u ? S.u.uid : "");
function getSeen() {
  try { return JSON.parse(localStorage.getItem(seenKey()) || "{}"); } catch (e) { return {}; }
}
function unreadCount() {
  const s = getSeen();
  let n = 0;
  for (const pid in DMM) {
    const m = DMM[pid];
    if (m.from && S.u && m.from !== S.u.uid && (m.t || 0) > (s[pid] || 0)) n++;
  }
  return n;
}
function updateDmBadge() {
  const n = unreadCount();
  const b = document.getElementById("dmBadge");
  if (b) {
    b.textContent = n ? String(n) : "";
    b.style.display = n ? "inline-block" : "none";
  }
  document.title = (n ? "(" + n + ") " : "") + "NAPPAG";
}
function markSeen(pid, t) {
  try {
    const s = getSeen();
    s[pid] = Math.max(s[pid] || 0, t || Date.now());
    localStorage.setItem(seenKey(), JSON.stringify(s));
  } catch (e) {}
  updateDmBadge();
}
function showToast(text, onClick) {
  const el = h("div", { class: "toast", role: "status", on: { click: () => { el.remove(); if (onClick) onClick(); } } }, text);
  document.body.append(el);
  setTimeout(() => el.remove(), 5000);
}
function notifyDm(fromUid, text, peer) {
  showToast("Yeni mesaj • " + uname(fromUid) + ": " + String(text || "").slice(0, 60), () => { S.peer = peer; go("dm"); });
  try {
    if ("Notification" in window && Notification.permission === "granted" && document.hidden) {
      new Notification("NAPPAG • " + uname(fromUid), { body: String(text || "").slice(0, 100) });
    }
  } catch (e) {}
}
document.addEventListener("click", () => {
  try {
    if ("Notification" in window && Notification.permission === "default") Notification.requestPermission();
  } catch (e) {}
}, { once: true });

// ---------- avatar kataloğu
const AVATAR_CATALOG = [
  ["🦊", "#F97316"], ["🐼", "#64748B"], ["🐱", "#EAB308"], ["🐸", "#16A34A"], ["🦉", "#92400E"], ["🐙", "#9333EA"],
  ["🚀", "#1D4ED8"], ["👾", "#7C3AED"], ["🔥", "#B91C1C"], ["🌙", "#1E293B"], ["🎧", "#0E7490"], ["🎮", "#BE123C"]
].map(([g, bg], i) => ({
  id: "av_" + i,
  src: "data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' fill='" + bg + "'/><text x='32' y='45' font-size='34' text-anchor='middle'>" + g + "</text></svg>")
}));

function avatarCatalog(uid, msg) {
  const cur = (U[uid] || {}).av;
  const grid = h("div", { class: "avgrid" });
  AVATAR_CATALOG.forEach(a => {
    grid.append(h("button", {
      type: "button",
      class: cur === a.src ? "sel" : "",
      "aria-label": "Avatar seç",
      on: {
        click: async () => {
          try {
            await updateDoc(doc(db, "users", uid), { av: a.src });
            msg.className = "msg ok";
            msg.textContent = "Avatar güncellendi.";
          } catch (x) {
            msg.className = "msg";
            msg.textContent = E(x);
          }
        }
      }
    }, h("img", { src: a.src, alt: "" })));
  });
  return h("div", {}, h("label", {}, "Avatar kataloğu"), grid);
}

const ERR = {
  "auth/invalid-credential": "E-posta ya da şifre yanlış.",
  "auth/wrong-password": "Şifre yanlış.",
  "auth/user-not-found": "Bu e-postayla hesap yok.",
  "auth/email-already-in-use": "Bu e-posta zaten kayıtlı. Giriş yapmayı dene.",
  "auth/weak-password": "Şifre çok zayıf.",
  "auth/invalid-email": "E-posta adresi geçersiz.",
  "auth/popup-closed-by-user": "Google penceresi kapatıldı.",
  "auth/cancelled-popup-request": "Google penceresi kapatıldı.",
  "auth/popup-blocked": "Tarayıcı açılır pencereyi engelledi. İzin ver ve tekrar dene.",
  "auth/too-many-requests": "Çok fazla deneme yaptın. Biraz bekle.",
  "auth/network-request-failed": "Bağlantı sorunu. İnternetini kontrol et.",
  "auth/requires-recent-login": "Güvenlik için çıkış yapıp tekrar giriş yap.",
  "auth/unauthorized-domain": "Bu site adresi Firebase’de yetkili alan adlarına eklenmemiş.",
  "permission-denied": "İzin yok. Firestore kurallarını yayınladın mı?",
  "timeout": "İstek zaman aşımına uğradı. Bağlantıyı veya kuralları kontrol et.",
  "unavailable": "Veritabanına ulaşılamıyor. Reklam engelleyici veya VPN kapalı mı?"
};

const T = (p, ms = 15000) => Promise.race([
  p,
  new Promise((_, r) => setTimeout(() => r({ code: "timeout" }), ms))
]);

const E = e => {
  const code = (e && e.code ? String(e.code) : "").replace("firestore/", "");
  return ERR[e && e.code] || ERR[code] || ("İşlem yapılamadı" + (code ? " (" + code + ")" : "") + ".");
};

const SVG_NS = "http://www.w3.org/2000/svg";
function svg(t, a, ...k) {
  const e = document.createElementNS(SVG_NS, t);
  for (const n in a || {}) e.setAttribute(n, a[n]);
  for (const c of k.flat(9)) {
    if (c == null || c === false) continue;
    e.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return e;
}

function h(t, a, ...k) {
  const e = document.createElement(t);
  for (const n in a || {}) {
    if (n === "on") {
      for (const v in a.on) e.addEventListener(v, a.on[v]);
    } else if (n === "class") {
      e.className = a[n];
    } else {
      e.setAttribute(n, a[n]);
    }
  }
  for (const c of k.flat(9)) {
    if (c == null || c === false) continue;
    e.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return e;
}

const tm = t => new Date(t).toLocaleString("tr-TR", {
  day: "2-digit",
  month: "2-digit",
  year: "2-digit",
  hour: "2-digit",
  minute: "2-digit"
});

const nameErr = n => /^[A-Za-z0-9_]{3,20}$/.test(n)
  ? ""
  : "Kullanıcı adı 3-20 karakter olmalı; harf, rakam ve _ kullan.";

function shrink(f, max, sq, q) {
  return new Promise((ok, no) => {
    if (!f || !f.type || !f.type.startsWith("image/")) return no(new Error("type"));
    const r = new FileReader();
    r.onerror = no;
    r.onload = () => {
      const im = new Image();
      im.onerror = no;
      im.onload = () => {
        let w = im.width, hh = im.height, sx = 0, sy = 0, sw = w, sh = hh, dw, dh;
        if (sq) {
          const m = Math.min(w, hh);
          sx = (w - m) / 2;
          sy = (hh - m) / 2;
          sw = sh = m;
          dw = dh = max;
        } else {
          const k = Math.min(1, max / Math.max(w, hh));
          dw = Math.round(w * k);
          dh = Math.round(hh * k);
        }
        const c = document.createElement("canvas");
        c.width = dw;
        c.height = dh;
        c.getContext("2d").drawImage(im, sx, sy, sw, sh, 0, 0, dw, dh);
        ok(c.toDataURL("image/jpeg", q));
      };
      im.src = r.result;
    };
    r.readAsDataURL(f);
  });
}

function readVideoFile(f) {
  return new Promise((ok, no) => {
    if (!f || !f.type || !f.type.startsWith("video/")) return no(new Error("type"));
    const r = new FileReader();
    r.onerror = no;
    r.onload = () => {
      const dataUrl = String(r.result || "");
      if (dataUrl.length > MAX_INLINE_VIDEO_CHARS) {
        return no(new Error("too_large"));
      }
      ok(dataUrl);
    };
    r.readAsDataURL(f);
  });
}

function parseEmbedUrl(rawUrl) {
  const val = String(rawUrl || "").trim();
  if (!val) return null;
  let parsed;
  try {
    parsed = new URL(val);
  } catch (e) {
    return null;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;

  const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
  if (host === "youtu.be") {
    const id = parsed.pathname.split("/").filter(Boolean)[0] || "";
    if (/^[A-Za-z0-9_-]{6,20}$/.test(id)) {
      return { type: "iframe", src: "https://www.youtube.com/embed/" + id };
    }
  }
  if (host === "youtube.com" || host === "m.youtube.com") {
    let id = parsed.searchParams.get("v") || "";
    if (!id) {
      const parts = parsed.pathname.split("/").filter(Boolean);
      if ((parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live") && parts[1]) {
        id = parts[1];
      }
    }
    if (/^[A-Za-z0-9_-]{6,20}$/.test(id)) {
      return { type: "iframe", src: "https://www.youtube.com/embed/" + id };
    }
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const parts = parsed.pathname.split("/").filter(Boolean);
    const id = parts[parts.length - 1] || "";
    if (/^\d{5,15}$/.test(id)) {
      return { type: "iframe", src: "https://player.vimeo.com/video/" + id };
    }
  }
  return { type: "video", src: parsed.toString() };
}

function ensureVideoObserver() {
  if (vidObserver || typeof IntersectionObserver === "undefined") return;
  vidObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const vid = entry.target;
      if (!(vid instanceof HTMLVideoElement)) return;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, { threshold: [0, 0.5, 0.85] });
}

function registerScrollVideo(vid) {
  ensureVideoObserver();
  if (vidObserver) {
    vidObserver.observe(vid);
  } else {
    vid.play().catch(() => {});
  }
}

function closeShortsMode() {
  if (shortsCleanup) {
    try { shortsCleanup(); } catch (e) {}
    shortsCleanup = null;
  }
  const existing = document.getElementById("shortsOverlay");
  if (existing) existing.remove();
}

function openShortsMode(startSrc) {
  const list = shortsPlaylist.length ? shortsPlaylist : (startSrc ? [{ src: startSrc, title: "Video", uid: S.u && S.u.uid }] : []);
  if (!list.length) return;
  closeShortsMode();

  let idx = Math.max(0, list.findIndex(item => item.src === startSrc));
  let wheelLock = 0;
  let touchStartY = null;

  const overlay = h("div", { class: "shorts-overlay", id: "shortsOverlay", role: "dialog", "aria-label": "Shorts Video Modu" });
  const topBar = h("div", { class: "shorts-top" });
  const stage = h("div", { class: "shorts-stage" });
  const navBar = h("div", { class: "shorts-nav" });

  function renderSlide() {
    const item = list[idx] || list[0];
    topBar.textContent = "";
    topBar.append(
      h("span", {}, "NAPPAG Shorts • " + (idx + 1) + " / " + list.length),
      h("button", { type: "button", class: "btn pri", style: "margin:0", on: { click: closeShortsMode } }, "Kapat [Esc]")
    );

    stage.textContent = "";
    const card = h("div", { class: "shorts-card" });
    card.append(
      h("div", { class: "meta", style: "color:#e2e6f0" }, item.uid ? [avEl(item.uid, 18), " ", h("b", {}, uname(item.uid)), " • "] : null, h("span", {}, item.title || "Video"))
    );

    const info = parseEmbedUrl(item.src);
    let activeVid = null;
    if (item.src.startsWith("data:video/") || (info && info.type === "video")) {
      const vidSrc = item.src.startsWith("data:video/") ? item.src : info.src;
      const v = h("video", {
        class: "shorts-vid",
        src: vidSrc,
        controls: "",
        loop: "",
        autoplay: "",
        playsinline: "",
        preload: "metadata"
      });
      v.muted = false;
      activeVid = v;
      v.play().catch(() => {
        v.muted = true;
        v.play().catch(() => {});
      });
      card.append(v);
    } else if (info && info.type === "iframe") {
      card.append(h("iframe", {
        class: "shorts-emb",
        src: info.src,
        title: item.title || "Shorts video",
        allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
        allowfullscreen: ""
      }));
    }

    if (item.body) {
      card.append(h("div", { style: "font-size:13px;color:#cfd5e3;white-space:pre-wrap" }, item.body));
    }
    stage.append(card);

    navBar.textContent = "";
    navBar.append(
      h("button", {
        type: "button",
        class: "btn",
        style: "margin:0",
        on: {
          click: () => {
            if (activeVid) activeVid.pause();
            idx = (idx - 1 + list.length) % list.length;
            renderSlide();
          }
        }
      }, "↑ Önceki"),
      h("button", {
        type: "button",
        class: "btn pri",
        style: "margin:0",
        on: {
          click: () => {
            if (activeVid) activeVid.pause();
            idx = (idx + 1) % list.length;
            renderSlide();
          }
        }
      }, "↓ Sonraki")
    );
  }

  function onKey(e) {
    if (e.key === "Escape") {
      closeShortsMode();
    } else if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      idx = (idx + 1) % list.length;
      renderSlide();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      idx = (idx - 1 + list.length) % list.length;
      renderSlide();
    }
  }

  function onWheel(e) {
    const now = Date.now();
    if (now - wheelLock < 280) return;
    if (Math.abs(e.deltaY) > 24) {
      wheelLock = now;
      idx = e.deltaY > 0 ? (idx + 1) % list.length : (idx - 1 + list.length) % list.length;
      renderSlide();
    }
  }

  function onTouchStart(e) {
    if (e.touches && e.touches.length) {
      touchStartY = e.touches[0].clientY;
    }
  }

  function onTouchEnd(e) {
    if (touchStartY == null || !e.changedTouches || !e.changedTouches.length) return;
    const dy = e.changedTouches[0].clientY - touchStartY;
    touchStartY = null;
    if (Math.abs(dy) > 48) {
      idx = dy < 0 ? (idx + 1) % list.length : (idx - 1 + list.length) % list.length;
      renderSlide();
    }
  }

  window.addEventListener("keydown", onKey);
  overlay.addEventListener("wheel", onWheel, { passive: true });
  overlay.addEventListener("touchstart", onTouchStart, { passive: true });
  overlay.addEventListener("touchend", onTouchEnd, { passive: true });
  shortsCleanup = () => {
    window.removeEventListener("keydown", onKey);
    overlay.removeEventListener("wheel", onWheel);
    overlay.removeEventListener("touchstart", onTouchStart);
    overlay.removeEventListener("touchend", onTouchEnd);
  };

  renderSlide();
  overlay.append(topBar, stage, navBar);
  document.body.append(overlay);
}

function videoEl(src) {
  if (!src) return null;
  const shortsBtn = h("button", {
    type: "button",
    class: "lk",
    on: { click: () => openShortsMode(src) }
  }, "[Shorts Modu]");

  if (src.startsWith("data:video/")) {
    const vid = h("video", {
      class: "pvid",
      src,
      controls: "",
      loop: "",
      muted: "",
      playsinline: "",
      preload: "metadata"
    });
    vid.muted = true;
    const muteBtn = h("button", {
      type: "button",
      class: "lk",
      on: {
        click: () => {
          vid.muted = !vid.muted;
          muteBtn.textContent = vid.muted ? "[Ses Aç]" : "[Sessiz]";
          if (!vid.muted) vid.play().catch(() => {});
        }
      }
    }, "[Ses Aç]");
    registerScrollVideo(vid);
    return h("div", { class: "vidwrap" }, h("div", { class: "vidbar" }, h("span", {}, "Kaydırırken otomatik oynatılır"), muteBtn, shortsBtn), vid);
  }
  const info = parseEmbedUrl(src);
  if (!info) return null;
  if (info.type === "iframe") {
    return h(
      "div",
      { class: "vidwrap" },
      h("div", { class: "vidbar" }, h("span", {}, "Embed Video"), shortsBtn),
      h("iframe", {
        class: "pembed",
        src: info.src,
        title: "Paylaşılan video",
        allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
        allowfullscreen: ""
      })
    );
  }
  const vid = h("video", {
    class: "pvid",
    src: info.src,
    controls: "",
    loop: "",
    muted: "",
    playsinline: "",
    preload: "metadata"
  });
  vid.muted = true;
  const muteBtn = h("button", {
    type: "button",
    class: "lk",
    on: {
      click: () => {
        vid.muted = !vid.muted;
        muteBtn.textContent = vid.muted ? "[Ses Aç]" : "[Sessiz]";
        if (!vid.muted) vid.play().catch(() => {});
      }
    }
  }, "[Ses Aç]");
  registerScrollVideo(vid);
  return h("div", { class: "vidwrap" }, h("div", { class: "vidbar" }, h("span", {}, "Kaydırırken otomatik oynatılır"), muteBtn, shortsBtn), vid);
}

function avEl(uid, sz) {
  const u = U[uid] || {};
  const s = "width:" + sz + "px;height:" + sz + "px";
  if (u.av) {
    return h("img", { class: "av", src: u.av, alt: "", style: s });
  }
  return h(
    "span",
    {
      class: "av",
      style: s + ";display:inline-flex;align-items:center;justify-content:center;background:var(--head);color:var(--on);font-weight:700;font-size:" + Math.round(sz * 0.55) + "px"
    },
    (u.name || "?")[0].toUpperCase()
  );
}

const uname = u => (U[u] || {}).name || "Bilinmiyor";
const ulink = u => {
  const cos = getUserCosmetics(u);
  const fCls = getFontClass(cos.activeFont);
  const bLbl = getBadgeLabel(cos.activeBadge);
  return h(
    "span",
    { style: "display:inline-flex;align-items:center;gap:5px;vertical-align:baseline;flex-wrap:wrap" },
    h("a", { class: "n" + (fCls ? " " + fCls : ""), on: { click: () => go("profile", u) } }, uname(u)),
    bLbl ? h("span", { class: "badge ntk", style: "margin-left:0" }, bLbl) : null
  );
};

function jumpToPost(code) {
  const clean = String(code || "").replace(/^>+/, "").trim().toLowerCase();
  if (!clean) return;
  const target = document.querySelector('[data-shortid="' + clean + '"]');
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "center" });
  target.classList.add("hi");
  setTimeout(() => target.classList.remove("hi"), 1500);
}

function body(t, uid) {
  const cos = getUserCosmetics(uid);
  const colCls = getTextColorClass(cos.activeTextColor);
  const d = h("div", { class: "body" + (colCls ? " " + colCls : "") });
  String(t || "").split("\n").forEach((l, i, a) => {
    if (/^>>[A-Za-z0-9_-]{3,12}$/.test(l.trim())) {
      d.append(h("span", { class: "ref", on: { click: () => jumpToPost(l) } }, l));
    } else if (l[0] === ">") {
      d.append(h("span", { class: "q" }, l));
    } else {
      d.append(l);
    }
    if (i < a.length - 1) d.append(h("br"));
  });
  return d;
}

const pwUser = u => !!(u && u.providerData && u.providerData.some(p => p.providerId === "password"));

// ---------- ekran yönetimi
function clearSubs() {
  closeShortsMode();
  shortsPlaylist = [];
  if (vidObserver) {
    try { vidObserver.disconnect(); } catch (e) {}
    vidObserver = null;
  }
  S.subs.forEach(u => {
    try { u(); } catch (e) {}
  });
  S.subs = [];
}

function mountRaw(...els) {
  clearSubs();
  app.textContent = "";
  app.append(...els.filter(Boolean));
}

function logoMark() {
  return svg(
    "svg",
    { class: "logo-mark", viewBox: "0 0 64 64", "aria-hidden": "true" },
    svg("rect", { x: "8", y: "8", width: "48", height: "48", rx: "7", fill: "var(--head)" }),
    svg("circle", { cx: "24", cy: "27", r: "4.5", fill: "var(--on)" }),
    svg("circle", { cx: "40", cy: "27", r: "4.5", fill: "var(--on)" }),
    svg("line", { x1: "22", y1: "42", x2: "42", y2: "42", stroke: "var(--on)", "stroke-width": "4.5", "stroke-linecap": "round" })
  );
}

const logo = () => h(
  "div",
  { class: "logo" },
  h("div", { class: "logo-row" }, logoMark(), h("h1", {}, "NAPPAG")),
  h("div", { class: "note" }, "sürüm 4.7-pwa-30fonts-type")
);

// ---------- giriş / kayıt
function authView(mode, msg) {
  mode = mode || "login";
  const reg = mode === "reg";
  const nm = h("input", { type: "text", maxlength: "20", autocomplete: "username", id: "nm" });
  const em = h("input", { type: "email", autocomplete: "email", id: "em" });
  const pw = h("input", { type: "password", autocomplete: reg ? "new-password" : "current-password", id: "pw" });
  const pw2 = h("input", { type: "password", autocomplete: "new-password", id: "pw2" });
  const ph = h("input", { type: "file", accept: "image/*", id: "ph" });
  const err = h("div", { class: "msg", role: "alert" }, msg || "");
  const go2 = h("button", { type: "submit", class: "btn pri" }, reg ? "Kayıt ol" : "Giriş yap");

  const eye = h("button", {
    type: "button",
    class: "lk",
    on: {
      click: () => {
        const s = pw.type === "password";
        pw.type = pw2.type = s ? "text" : "password";
        eye.textContent = s ? "Gizle" : "Göster";
      }
    }
  }, "Göster");

  const busy = b => {
    go2.disabled = b;
    go2.textContent = b ? "Bekle…" : (reg ? "Kayıt ol" : "Giriş yap");
  };

  const st = t => {
    err.className = "msg ok";
    err.textContent = t;
  };

  const diag = h("p", { class: "note", role: "status" }, "Veritabanı bağlantısı kontrol ediliyor…");
  T(getDoc(doc(db, "usernames", "_ping")), 8000)
    .then(() => {
      diag.textContent = "Veritabanı: bağlı ✓";
    })
    .catch(x => {
      diag.textContent = x && x.code === "permission-denied"
        ? "Veritabanı bağlı; kuralları kontrol et."
        : "Bağlantı kontrolü: " + E(x);
    });

  const resetBtn = reg ? null : h("button", {
    type: "button",
    class: "btn",
    on: {
      click: async () => {
        err.className = "msg";
        const m = em.value.trim();
        if (!m) {
          err.textContent = "Önce e-posta adresini yaz.";
          return;
        }
        try {
          await sendPasswordResetEmail(auth, m);
          err.className = "msg ok";
          err.textContent = "Sıfırlama bağlantısı e-postana gönderildi.";
        } catch (x) {
          err.textContent = E(x);
        }
      }
    }
  }, "Şifremi unuttum");

  const f = h(
    "form",
    { novalidate: "" },
    reg ? [h("label", { for: "nm" }, "Kullanıcı adı"), nm] : null,
    h("label", { for: "em" }, "E-posta"), em,
    h("label", { for: "pw" }, "Şifre" + (reg ? " (en az 8 karakter)" : "")),
    h("div", { class: "pw" }, pw, eye),
    reg ? [
      h("label", { for: "pw2" }, "Şifre tekrar"), pw2,
      h("label", { for: "ph" }, "Profil fotoğrafı (isteğe bağlı)"), ph
    ] : null,
    go2,
    resetBtn,
    err
  );

  f.onsubmit = async e => {
    e.preventDefault();
    err.className = "msg";
    err.textContent = "";
    const email = em.value.trim();
    const p = pw.value;
    if (!email || !p) {
      err.textContent = "E-posta ve şifreyi yaz.";
      return;
    }
    try {
      busy(true);
      if (reg) {
        const n = nm.value.trim();
        const bad = nameErr(n);
        if (bad) {
          err.textContent = bad;
          busy(false);
          return;
        }
        if (p.length < 8) {
          err.textContent = "Şifre en az 8 karakter olmalı.";
          busy(false);
          return;
        }
        if (p !== pw2.value) {
          err.textContent = "Şifreler aynı değil.";
          busy(false);
          return;
        }
        st("Kullanıcı adı kontrol ediliyor…");
        if ((await T(getDoc(doc(db, "usernames", n.toLowerCase())))).exists()) {
          err.className = "msg";
          err.textContent = "Bu kullanıcı adı alınmış.";
          busy(false);
          return;
        }
        st("Hesap oluşturuluyor…");
        S.busy = true;
        const r = await T(createUserWithEmailAndPassword(auth, email, p), 20000);
        sendEmailVerification(r.user).catch(() => {});
        let av = null;
        try {
          if (ph.files && ph.files[0]) av = await shrink(ph.files[0], 160, true, 0.75);
        } catch (x) {}
        st("Profil kaydediliyor…");
        try {
          await saveProfile(r.user, n, av);
        } catch (x) {
          S.busy = false;
          return route(r.user, "Hesabın açıldı ama profil kaydedilemedi. Kullanıcı adını tamamla.");
        }
        S.busy = false;
        route(r.user);
      } else {
        st("Giriş yapılıyor…");
        await T(signInWithEmailAndPassword(auth, email, p), 20000);
      }
    } catch (x) {
      S.busy = false;
      err.className = "msg";
      err.textContent = E(x);
      busy(false);
    }
  };

  const gb = h("button", {
    type: "button",
    class: "btn",
    style: "width:100%;margin:0",
    on: {
      click: async () => {
        err.className = "msg";
        err.textContent = "";
        try {
          await signInWithPopup(auth, new GoogleAuthProvider());
        } catch (x) {
          err.textContent = E(x);
        }
      }
    }
  }, "Google ile devam et");

  mountRaw(
    iosInstallBanner(),
    logo(),
    h(
      "div",
      { class: "card" },
      h("h2", {}, reg ? "Kayıt ol" : "Giriş yap"),
      h(
        "div",
        { class: "tabs" },
        h("button", { type: "button", class: "lk" + (reg ? "" : " on"), on: { click: () => authView("login") } }, "Giriş yap"),
        h("button", { type: "button", class: "lk" + (reg ? " on" : ""), on: { click: () => authView("reg") } }, "Kayıt ol")
      ),
      gb,
      h("div", { class: "or" }, "ya da e-postayla"),
      f,
      diag
    )
  );
}

async function saveProfile(u, name, av) {
  const l = name.toLowerCase();
  const isDefaultAdmin = l === "nappag";
  await T(setDoc(doc(db, "usernames", l), { uid: u.uid }));
  await T(setDoc(doc(db, "users", u.uid), {
    name,
    lower: l,
    av: av || u.photoURL || null,
    bio: "",
    role: isDefaultAdmin ? "admin" : "user",
    isAdmin: isDefaultAdmin,
    banned: false,
    naTokens: 0,
    ownedItems: [],
    activeFont: "",
    activeBadge: "",
    activeTextColor: "",
    t: Date.now()
  }));
  await updateProfile(u, { displayName: name });
}

function completeView(u, msg) {
  const nm = h("input", { type: "text", maxlength: "20", id: "cn" });
  const ph = h("input", { type: "file", accept: "image/*", id: "cp" });
  const err = h("div", { class: "msg", role: "alert" }, msg || "");
  const b = h("button", { class: "btn pri", type: "submit" }, "Kaydı tamamla");
  const baseName = (u.displayName || (u.email ? u.email.split("@")[0] : "uye")).replace(/[^A-Za-z0-9_]/g, "").slice(0, 20);
  nm.value = baseName.length >= 3 ? baseName : "uye_" + u.uid.slice(0, 5);

  const f = h(
    "form",
    {},
    u.photoURL ? h("img", { class: "av", src: u.photoURL, alt: "Google fotoğrafın", width: "80", height: "80" }) : null,
    h("label", { for: "cn" }, "Kullanıcı adı"), nm,
    h("label", { for: "cp" }, "Profil fotoğrafı (boş bırakırsan " + (u.photoURL ? "Google fotoğrafın" : "harf simgesi") + " kullanılır)"), ph,
    b,
    h("button", { type: "button", class: "btn", on: { click: () => signOut(auth) } }, "Vazgeç"),
    err
  );

  f.onsubmit = async e => {
    e.preventDefault();
    err.textContent = "";
    const n = nm.value.trim();
    const bad = nameErr(n);
    if (bad) {
      err.textContent = bad;
      return;
    }
    b.disabled = true;
    try {
      if ((await T(getDoc(doc(db, "usernames", n.toLowerCase())))).exists()) {
        err.textContent = "Bu kullanıcı adı alınmış.";
        b.disabled = false;
        return;
      }
      let av = null;
      try {
        if (ph.files && ph.files[0]) av = await shrink(ph.files[0], 160, true, 0.75);
      } catch (x) {}
      await saveProfile(u, n, av);
      route(u);
    } catch (x) {
      err.textContent = E(x);
      b.disabled = false;
    }
  };

  mountRaw(
    iosInstallBanner(),
    logo(),
    h("div", { class: "card" }, h("h2", {}, "Kaydı tamamla"), h("p", {}, "Hesabın hazır. Son adım: kullanıcı adını ve fotoğrafını seç."), f)
  );
}

async function route(u, msg) {
  if (!u) {
    S.u = null;
    gsubs.forEach(x => { try { x(); } catch (e) {} });
    gsubs = [];
    U = {};
    F = {};
    C = {};
    DMM = {};
    authView("login");
    return;
  }
  if (S.busy) return;
  S.u = u;

  let s;
  try {
    s = await T(getDoc(doc(db, "users", u.uid)));
  } catch (x) {
    mountRaw(
      logo(),
      h("div", { class: "card" }, h("h2", {}, "Hata"), h("p", { class: "msg" }, E(x)), h("button", { type: "button", class: "btn", on: { click: () => signOut(auth) } }, "Çıkış yap"))
    );
    return;
  }

  if (!s.exists()) {
    completeView(u, msg);
    return;
  }

  const prof = s.data() || {};
  if (prof.banned === true && prof.role !== "admin" && prof.lower !== "nappag") {
    mountRaw(
      logo(),
      h(
        "div",
        { class: "card" },
        h("h2", {}, "Hesap Askıya Alındı"),
        h("p", {}, "Bu hesap yönetim tarafından askıya alındı."),
        h("button", { type: "button", class: "btn", on: { click: () => signOut(auth) } }, "Çıkış yap")
      )
    );
    return;
  }

  if ((prof.lower === "nappag" || prof.name === "nappag") && prof.role !== "admin") {
    updateDoc(doc(db, "users", u.uid), { role: "admin", isAdmin: true }).catch(() => {});
  }

  if (!gsubs.length) {
    gsubs.push(onSnapshot(query(collection(db, "users"), limit(500)), q => {
      U = {};
      q.docs.forEach(d => { U[d.id] = d.data(); });
      if (S.u) {
        const sv = document.getElementById("sideNaTokenVal");
        if (sv) sv.textContent = getNaTokens(S.u.uid) + " NaToken";
      }
      if (S.u && (S.view === "members" || S.view === "profile" || S.view === "communities" || S.view === "community" || S.view === "admin" || S.view === "shop")) render(true);
    }, () => {}));

    gsubs.push(onSnapshot(query(collection(db, "follows"), limit(3000)), q => {
      F = {};
      q.docs.forEach(d => { F[d.id] = d.data(); });
      if (S.u && (S.view === "profile" || S.view === "admin")) render(true);
    }, () => {}));

    gsubs.push(onSnapshot(query(collection(db, "communities"), limit(200)), q => {
      C = {};
      q.docs.forEach(d => { C[d.id] = d.data(); });
      if (S.u && (S.view === "communities" || S.view === "community" || S.view === "admin")) render(true);
    }, () => {}));

    dmFirst = true;
    gsubs.push(onSnapshot(query(collection(db, "dmmeta"), where("users", "array-contains", u.uid), limit(100)), q => {
      q.docChanges().forEach(ch => {
        if (ch.type === "removed") { delete DMM[ch.doc.id]; return; }
        const m = ch.doc.data();
        DMM[ch.doc.id] = m;
        if (dmFirst || !m.from || m.from === u.uid) return;
        const viewing = S.view === "dm" && S.peer && pairId(u.uid, S.peer) === ch.doc.id;
        if (viewing) markSeen(ch.doc.id, m.t);
        else notifyDm(m.from, m.last, m.from);
      });
      dmFirst = false;
      updateDmBadge();
    }, () => {}));
  }

  go("feed");
}

let authFired = false;
onAuthStateChanged(auth, u => {
  authFired = true;
  window.__nap.auth = 1;
  route(u).catch(() => {});
});
setTimeout(() => {
  if (!authFired) {
    authFired = true;
    authView("login", "Oturum denetlenemedi (tarayıcı depolaması kısıtlı olabilir). Tekrar giriş yap.");
  }
}, 8000);

// ---------- kabuk & yan NaToken paneli
function go(v, a, sa) {
  S.view = v;
  S.arg = a || null;
  S.subArg = sa || null;
  S.q = "";
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}

const shopQuickBtn = (extraStyle = "") => h("button", {
  type: "button",
  class: "btn pri",
  style: "margin:0;" + extraStyle,
  on: { click: () => go("shop") }
}, "Shop");

function sideNaTokenPanel(uid) {
  const tokens = getNaTokens(uid);
  const cos = getUserCosmetics(uid);
  const fObj = SHOP_FONTS.find(x => x.id === cos.activeFont);
  const bObj = SHOP_BADGES.find(x => x.id === cos.activeBadge);
  const cObj = SHOP_COLORS.find(x => x.id === cos.activeTextColor);

  return h(
    "aside",
    { class: "natoken-side", "aria-label": "NaToken Cüzdanı" },
    h(
      "div",
      {},
      h("div", { style: "font-weight:700;color:var(--mute);font-size:12px;text-transform:uppercase;letter-spacing:.04em" }, "NaToken Bakiye"),
      h("div", { class: "natoken-amt", id: "sideNaTokenVal" }, tokens + " NaToken"),
      h("div", { class: "note" }, "Her mesajda +" + MESSAGE_TOKEN_REWARD + " NaToken")
    ),
    h(
      "div",
      { style: "font-size:12px;margin-top:6px" },
      h("div", { class: "note" }, "Font: ", h("b", {}, fObj ? fObj.name : "Varsayılan")),
      h("div", { class: "note" }, "Rozet: ", h("b", {}, bObj ? bObj.label : "Yok")),
      h("div", { class: "note" }, "Renk: ", h("b", {}, cObj ? cObj.name : "Varsayılan"))
    ),
    h("button", {
      type: "button",
      class: "btn pri",
      style: "margin:8px 0 0",
      on: { click: () => go("shop") }
    }, "Shop")
  );
}

function render(soft) {
  const u = S.u;
  if (!u) return;
  const adm = isCurrentAdmin();
  const tabs = [
    ["feed", "Akış"],
    ["communities", "Topluluklar"],
    ["dm", "Mesajlar"],
    ["members", "Üyeler"],
    ["shop", "Shop"],
    ["profile", "Profilim"]
  ];
  if (adm) tabs.push(["admin", "Admin"]);

  const nav = h(
    "div",
    { class: "top" },
    ...tabs.map(t => h(
      "a",
      {
        class: (S.view === t[0] || (t[0] === "communities" && (S.view === "community" || S.view === "cthread"))) && (t[0] !== "profile" || !S.arg || S.arg === u.uid) ? "on" : "",
        on: { click: () => go(t[0], t[0] === "profile" ? u.uid : null) }
      },
      t[1],
      t[0] === "dm" ? h("span", { id: "dmBadge", class: "badge adm", style: "margin-left:5px;display:none" }) : null
    )),
    canInstallPwa ? h("button", { type: "button", class: "lk", style: "font-weight:700;color:var(--head)", on: { click: triggerPwaInstall } }, "Yükle") : null,
    h("span", { class: "sp" }),
    avEl(u.uid, 22),
    h("span", {}, uname(u.uid)),
    h("span", { class: "badge ntk" }, getNaTokens(u.uid) + " NaToken"),
    adm ? h("span", { class: "badge adm" }, "ADMIN") : null,
    h("button", {
      type: "button",
      class: "lk",
      on: {
        click: () => {
          const d = document.documentElement;
          d.dataset.theme = d.dataset.theme === "dark" ? "light" : "dark";
        }
      }
    }, "Tema"),
    h("button", { type: "button", class: "lk", on: { click: () => signOut(auth) } }, "Çıkış")
  );

  const ban = pwUser(u) && !u.emailVerified
    ? h(
      "div",
      { class: "banner" },
      "E-postanı doğrulaman gerekiyor. ",
      h("button", {
        type: "button",
        class: "lk",
        on: {
          click: async e => {
            try {
              await sendEmailVerification(u);
              e.target.textContent = "Gönderildi, e-postanı kontrol et.";
            } catch (x) {
              e.target.textContent = E(x);
            }
          }
        }
      }, "Doğrulama e-postasını tekrar gönder")
    )
    : null;

  const main = h("div", { class: "wrap" }, logo());
  clearSubs();
  app.textContent = "";
  app.append(...[iosInstallBanner(), nav, ban, sideNaTokenPanel(u.uid), main].filter(Boolean));
  updateDmBadge();
  ({
    feed: feedView,
    thread: threadView,
    communities: communitiesView,
    community: communityView,
    cthread: cThreadView,
    shop: shopView,
    profile: profileView,
    members: membersView,
    dm: dmView,
    admin: adminView
  }[S.view] || feedView)(main);
}

// ---------- mağaza (30 özel isim fontu, rozetler, text renkleri + filtre, canlı önizleme, envanter)
function shopView(main) {
  const uid = S.u.uid;
  const msg = h("div", { class: "msg", role: "status" });

  function getBal() {
    return getNaTokens(uid);
  }

  function getCos() {
    return getUserCosmetics(uid);
  }

  async function claimQuickBonus() {
    msg.className = "msg";
    await rewardMessageNaTokens(25);
    msg.className = "msg ok";
    msg.textContent = "Hesabına +25 NaToken eklendi!";
    render(true);
  }

  async function unequipAll() {
    msg.className = "msg";
    if (!U[uid]) U[uid] = {};
    U[uid].activeFont = "";
    U[uid].activeBadge = "";
    U[uid].activeTextColor = "";
    try {
      await updateDoc(doc(db, "users", uid), {
        activeFont: "",
        activeBadge: "",
        activeTextColor: ""
      });
    } catch (x) {
      try {
        await setDoc(doc(db, "users", uid), {
          activeFont: "",
          activeBadge: "",
          activeTextColor: ""
        }, { merge: true });
      } catch (err2) {
        msg.textContent = E(err2);
        return;
      }
    }
    msg.className = "msg ok";
    msg.textContent = "Tüm aktif kozmetikler varsayılana döndürüldü.";
    render(true);
  }

  async function buyOrEquip(item, kind) {
    msg.className = "msg";
    const bal = getBal();
    const cos = getCos();
    const alreadyOwned = cos.owned.includes(item.id);
    const fieldMap = {
      font: "activeFont",
      badge: "activeBadge",
      color: "activeTextColor"
    };
    const propKey = fieldMap[kind];

    if (!alreadyOwned && bal < item.price) {
      msg.textContent = "Yetersiz NaToken! Gerekli: " + item.price + ", Mevcut: " + bal;
      return;
    }

    const nextBal = alreadyOwned ? bal : bal - item.price;
    const nextOwned = alreadyOwned ? cos.owned : [...cos.owned, item.id];
    const isCurrentlyActive = cos[propKey] === item.id;
    const nextActive = isCurrentlyActive ? "" : item.id;

    if (!U[uid]) U[uid] = {};
    U[uid].naTokens = nextBal;
    U[uid].ownedItems = nextOwned;
    U[uid][propKey] = nextActive;

    try {
      await updateDoc(doc(db, "users", uid), {
        naTokens: nextBal,
        ownedItems: nextOwned,
        [propKey]: nextActive
      });
    } catch (x) {
      try {
        await setDoc(doc(db, "users", uid), {
          naTokens: nextBal,
          ownedItems: nextOwned,
          [propKey]: nextActive
        }, { merge: true });
      } catch (err2) {
        msg.textContent = E(err2);
        return;
      }
    }

    msg.className = "msg ok";
    if (!alreadyOwned) {
      msg.textContent = item.name + " satın alındı ve aktif edildi! (-" + item.price + " NaToken)";
    } else {
      msg.textContent = isCurrentlyActive ? item.name + " kaldırıldı." : item.name + " aktif edildi.";
    }
    render(true);
  }

  const cos = getCos();
  const prevFontId = (shopPreviewItem && shopPreviewItem.kind === "font") ? shopPreviewItem.item.id : cos.activeFont;
  const prevBadgeId = (shopPreviewItem && shopPreviewItem.kind === "badge") ? shopPreviewItem.item.id : cos.activeBadge;
  const prevColorId = (shopPreviewItem && shopPreviewItem.kind === "color") ? shopPreviewItem.item.id : cos.activeTextColor;

  const prevFontCls = getFontClass(prevFontId);
  const prevBadgeLbl = getBadgeLabel(prevBadgeId);
  const prevColorCls = getTextColorClass(prevColorId);

  const headCard = h(
    "div",
    { class: "card w" },
    h("h2", {}, "NaToken Shop (" + SHOP_FONTS.length + " Font Çeşidi)"),
    h("div", { style: "font-size:16px;font-weight:700;color:var(--head)" }, "Mevcut Bakiye: " + getBal() + " NaToken • Sahip Olunan: " + cos.owned.length + " Eşya"),
    h("div", { class: "note" }, "Pano veya topluluklarda mesaj yazdıkça otomatik +" + MESSAGE_TOKEN_REWARD + " NaToken kazanırsın."),
    h(
      "div",
      { class: "shop-chips" },
      h("button", { type: "button", class: "btn pri", style: "margin:0", on: { click: claimQuickBonus } }, "+25 NaToken Bonus Al"),
      h("button", { type: "button", class: "btn", style: "margin:0", on: { click: unequipAll } }, "Aktifleri Sıfırla"),
      shopPreviewItem
        ? h("button", {
          type: "button",
          class: "btn",
          style: "margin:0",
          on: { click: () => { shopPreviewItem = null; render(true); } }
        }, "Önizlemeyi Mevcut Haline Döndür")
        : null
    ),
    h(
      "div",
      { class: "shop-preview-post" },
      h("div", { class: "note", style: "margin-bottom:4px" }, shopPreviewItem ? "Canlı Önizleme (" + shopPreviewItem.item.name + " test ediliyor):" : "Canlı Gönderi & İsim Önizlemesi:"),
      h(
        "div",
        { class: "meta" },
        avEl(uid, 22),
        h("span", { class: "n" + (prevFontCls ? " " + prevFontCls : "") }, uname(uid)),
        prevBadgeLbl ? h("span", { class: "badge ntk", style: "margin-left:0" }, prevBadgeLbl) : null,
        h("span", { class: "note" }, "• şimdi")
      ),
      h("div", { class: "body" + (prevColorCls ? " " + prevColorCls : ""), style: "margin-top:6px" }, "NAPPAG panolarında ve topluluklarda böyle görüneceksin.")
    ),
    h(
      "div",
      { class: "bar", style: "margin-bottom:0" },
      ...[
        ["all", "Tümü"],
        ["font", "Fontlar (30)"],
        ["badge", "Rozetler"],
        ["color", "Yazı Renkleri"]
      ].map(([cid, label]) => h(
        "button",
        {
          type: "button",
          class: "btn" + (shopCat === cid ? " pri" : ""),
          style: "margin:0",
          on: { click: () => { shopCat = cid; render(true); } }
        },
        label
      )),
      h("input", {
        type: "text",
        placeholder: "Font, rozet veya renk ara…",
        "aria-label": "Eşya ara",
        value: shopSearch,
        on: {
          input: e => {
            shopSearch = e.target.value;
            render(true);
          }
        }
      })
    ),
    msg
  );

  function buildSection(title, list, kind, renderPreview) {
    if (shopCat !== "all" && shopCat !== kind) return null;
    const needle = shopSearch.trim().toLowerCase();
    const filtered = needle
      ? list.filter(item =>
        item.name.toLowerCase().includes(needle)
        || (item.label && item.label.toLowerCase().includes(needle))
        || (item.preview && item.preview.toLowerCase().includes(needle))
        || (item.sample && item.sample.toLowerCase().includes(needle))
      )
      : list;
    if (!filtered.length) return null;

    const currentCos = getCos();
    const sec = h("div", { class: "card w" }, h("h2", {}, title));
    const grid = h("div", { class: "shop-grid" });
    const propKey = kind === "font" ? "activeFont" : (kind === "badge" ? "activeBadge" : "activeTextColor");

    filtered.forEach(item => {
      const owned = currentCos.owned.includes(item.id);
      const active = currentCos[propKey] === item.id;
      const btnText = !owned
        ? "Satın Al (" + item.price + " NaToken)"
        : (active ? "Kaldır (Aktif)" : "Kullan");

      grid.append(
        h(
          "div",
          { class: "shop-item" + (active ? " active-item" : "") },
          h(
            "div",
            {},
            h("div", { style: "font-weight:700" }, item.name, active ? h("span", { class: "badge adm" }, "AKTİF") : null),
            renderPreview(item),
            h("div", { class: "note" }, owned ? "Satın alındı" : "Fiyat: " + item.price + " NaToken")
          ),
          h(
            "div",
            { style: "display:flex;flex-wrap:wrap;gap:6px;align-items:center" },
            h("button", {
              type: "button",
              class: "btn",
              style: "margin:0",
              on: {
                click: () => {
                  shopPreviewItem = { kind, item };
                  render(true);
                }
              }
            }, "Önizle"),
            h("button", {
              type: "button",
              class: "btn" + (!owned || active ? " pri" : ""),
              style: "margin:0",
              on: { click: () => buyOrEquip(item, kind) }
            }, btnText)
          )
        )
      );
    });

    sec.append(grid);
    return sec;
  }

  const fontSec = buildSection("Özel İsim Fontları (30 Çeşit)", SHOP_FONTS, "font", item =>
    h("div", { class: item.cls, style: "margin:6px 0;font-size:16px;color:var(--name)" }, item.preview)
  );

  const badgeSec = buildSection("Özel Rozetler", SHOP_BADGES, "badge", item =>
    h("div", { style: "margin:6px 0" }, h("span", { class: "badge ntk", style: "margin-left:0" }, item.label))
  );

  const colorSec = buildSection("Özel Yazı (Text) Renkleri", SHOP_COLORS, "color", item =>
    h("div", { class: item.cls, style: "margin:6px 0;font-weight:700" }, item.sample)
  );

  main.append(headCard, fontSec, badgeSec, colorSec);
}

// ---------- gönderi formu
function postForm(label, subj, onSend) {
  const sub = h("input", { type: "text", maxlength: "80" });
  const txt = h("textarea", { maxlength: "3000" });
  const file = h("input", { type: "file", accept: "image/*" });
  const vfile = h("input", { type: "file", accept: "video/mp4,video/webm,video/ogg,video/*" });
  const vurl = h("input", { type: "url", placeholder: "İsteğe bağlı video veya YouTube/Vimeo bağlantısı" });
  const err = h("div", { class: "msg" });

  const btn = h("button", {
    type: "button",
    class: "btn pri",
    on: {
      click: async () => {
        const b = txt.value.trim();
        const rawVurl = vurl.value.trim();
        err.className = "msg";

        let vid = null;
        if (vfile.files && vfile.files[0]) {
          try {
            vid = await readVideoFile(vfile.files[0]);
          } catch (x) {
            err.textContent = x && x.message === "too_large"
              ? "Video dosyası çok büyük (~2.4 MB altı kısa video seç veya video bağlantısı yapıştır)."
              : "Video dosyası okunamadı.";
            return;
          }
        } else if (rawVurl) {
          const parsed = parseEmbedUrl(rawVurl);
          if (!parsed) {
            err.textContent = "Geçerli bir http/https video veya YouTube/Vimeo bağlantısı gir.";
            return;
          }
          vid = parsed.src;
        }

        if (!b && !(file.files && file.files[0]) && !vid) {
          err.textContent = "Bir şey yaz, resim veya video ekle.";
          return;
        }

        btn.disabled = true;
        err.textContent = "";
        let img = null;
        try {
          if (file.files && file.files[0]) img = await shrink(file.files[0], 900, false, 0.7);
        } catch (x) {
          err.textContent = "Resim okunamadı.";
          btn.disabled = false;
          return;
        }
        try {
          await onSend({ subject: sub.value.trim(), body: b, img, vid });
          await rewardMessageNaTokens(MESSAGE_TOKEN_REWARD);
          txt.value = "";
          sub.value = "";
          file.value = "";
          vfile.value = "";
          vurl.value = "";
        } catch (x) {
          err.textContent = E(x);
        }
        btn.disabled = false;
      }
    }
  }, label);

  const f = h(
    "div",
    { class: "form" },
    subj ? [h("b", {}, "Konu"), sub] : null,
    h("b", {}, "Yorum"), txt,
    h("b", {}, "Resim"), file,
    h("b", {}, "Video"), h("div", {}, vfile, h("div", { style: "margin-top:4px" }, vurl), h("div", { class: "note" }, "Doğrudan yüklemede ~2.4 MB sınırı vardır; daha uzun videolar için bağlantı yapıştır.")),
    h("span"),
    h("div", {}, btn, err)
  );
  f.txt = txt;
  return f;
}

function postEl(id, p, isOp, onNo, opts = {}) {
  const canDelete = p.uid === S.u.uid || isCurrentAdmin();
  const likes = Array.isArray(p.likes) ? p.likes : [];
  const shortId = id.slice(-6).toLowerCase();
  const colName = opts.collectionName || "posts";
  const threadViewName = opts.threadView || "thread";
  const backViewName = opts.backView || "feed";
  const backArg = opts.backArg || null;

  return h(
    "div",
    { class: "post" + (isOp ? "" : " r"), "data-shortid": shortId },
    h(
      "div",
      { class: "meta" },
      avEl(p.uid, 20), " ",
      p.subject ? [h("span", { class: "s" }, p.subject), " "] : null,
      ulink(p.uid), " ",
      isAdminUid(p.uid) ? h("span", { class: "badge adm" }, "ADMIN") : null, " ",
      tm(p.t), " ",
      h("span", { class: "no", on: { click: () => onNo && onNo(id) } }, "No." + id.slice(-6))
    ),
    p.img ? h("img", { class: "pimg", src: p.img, alt: "Ek resim" }) : null,
    p.vid ? videoEl(p.vid) : null,
    body(p.body, p.uid),
    isOp
      ? h(
        "div",
        { class: "acts" },
        h("button", {
          type: "button",
          class: "lk",
          on: {
            click: async () => {
              try {
                await updateDoc(doc(db, colName, id), {
                  likes: likes.includes(S.u.uid) ? arrayRemove(S.u.uid) : arrayUnion(S.u.uid)
                });
              } catch (e) {}
            }
          }
        }, (likes.includes(S.u.uid) ? "♥ " : "♡ ") + likes.length),
        " ",
        h("a", { on: { click: () => go(threadViewName, id, backArg) } }, "[" + (p.rc || 0) + " yanıt]"),
        canDelete
          ? [
            " ",
            h("button", {
              type: "button",
              class: "lk",
              on: {
                click: async () => {
                  if (confirm("Bu konu silinsin mi?")) {
                    try {
                      await deleteDoc(doc(db, colName, id));
                      if (S.view === threadViewName) go(backViewName, backArg);
                    } catch (e) {}
                  }
                }
              }
            }, "[sil]")
          ]
          : null
      )
      : null
  );
}

// ---------- akış
function feedView(main) {
  const list = h("div");
  const info = h("p", { class: "note" }, "Konular yükleniyor…");
  const tabs = h(
    "div",
    { class: "top", style: "border:0;background:none;padding:0 0 8px" },
    ...BOARDS.map(b => h(
      "a",
      { class: S.board === b[0] ? "on" : "", on: { click: () => { S.board = b[0]; render(); } } },
      "/" + b[0] + "/ " + b[1]
    )),
    h("span", { class: "sp" }),
    shopQuickBtn("margin-right:6px;"),
    h("button", {
      type: "button",
      class: "btn pri",
      style: "margin:0",
      on: { click: () => openShortsMode(shortsPlaylist[0] && shortsPlaylist[0].src) }
    }, "Shorts Kaydırma Modu")
  );

  const form = postForm("Konu aç", true, async d => {
    const t = Date.now();
    await addDoc(collection(db, "posts"), {
      b: S.board,
      uid: S.u.uid,
      subject: d.subject,
      body: d.body,
      img: d.img,
      vid: d.vid || null,
      likes: [],
      rc: 0,
      t,
      bump: t
    });
  });

  const search = h("input", {
    type: "text",
    placeholder: "Konu, yazar veya içerik ara…",
    "aria-label": "Konu ara",
    value: S.q,
    on: { input: e => { S.q = e.target.value; draw(); } }
  });

  const clearBtn = h("button", {
    type: "button",
    class: "btn",
    style: "margin:0",
    on: { click: () => { S.q = ""; search.value = ""; draw(); } }
  }, "Temizle");

  let allRows = [];
  function draw() {
    const needle = S.q.trim().toLowerCase();
    const rows = needle
      ? allRows.filter(([id, p]) => {
        const author = uname(p.uid).toLowerCase();
        return (p.subject || "").toLowerCase().includes(needle)
          || (p.body || "").toLowerCase().includes(needle)
          || author.includes(needle)
          || id.toLowerCase().includes(needle);
      })
      : allRows;

    shortsPlaylist = rows
      .filter(([, p]) => !!p.vid)
      .map(([id, p]) => ({
        id,
        src: p.vid,
        title: p.subject || ("No." + id.slice(-6)),
        body: p.body || "",
        uid: p.uid
      }));

    list.textContent = "";
    if (!allRows.length) {
      info.textContent = "Bu panoda henüz konu yok. İlk konuyu sen aç.";
      return;
    }
    info.textContent = needle ? rows.length + " sonuç bulundu" : "";
    rows.forEach(r => list.append(postEl(r[0], r[1], true)));
  }

  main.append(tabs, form, h("div", { class: "bar" }, search, clearBtn), info, list);
  S.subs.push(onSnapshot(query(collection(db, "posts"), where("b", "==", S.board), limit(100)), q => {
    allRows = q.docs.map(d => [d.id, d.data()]).sort((a, b) => (b[1].bump || 0) - (a[1].bump || 0));
    draw();
  }, x => {
    info.textContent = E(x);
  }));
}

function threadView(main) {
  const id = S.arg;
  const list = h("div");
  const op = h("div");

  const form = postForm("Yanıtla", false, async d => {
    const t = Date.now();
    await addDoc(collection(db, "posts", id, "replies"), { uid: S.u.uid, body: d.body, img: d.img, vid: d.vid || null, t });
    await updateDoc(doc(db, "posts", id), { rc: increment(1), bump: t });
  });

  main.append(h("a", { on: { click: () => go("feed") } }, "[Panoya dön]"), form, op, list);

  S.subs.push(onSnapshot(doc(db, "posts", id), s => {
    op.textContent = "";
    if (!s.exists()) {
      op.append(h("p", { class: "note" }, "Bu konu silinmiş."));
      return;
    }
    const opData = s.data();
    if (opData.vid) {
      shortsPlaylist = [{ id, src: opData.vid, title: opData.subject || ("No." + id.slice(-6)), body: opData.body || "", uid: opData.uid }];
    }
    op.append(postEl(id, opData, true, () => {
      form.txt.value += ">>" + id.slice(-6) + "\n";
      form.txt.focus();
    }));
  }));

  S.subs.push(onSnapshot(query(collection(db, "posts", id, "replies"), orderBy("t", "asc"), limit(500)), q => {
    list.textContent = "";
    q.docs.forEach(d => {
      const p = d.data();
      const el = postEl(d.id, p, false, () => {
        form.txt.value += ">>" + d.id.slice(-6) + "\n";
        form.txt.focus();
      });
      if (p.uid === S.u.uid || isCurrentAdmin()) {
        el.append(h("button", {
          type: "button",
          class: "lk",
          on: {
            click: async () => {
              if (confirm("Yanıt silinsin mi?")) {
                try {
                  await deleteDoc(doc(db, "posts", id, "replies", d.id));
                  await updateDoc(doc(db, "posts", id), { rc: increment(-1) });
                } catch (e) {}
              }
            }
          }
        }, "[sil]"));
      }
      list.append(el);
    });
  }));
}

// ---------- topluluklar (X / Twitter benzeri)
function communitiesView(main) {
  const err = h("div", { class: "msg" });
  const createCard = h("div", { class: "card w" }, h("h2", {}, "Yeni Topluluk Oluştur"));

  const cname = h("input", { type: "text", maxlength: "40", placeholder: "Örn: Yazılım & Teknoloji" });
  const cdesc = h("textarea", { maxlength: "240", placeholder: "Topluluğun amacı ne?", style: "min-height:58px" });
  const crules = h("textarea", { maxlength: "400", placeholder: "Topluluk kuralları (isteğe bağlı)", style: "min-height:58px" });
  const ctype = h(
    "select",
    {},
    h("option", { value: "open" }, "Herkese Açık (anında katılınabilir)"),
    h("option", { value: "private" }, "Onaylı (katılım isteği gerekir)")
  );

  const cbtn = h("button", {
    type: "button",
    class: "btn pri",
    on: {
      click: async () => {
        err.className = "msg";
        const title = cname.value.trim();
        const desc = cdesc.value.trim();
        const rules = crules.value.trim();
        if (title.length < 3) {
          err.textContent = "Topluluk adı en az 3 karakter olmalı.";
          return;
        }
        cbtn.disabled = true;
        try {
          const t = Date.now();
          const ref = await addDoc(collection(db, "communities"), {
            name: title,
            desc,
            rules,
            isPrivate: ctype.value === "private",
            owner: S.u.uid,
            members: [S.u.uid],
            pending: [],
            t
          });
          cname.value = "";
          cdesc.value = "";
          crules.value = "";
          go("community", ref.id);
        } catch (x) {
          err.textContent = E(x);
          cbtn.disabled = false;
        }
      }
    }
  }, "Topluluk oluştur");

  createCard.append(
    h("label", {}, "Topluluk adı"), cname,
    h("label", {}, "Açıklama"), cdesc,
    h("label", {}, "Katılım türü"), ctype,
    h("label", {}, "Kurallar"), crules,
    cbtn,
    err
  );

  const search = h("input", {
    type: "text",
    placeholder: "Topluluk ara…",
    "aria-label": "Topluluk ara",
    value: S.q,
    on: { input: e => { S.q = e.target.value; drawList(); } }
  });

  const listCard = h("div", { class: "card w" }, h("h2", {}, "Topluluklar"), search);
  const box = h("div");

  function drawList() {
    box.textContent = "";
    const needle = S.q.trim().toLowerCase();
    const items = Object.entries(C)
      .filter(([id, c]) => {
        if (!needle) return true;
        return (c.name || "").toLowerCase().includes(needle)
          || (c.desc || "").toLowerCase().includes(needle);
      })
      .sort((a, b) => ((b[1].members || []).length - (a[1].members || []).length) || ((b[1].t || 0) - (a[1].t || 0)));

    if (!items.length) {
      box.append(h("p", { class: "note" }, "Henüz topluluk yok. İlk topluluğu sen kur."));
      return;
    }

    items.forEach(([id, c]) => {
      const members = Array.isArray(c.members) ? c.members : [];
      const pending = Array.isArray(c.pending) ? c.pending : [];
      const isMem = members.includes(S.u.uid);
      const isPend = pending.includes(S.u.uid);

      const actionBtn = isMem
        ? h("button", {
          type: "button",
          class: "btn",
          style: "margin:6px 6px 0 0",
          on: { click: () => go("community", id) }
        }, "Topluluğa gir")
        : c.isPrivate
          ? h("button", {
            type: "button",
            class: "btn pri",
            style: "margin:6px 6px 0 0",
            disabled: isPend,
            on: {
              click: async () => {
                try {
                  await updateDoc(doc(db, "communities", id), { pending: arrayUnion(S.u.uid) });
                } catch (x) {
                  err.textContent = E(x);
                }
              }
            }
          }, isPend ? "İstek gönderildi" : "Katılma isteği gönder")
          : h("button", {
            type: "button",
            class: "btn pri",
            style: "margin:6px 6px 0 0",
            on: {
              click: async () => {
                try {
                  await updateDoc(doc(db, "communities", id), { members: arrayUnion(S.u.uid) });
                  go("community", id);
                } catch (x) {
                  err.textContent = E(x);
                }
              }
            }
          }, "Katıl");

      box.append(
        h(
          "div",
          { class: "cbox" },
          h(
            "div",
            {},
            h("a", { class: "s", style: "font-size:15px", on: { click: () => go("community", id) } }, c.name),
            h("span", { class: "badge" }, c.isPrivate ? "Onaylı" : "Açık"),
            h("span", { class: "badge" }, members.length + " üye")
          ),
          c.desc ? h("p", { style: "margin:5px 0" }, c.desc) : null,
          h("div", { class: "note" }, "Kurucu: ", ulink(c.owner)),
          actionBtn
        )
      );
    });
  }

  drawList();
  listCard.append(box);
  main.append(createCard, listCard);
}

function communityView(main) {
  const cid = S.arg;
  const c = C[cid];
  if (!c) {
    main.append(
      h("a", { on: { click: () => go("communities") } }, "[Tüm topluluklara dön]"),
      h("p", { class: "note" }, "Topluluk bulunamadı veya silinmiş.")
    );
    return;
  }
  const members = Array.isArray(c.members) ? c.members : [];
  const pending = Array.isArray(c.pending) ? c.pending : [];
  const isOwner = c.owner === S.u.uid || isCurrentAdmin();
  const isMem = members.includes(S.u.uid);
  const isPend = pending.includes(S.u.uid);
  const err = h("div", { class: "msg" });

  const headerCard = h(
    "div",
    { class: "card w" },
    h("h2", {}, c.name),
    h(
      "div",
      {},
      h("span", { class: "badge" }, c.isPrivate ? "Onaylı Topluluk" : "Açık Topluluk"),
      h("span", { class: "badge" }, members.length + " üye"),
      " • Kurucu: ",
      ulink(c.owner),
      " ",
      shopQuickBtn("margin-left:8px;")
    ),
    c.desc ? h("p", { style: "margin:8px 0 4px" }, c.desc) : null,
    c.rules ? h("div", { class: "cbox" }, h("b", {}, "Topluluk Kuralları"), body(c.rules, c.owner)) : null,
    h(
      "div",
      { style: "margin-top:8px" },
      !isMem && !c.isPrivate
        ? h("button", {
          type: "button",
          class: "btn pri",
          on: {
            click: async () => {
              try { await updateDoc(doc(db, "communities", cid), { members: arrayUnion(S.u.uid) }); }
              catch (x) { err.textContent = E(x); }
            }
          }
        }, "Topluluğa katıl")
        : null,
      !isMem && c.isPrivate
        ? h("button", {
          type: "button",
          class: "btn pri",
          disabled: isPend,
          on: {
            click: async () => {
              try { await updateDoc(doc(db, "communities", cid), { pending: arrayUnion(S.u.uid) }); }
              catch (x) { err.textContent = E(x); }
            }
          }
        }, isPend ? "İstek gönderildi" : "Katılma isteği gönder")
        : null,
      isMem && c.owner !== S.u.uid
        ? h("button", {
          type: "button",
          class: "btn",
          on: {
            click: async () => {
              try { await updateDoc(doc(db, "communities", cid), { members: arrayRemove(S.u.uid) }); }
              catch (x) { err.textContent = E(x); }
            }
          }
        }, "Topluluktan ayrıl")
        : null,
      isOwner
        ? h("button", {
          type: "button",
          class: "btn",
          on: {
            click: async () => {
              if (confirm("Bu topluluk silinsin mi?")) {
                try {
                  await deleteDoc(doc(db, "communities", cid));
                  go("communities");
                } catch (x) { err.textContent = E(x); }
              }
            }
          }
        }, "Topluluğu sil")
        : null
    ),
    err
  );

  if (isOwner && pending.length) {
    const reqBox = h("div", { class: "cbox" }, h("b", {}, "Katılım İstekleri (" + pending.length + ")"));
    pending.forEach(uid => {
      reqBox.append(
        h(
          "div",
          { style: "margin:6px 0" },
          avEl(uid, 20), " ", ulink(uid), " ",
          h("button", {
            type: "button",
            class: "btn pri",
            style: "margin:0 4px",
            on: {
              click: async () => {
                await updateDoc(doc(db, "communities", cid), {
                  pending: arrayRemove(uid),
                  members: arrayUnion(uid)
                });
              }
            }
          }, "Onayla"),
          h("button", {
            type: "button",
            class: "btn",
            style: "margin:0",
            on: {
              click: async () => {
                await updateDoc(doc(db, "communities", cid), {
                  pending: arrayRemove(uid)
                });
              }
            }
          }, "Reddet")
        )
      );
    });
    headerCard.append(reqBox);
  }

  const memBox = h("div", { class: "cbox" }, h("b", {}, "Üyeler"));
  members.forEach(uid => {
    memBox.append(h("span", { style: "margin-right:10px;display:inline-block" }, avEl(uid, 18), " ", ulink(uid)));
  });
  headerCard.append(memBox);

  const list = h("div");
  const info = h("p", { class: "note" }, "Gönderiler yükleniyor…");

  main.append(h("a", { on: { click: () => go("communities") } }, "[Tüm topluluklara dön]"), headerCard);

  if (isMem || isCurrentAdmin()) {
    const form = postForm("Toplulukta paylaş", true, async d => {
      const t = Date.now();
      await addDoc(collection(db, "community_posts"), {
        cid,
        uid: S.u.uid,
        subject: d.subject,
        body: d.body,
        img: d.img,
        vid: d.vid || null,
        likes: [],
        rc: 0,
        t,
        bump: t
      });
    });
    main.append(form);
  } else {
    main.append(h("p", { class: "note" }, "Paylaşım yapmak için bu topluluğa katılmalısın."));
  }

  main.append(info, list);

  S.subs.push(onSnapshot(query(collection(db, "community_posts"), where("cid", "==", cid), limit(100)), q => {
    const rows = q.docs.map(d => [d.id, d.data()]).sort((a, b) => (b[1].bump || 0) - (a[1].bump || 0));
    shortsPlaylist = rows
      .filter(([, p]) => !!p.vid)
      .map(([id, p]) => ({
        id,
        src: p.vid,
        title: p.subject || ("No." + id.slice(-6)),
        body: p.body || "",
        uid: p.uid
      }));
    list.textContent = "";
    info.textContent = rows.length ? "" : "Bu toplulukta henüz gönderi yok.";
    rows.forEach(r => list.append(postEl(r[0], r[1], true, null, {
      collectionName: "community_posts",
      threadView: "cthread",
      backView: "community",
      backArg: cid
    })));
  }, x => {
    info.textContent = E(x);
  }));
}

function cThreadView(main) {
  const id = S.arg;
  const cid = S.subArg || null;
  const list = h("div");
  const op = h("div");

  const form = postForm("Yanıtla", false, async d => {
    const t = Date.now();
    await addDoc(collection(db, "community_posts", id, "replies"), { uid: S.u.uid, body: d.body, img: d.img, vid: d.vid || null, t });
    await updateDoc(doc(db, "community_posts", id), { rc: increment(1), bump: t });
  });

  main.append(
    h("a", { on: { click: () => cid ? go("community", cid) : go("communities") } }, "[Topluluğa dön]"),
    form,
    op,
    list
  );

  S.subs.push(onSnapshot(doc(db, "community_posts", id), s => {
    op.textContent = "";
    if (!s.exists()) {
      op.append(h("p", { class: "note" }, "Bu gönderi silinmiş."));
      return;
    }
    const data = s.data();
    if (data.vid) {
      shortsPlaylist = [{ id, src: data.vid, title: data.subject || ("No." + id.slice(-6)), body: data.body || "", uid: data.uid }];
    }
    const targetCid = cid || data.cid;
    op.append(postEl(id, data, true, () => {
      form.txt.value += ">>" + id.slice(-6) + "\n";
      form.txt.focus();
    }, {
      collectionName: "community_posts",
      threadView: "cthread",
      backView: targetCid ? "community" : "communities",
      backArg: targetCid
    }));
  }));

  S.subs.push(onSnapshot(query(collection(db, "community_posts", id, "replies"), orderBy("t", "asc"), limit(500)), q => {
    list.textContent = "";
    q.docs.forEach(d => {
      const p = d.data();
      const el = postEl(d.id, p, false, () => {
        form.txt.value += ">>" + d.id.slice(-6) + "\n";
        form.txt.focus();
      });
      if (p.uid === S.u.uid || isCurrentAdmin()) {
        el.append(h("button", {
          type: "button",
          class: "lk",
          on: {
            click: async () => {
              if (confirm("Yanıt silinsin mi?")) {
                try {
                  await deleteDoc(doc(db, "community_posts", id, "replies", d.id));
                  await updateDoc(doc(db, "community_posts", id), { rc: increment(-1) });
                } catch (e) {}
              }
            }
          }
        }, "[sil]"));
      }
      list.append(el);
    });
  }));
}

// ---------- admin paneli (tek seferde writeBatch)
async function boostFollowers(targetUid, count) {
  if (!isCurrentAdmin()) {
    throw { code: "permission-denied" };
  }
  const safeCount = Math.max(1, Math.min(500, Math.floor(Number(count) || 1)));
  const now = Date.now();
  const batch = writeBatch(db);
  const items = [];

  for (let i = 0; i < safeCount; i++) {
    const token = now.toString(36) + "_" + i + "_" + Math.random().toString(36).slice(2, 6);
    const fid = "boost_" + targetUid + "_" + token;
    const fakeFollower = "bot_" + token;
    const payload = { a: fakeFollower, b: targetUid, t: now + i, boosted: true };
    batch.set(doc(db, "follows", fid), payload);
    items.push([fid, payload]);
  }

  await T(batch.commit(), 15000);
  items.forEach(([fid, payload]) => {
    F[fid] = payload;
  });
  return items.length;
}

async function clearBoostedFollowers(targetUid) {
  if (!isCurrentAdmin()) {
    throw { code: "permission-denied" };
  }
  const prefix = "boost_" + targetUid + "_";
  const keys = Object.keys(F).filter(
    k => k.startsWith(prefix) || (F[k] && F[k].b === targetUid && F[k].boosted === true)
  );
  if (!keys.length) return 0;

  const batch = writeBatch(db);
  keys.forEach(k => {
    batch.delete(doc(db, "follows", k));
  });

  await T(batch.commit(), 15000);
  keys.forEach(k => {
    delete F[k];
  });
  return keys.length;
}

function adminView(main) {
  if (!isCurrentAdmin()) {
    main.append(
      h("div", { class: "card w" }, h("h2", {}, "Erişim Engellendi"), h("p", { class: "msg" }, "Bu panel yalnızca NAPPAG admin hesabına açıktır."))
    );
    return;
  }

  const msg = h("div", { class: "msg", role: "status" });
  const statUsers = h("b", {}, String(Object.keys(U).length));
  const statComms = h("b", {}, String(Object.keys(C).length));
  const statPosts = h("b", {}, "0");
  const statCPosts = h("b", {}, "0");

  const statsCard = h(
    "div",
    { class: "card w" },
    h("h2", {}, "NAPPAG Admin Paneli — Genel Durum"),
    h(
      "div",
      { class: "stats" },
      h("div", { class: "stat" }, statUsers, h("span", { class: "note" }, "Toplam Üye")),
      h("div", { class: "stat" }, statComms, h("span", { class: "note" }, "Topluluk")),
      h("div", { class: "stat" }, statPosts, h("span", { class: "note" }, "Pano Konusu")),
      h("div", { class: "stat" }, statCPosts, h("span", { class: "note" }, "Topluluk Gönderisi"))
    ),
    msg
  );

  // Üye yönetimi
  const uFilter = h("input", {
    type: "text",
    placeholder: "Üye adı veya rol ara…",
    "aria-label": "Üye ara",
    style: "max-width:260px;margin-bottom:8px"
  });
  const uBox = h("div");
  const usersCard = h("div", { class: "card w" }, h("h2", {}, "Üye, Takipçi ve Yetki Yönetimi"), uFilter, uBox);

  function drawAdminUsers() {
    uBox.textContent = "";
    const needle = uFilter.value.trim().toLowerCase();
    Object.entries(U)
      .filter(([uid, prof]) => {
        if (!needle) return true;
        return (prof.name || "").toLowerCase().includes(needle)
          || (prof.role || "").toLowerCase().includes(needle)
          || uid.toLowerCase().includes(needle);
      })
      .sort((a, b) => (a[1].name || "").localeCompare(b[1].name || ""))
      .forEach(([uid, prof]) => {
        const adm = isAdminUid(uid);
        const banned = prof.banned === true;
        const isPrimaryNappag = String(prof.lower || prof.name || "").toLowerCase() === "nappag";
        const [fCount] = cnt(uid);
        const boostCountInp = h("input", {
          type: "number",
          min: "1",
          max: "500",
          value: "10",
          "aria-label": "Takipçi adedi",
          style: "width:82px;display:inline-block;margin-right:6px"
        });

        uBox.append(
          h(
            "div",
            { class: "cbox" },
            avEl(uid, 20), " ", ulink(uid), " ",
            adm ? h("span", { class: "badge adm" }, "ADMIN") : h("span", { class: "badge" }, "ÜYE"),
            h("span", { class: "badge ntk" }, getNaTokens(uid) + " NaToken"),
            h("span", { class: "badge" }, fCount + " takipçi"),
            banned ? h("span", { class: "badge adm" }, "ASKIDA") : null,
            h(
              "div",
              { style: "margin-top:6px;display:flex;flex-wrap:wrap;align-items:center;gap:4px" },
              boostCountInp,
              h("button", {
                type: "button",
                class: "btn pri",
                style: "margin:0 4px 0 0",
                on: {
                  click: async () => {
                    try {
                      const added = await boostFollowers(uid, boostCountInp.value);
                      msg.className = "msg ok";
                      msg.textContent = (prof.name || uid) + " hesabına tek seferde +" + added + " takipçi basıldı.";
                      render(true);
                    } catch (x) {
                      msg.className = "msg";
                      msg.textContent = E(x);
                    }
                  }
                }
              }, "Takipçi Bas"),
              h("button", {
                type: "button",
                class: "btn",
                style: "margin:0 4px 0 0",
                on: {
                  click: async () => {
                    try {
                      const removed = await clearBoostedFollowers(uid);
                      msg.className = "msg ok";
                      msg.textContent = (prof.name || uid) + " için " + removed + " basılan takipçi temizlendi.";
                      render(true);
                    } catch (x) {
                      msg.className = "msg";
                      msg.textContent = E(x);
                    }
                  }
                }
              }, "Basılanları Temizle"),
              !isPrimaryNappag
                ? h("button", {
                  type: "button",
                  class: "btn",
                  style: "margin:0 4px 0 0",
                  on: {
                    click: async () => {
                      try {
                        await updateDoc(doc(db, "users", uid), {
                          role: adm ? "user" : "admin",
                          isAdmin: !adm
                        });
                        msg.className = "msg ok";
                        msg.textContent = (prof.name || uid) + (adm ? " admin yetkisi alındı." : " admin yapıldı.");
                      } catch (x) {
                        msg.className = "msg";
                        msg.textContent = E(x);
                      }
                    }
                  }
                }, adm ? "Adminliği Al" : "Admin Yap")
                : null,
              !isPrimaryNappag
                ? h("button", {
                  type: "button",
                  class: "btn",
                  style: "margin:0",
                  on: {
                    click: async () => {
                      try {
                        await updateDoc(doc(db, "users", uid), { banned: !banned });
                        msg.className = "msg ok";
                        msg.textContent = (prof.name || uid) + (banned ? " askı kaldırıldı." : " hesap askıya alındı.");
                      } catch (x) {
                        msg.className = "msg";
                        msg.textContent = E(x);
                      }
                    }
                  }
                }, banned ? "Askıyı Kaldır" : "Askıya Al")
                : null
            )
          )
        );
      });
  }

  uFilter.addEventListener("input", drawAdminUsers);
  drawAdminUsers();

  // Topluluk moderasyonu
  const cBox = h("div");
  const commsCard = h("div", { class: "card w" }, h("h2", {}, "Topluluk Moderasyonu"), cBox);

  function drawAdminComms() {
    cBox.textContent = "";
    const entries = Object.entries(C);
    if (!entries.length) {
      cBox.append(h("p", { class: "note" }, "Topluluk bulunmuyor."));
      return;
    }
    entries.forEach(([cid, c]) => {
      cBox.append(
        h(
          "div",
          { class: "cbox" },
          h("b", {}, c.name),
          h("span", { class: "badge" }, ((c.members || []).length) + " üye"),
          h("div", { class: "note" }, "Kurucu: ", ulink(c.owner)),
          h("button", {
            type: "button",
            class: "btn",
            style: "margin:4px 6px 0 0",
            on: { click: () => go("community", cid) }
          }, "Aç"),
          h("button", {
            type: "button",
            class: "btn",
            style: "margin:4px 0 0",
            on: {
              click: async () => {
                if (confirm("'" + c.name + "' topluluğu silinsin mi?")) {
                  try {
                    await deleteDoc(doc(db, "communities", cid));
                    msg.className = "msg ok";
                    msg.textContent = "Topluluk silindi.";
                  } catch (x) {
                    msg.className = "msg";
                    msg.textContent = E(x);
                  }
                }
              }
            }
          }, "Sil")
        )
      );
    });
  }

  drawAdminComms();

  // Son pano konuları moderasyonu
  const pBox = h("div");
  const postsCard = h("div", { class: "card w" }, h("h2", {}, "Son Pano Konuları (Moderasyon)"), pBox);

  // Son topluluk gönderileri moderasyonu
  const cpBox = h("div");
  const cpostsCard = h("div", { class: "card w" }, h("h2", {}, "Son Topluluk Gönderileri (Moderasyon)"), cpBox);

  main.append(statsCard, usersCard, commsCard, postsCard, cpostsCard);

  S.subs.push(onSnapshot(query(collection(db, "posts"), limit(100)), q => {
    statPosts.textContent = String(q.size);
    pBox.textContent = "";
    const rows = q.docs.map(d => [d.id, d.data()]).sort((a, b) => (b[1].t || 0) - (a[1].t || 0)).slice(0, 25);
    if (!rows.length) {
      pBox.append(h("p", { class: "note" }, "Pano konusu yok."));
      return;
    }
    rows.forEach(([id, p]) => {
      pBox.append(
        h(
          "div",
          { class: "cbox" },
          h("span", { class: "badge" }, "/" + (p.b || "n") + "/"), " ",
          p.subject ? h("b", { class: "s" }, p.subject + " — ") : null,
          h("span", {}, (p.body || "").slice(0, 120) || (p.vid ? "[Video]" : "[Resim]")),
          h("div", { class: "note" }, "Yazar: ", ulink(p.uid), " • ", tm(p.t || 0)),
          h("button", {
            type: "button",
            class: "btn",
            style: "margin:4px 6px 0 0",
            on: { click: () => go("thread", id) }
          }, "Konuya Git"),
          h("button", {
            type: "button",
            class: "btn",
            style: "margin:4px 0 0",
            on: {
              click: async () => {
                if (confirm("Bu pano konusu silinsin mi?")) {
                  try {
                    await deleteDoc(doc(db, "posts", id));
                    msg.className = "msg ok";
                    msg.textContent = "Pano konusu silindi.";
                  } catch (x) {
                    msg.className = "msg";
                    msg.textContent = E(x);
                  }
                }
              }
            }
          }, "Sil")
        )
      );
    });
  }, x => {
    pBox.textContent = E(x);
  }));

  S.subs.push(onSnapshot(query(collection(db, "community_posts"), limit(100)), q => {
    statCPosts.textContent = String(q.size);
    cpBox.textContent = "";
    const rows = q.docs.map(d => [d.id, d.data()]).sort((a, b) => (b[1].t || 0) - (a[1].t || 0)).slice(0, 25);
    if (!rows.length) {
      cpBox.append(h("p", { class: "note" }, "Topluluk gönderisi yok."));
      return;
    }
    rows.forEach(([id, p]) => {
      const comm = C[p.cid];
      cpBox.append(
        h(
          "div",
          { class: "cbox" },
          h("span", { class: "badge" }, comm ? comm.name : "Topluluk"), " ",
          p.subject ? h("b", { class: "s" }, p.subject + " — ") : null,
          h("span", {}, (p.body || "").slice(0, 120) || (p.vid ? "[Video]" : "[Resim]")),
          h("div", { class: "note" }, "Yazar: ", ulink(p.uid), " • ", tm(p.t || 0)),
          h("button", {
            type: "button",
            class: "btn",
            style: "margin:4px 6px 0 0",
            on: { click: () => go("cthread", id, p.cid || null) }
          }, "Gönderiye Git"),
          h("button", {
            type: "button",
            class: "btn",
            style: "margin:4px 0 0",
            on: {
              click: async () => {
                if (confirm("Bu topluluk gönderisi silinsin mi?")) {
                  try {
                    await deleteDoc(doc(db, "community_posts", id));
                    msg.className = "msg ok";
                    msg.textContent = "Topluluk gönderisi silindi.";
                  } catch (x) {
                    msg.className = "msg";
                    msg.textContent = E(x);
                  }
                }
              }
            }
          }, "Sil")
        )
      );
    });
  }, x => {
    cpBox.textContent = E(x);
  }));
}

// ---------- profil ve takip
const cnt = uid => {
  let a = 0, b = 0;
  for (const k in F) {
    if (F[k].b === uid) a++;
    if (F[k].a === uid) b++;
  }
  return [a, b];
};

async function toggleF(b) {
  const id = S.u.uid + "_" + b;
  const r = doc(db, "follows", id);
  if (F[id]) {
    delete F[id];
    await deleteDoc(r);
  } else {
    F[id] = { a: S.u.uid, b };
    await setDoc(r, { a: S.u.uid, b, t: Date.now() });
  }
}

function followBtn(uid) {
  const b = h("button", {
    type: "button",
    class: "btn",
    on: {
      click: async () => {
        b.disabled = true;
        try { await toggleF(uid); } catch (x) {}
        render(true);
      }
    }
  }, F[S.u.uid + "_" + uid] ? "Takibi bırak" : "Takip et");
  return b;
}

function profileView(main) {
  const uid = S.arg || S.u.uid;
  const u = U[uid];
  if (!u) {
    main.append(h("p", { class: "note" }, "Profil bulunamadı."));
    return;
  }
  const c = cnt(uid);
  const me = uid === S.u.uid;
  const msg = h("div", { class: "msg", role: "status" });

  const card = h(
    "div",
    { class: "card w" },
    h("h2", {}, me ? "Profilim" : "Profil"),
    h(
      "div",
      { class: "row" },
      avEl(uid, 96),
      h(
        "div",
        {},
        h("b", { class: "meta" }, h("span", { class: "n" }, u.name)),
        isAdminUid(uid) ? [" ", h("span", { class: "badge adm" }, "ADMIN")] : null,
        h("div", {}, getNaTokens(uid) + " NaToken"),
        h("div", {}, c[0] + " takipçi, " + c[1] + " takip"),
        h("p", {}, u.bio || "Henüz bir şey yazılmamış.")
      )
    )
  );

  if (!me) {
    card.append(
      followBtn(uid),
      h("button", { type: "button", class: "btn", on: { click: () => { S.peer = uid; go("dm"); } } }, "Mesaj gönder")
    );
  } else {
    const np = h("input", { type: "file", accept: "image/*", id: "np" });
    const nn = h("input", { type: "text", maxlength: "20", id: "nn" });
    const bio = h("textarea", { maxlength: "200", id: "bio", style: "min-height:55px" });
    nn.value = u.name;
    bio.value = u.bio || "";

    np.onchange = async () => {
      if (!np.files || !np.files[0]) return;
      msg.className = "msg";
      msg.textContent = "Fotoğraf yükleniyor…";
      try {
        await updateDoc(doc(db, "users", uid), { av: await shrink(np.files[0], 160, true, 0.75) });
        msg.className = "msg ok";
        msg.textContent = "Fotoğraf güncellendi.";
      } catch (x) {
        msg.textContent = "Fotoğraf yüklenemedi. Bir resim dosyası seç.";
      }
    };

    card.append(
      h("label", { for: "np" }, "Profil fotoğrafını değiştir"), np,
      h("label", { for: "nn" }, "Kullanıcı adı"), nn,
      h("label", { for: "bio" }, "Hakkında"), bio,
      h("button", {
        type: "button",
        class: "btn pri",
        on: {
          click: async () => {
            msg.className = "msg";
            const n = nn.value.trim();
            const bad = nameErr(n);
            if (bad) {
              msg.textContent = bad;
              return;
            }
            try {
              if (n.toLowerCase() !== u.lower) {
                if ((await getDoc(doc(db, "usernames", n.toLowerCase()))).exists()) {
                  msg.textContent = "Bu kullanıcı adı alınmış.";
                  return;
                }
                await setDoc(doc(db, "usernames", n.toLowerCase()), { uid });
                if (u.lower) await deleteDoc(doc(db, "usernames", u.lower));
              }
              await updateDoc(doc(db, "users", uid), { name: n, lower: n.toLowerCase(), bio: bio.value.trim() });
              await updateProfile(S.u, { displayName: n });
              msg.className = "msg ok";
              msg.textContent = "Kaydedildi.";
            } catch (x) {
              msg.textContent = E(x);
            }
          }
        }
      }, "Kaydet")
    );

    card.append(avatarCatalog(uid, msg));

    if (pwUser(S.u)) {
      const op = h("input", { type: "password", autocomplete: "current-password", id: "op" });
      const npw = h("input", { type: "password", autocomplete: "new-password", id: "npw" });
      card.append(
        h("hr"),
        h("label", { for: "op" }, "Şifreyi değiştir: mevcut şifre"), op,
        h("label", { for: "npw" }, "Yeni şifre (en az 8 karakter)"), npw,
        h("button", {
          type: "button",
          class: "btn",
          on: {
            click: async () => {
              msg.className = "msg";
              if (npw.value.length < 8) {
                msg.textContent = "Yeni şifre en az 8 karakter olmalı.";
                return;
              }
              try {
                await reauthenticateWithCredential(S.u, EmailAuthProvider.credential(S.u.email, op.value));
                await updatePassword(S.u, npw.value);
                op.value = "";
                npw.value = "";
                msg.className = "msg ok";
                msg.textContent = "Şifre güncellendi.";
              } catch (x) {
                msg.textContent = E(x);
              }
            }
          }
        }, "Şifreyi kaydet")
      );
    }
  }

  card.append(msg);
  main.append(card);
}

function membersView(main) {
  const c = h("div", { class: "card w" }, h("h2", {}, "Üyeler"));
  const filter = h("input", {
    type: "text",
    placeholder: "Üye ara…",
    "aria-label": "Üye ara",
    style: "max-width:260px;margin-bottom:8px"
  });
  const rowsBox = h("div");

  function drawMembers() {
    rowsBox.textContent = "";
    const needle = filter.value.trim().toLowerCase();
    Object.keys(U)
      .sort((a, b) => (U[a].name || "").localeCompare(U[b].name || ""))
      .filter(k => {
        if (!needle) return true;
        return (U[k].name || "").toLowerCase().includes(needle)
          || (U[k].bio || "").toLowerCase().includes(needle);
      })
      .forEach(k => {
        rowsBox.append(
          h(
            "div",
            { style: "margin:5px 0" },
            avEl(k, 24), " ", ulink(k),
            h("span", { class: "badge ntk" }, getNaTokens(k) + " NaToken"),
            isAdminUid(k) ? [" ", h("span", { class: "badge adm" }, "ADMIN")] : null,
            k === S.u.uid ? " (sen)" : [" ", followBtn(k)]
          )
        );
      });
  }

  filter.addEventListener("input", drawMembers);
  c.append(filter, rowsBox);
  drawMembers();
  main.append(c);
}

// ---------- özel mesajlar
const pairId = (a, b) => [a, b].sort().join("_");

function dmView(main) {
  const list = h("div", { class: "card w", style: "margin:0" });
  const pane = h("div", { class: "chat" });
  const head = h("b");
  const inp = h("input", { type: "text", maxlength: "500", placeholder: "Mesaj yaz", "aria-label": "Mesaj" });
  const to = h("input", { type: "text", placeholder: "Kullanıcı adı", "aria-label": "Kullanıcı adı" });
  const err = h("div", { class: "msg" });
  let metas = [], unM = null;

  function open(p) {
    S.peer = p;
    if (unM) unM();
    unM = null;
    pane.textContent = "";
    head.textContent = p ? uname(p) : "Bir sohbet seç ya da yeni başlat.";
    drawList();
    if (!p) return;
    const pid = pairId(S.u.uid, p);
    markSeen(pid, Date.now());
    unM = onSnapshot(query(collection(db, "dms", pid, "m"), orderBy("t", "asc"), limit(300)), q => {
      pane.textContent = "";
      q.docs.forEach(d => {
        const m = d.data();
        const mine = m.from === S.u.uid;
        const row = h("div", {}, h("span", { class: "meta" }, tm(m.t) + " "), h("b", { class: mine ? "n" : "s" }, (mine ? "Sen" : uname(m.from)) + ": "), m.body);
        if (mine) {
          row.append(" ", h("button", {
            type: "button",
            class: "lk",
            on: {
              click: async () => {
                try { await deleteDoc(doc(db, "dms", pid, "m", d.id)); } catch (x) { err.textContent = E(x); }
              }
            }
          }, "[sil]"));
        }
        pane.append(row);
      });
      pane.scrollTop = pane.scrollHeight;
      markSeen(pid, Date.now());
    }, x => {
      err.textContent = E(x);
    });
    S.subs.push(() => { if (unM) unM(); });
  }

  function drawList() {
    list.textContent = "";
    list.append(h("h2", {}, "Sohbetler"));
    metas.sort((a, b) => (b.t || 0) - (a.t || 0)).forEach(m => {
      const users = Array.isArray(m.users) ? m.users : [];
      const p = users.find(x => x !== S.u.uid);
      if (!p) return;
      list.append(
        h("div", { style: "margin:5px 0" }, avEl(p, 20), " ", h("a", { class: p === S.peer ? "n on" : "", on: { click: () => open(p) } }, uname(p)), h("div", { class: "note" }, (m.last || "").slice(0, 32)))
      );
    });
    if (!metas.length) list.append(h("p", { class: "note" }, "Henüz sohbet yok."));
  }

  async function send() {
    const v = inp.value.trim();
    if (!v || !S.peer) return;
    inp.value = "";
    err.textContent = "";
    const t = Date.now();
    const pid = pairId(S.u.uid, S.peer);
    try {
      await addDoc(collection(db, "dms", pid, "m"), { from: S.u.uid, body: v, t });
      await setDoc(doc(db, "dmmeta", pid), { users: [S.u.uid, S.peer], last: v, from: S.u.uid, t });
      await rewardMessageNaTokens(MESSAGE_TOKEN_REWARD);
    } catch (x) {
      err.textContent = E(x);
    }
  }

  inp.addEventListener("keydown", e => {
    if (e.key === "Enter") send();
  });

  const nb = h("button", {
    type: "button",
    class: "btn",
    on: {
      click: async () => {
        err.textContent = "";
        const n = to.value.trim().toLowerCase();
        if (!n) return;
        try {
          const s = await getDoc(doc(db, "usernames", n));
          if (!s.exists() || s.data().uid === S.u.uid) {
            err.textContent = "Kullanıcı bulunamadı.";
            return;
          }
          to.value = "";
          open(s.data().uid);
        } catch (x) {
          err.textContent = E(x);
        }
      }
    }
  }, "Sohbet başlat");

  main.append(
    h("p", { class: "note" }, "Mesajlar yalnızca senin ve alıcının hesabında okunabilir."),
    h("div", {}, to, " ", nb),
    err,
    h("div", { class: "dm" }, list, h("div", {}, head, pane, h("div", { style: "display:flex;gap:6px;margin-top:6px" }, inp, h("button", { type: "button", class: "btn pri", style: "margin:0", on: { click: send } }, "Gönder"))))
  );

  S.subs.push(onSnapshot(query(collection(db, "dmmeta"), where("users", "array-contains", S.u.uid), limit(100)), q => {
    metas = q.docs.map(d => d.data());
    drawList();
  }, x => {
    err.textContent = E(x);
  }));

  open(S.peer);
  drawList();
}
  // ================== ANTİK TOKEN + NaToken Merkez Bankası Sistemi ==================

// Antik token renkleri (her biri kendine has)
(function injectAntikTokenStyles() {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes antikFlash_gold { 0%,100%{color:#D97706;text-shadow:0 0 4px #D97706} 50%{color:#FDE68A;text-shadow:0 0 12px #FDE68A} }
    @keyframes antikFlash_diamond { 0%,100%{color:#06B6D4;text-shadow:0 0 4px #06B6D4} 50%{color:#A5F3FC;text-shadow:0 0 12px #A5F3FC} }
    @keyframes antikFlash_noxer { 0%,100%{color:#DC2626;text-shadow:0 0 4px #DC2626} 50%{color:#F472B6;text-shadow:0 0 14px #7C3AED} }
  `;
  document.head.appendChild(style);
})();

const ANCIENT_TOKENS = {
  obsidian: { key: "obsidian", name: "Obsidyen Antik Token", every: 20, color: "#4B5563", flash: false },
  amethyst: { key: "amethyst", name: "Ametist Antik Token", every: 50, color: "#9333EA", flash: false },
  gold: { key: "gold", name: "Altın Antik Token", every: 100, color: "#D97706", flash: true },
  diamond: { key: "diamond", name: "Elmas Antik Token", every: 200, color: "#06B6D4", flash: true },
  noxer: { key: "noxer", name: "Noxer Antik Token", every: 500, color: "#DC2626", flash: true }
};

function isNappagAccount(uid) {
  const u = U[uid];
  if (!u) return false;
  return String(u.lower || u.name || "").toLowerCase() === "nappag";
}

// Her gerçek mesajda (post/yanıt/DM) mesaj sayacını artırır ve eşik tutan antik tokenleri verir
async function handleMessageMilestones() {
  if (!S.u) return;
  const uid = S.u.uid;
  if (!U[uid]) U[uid] = {};
  const current = Math.max(0, Number(U[uid].msgCount) || 0);
  const next = current + 1;
  const earned = Object.values(ANCIENT_TOKENS).filter(def => next % def.every === 0);

  const updates = { msgCount: increment(1) };
  if (!U[uid].ancientTokens) U[uid].ancientTokens = {};
  earned.forEach(def => {
    U[uid].ancientTokens[def.key] = (U[uid].ancientTokens[def.key] || 0) + 1;
    updates["ancientTokens." + def.key] = increment(1);
  });
  U[uid].msgCount = next;

  try {
    await updateDoc(doc(db, "users", uid), updates);
  } catch (e) {
    try {
      await setDoc(doc(db, "users", uid), { msgCount: next, ancientTokens: U[uid].ancientTokens }, { merge: true });
    } catch (e2) {}
  }

  if (earned.length) {
    showToast("🏺 Kazandın: " + earned.map(d => d.name).join(", ") + " (Toplam mesaj: " + next + ")");
  }
}

// rewardMessageNaTokens'ı override et: standart mesaj ödülü (10) herkese serbest,
// farklı miktarlar (bonus/basım) sadece Nappag hesabına açık.
const _origRewardMessageNaTokens = rewardMessageNaTokens;
rewardMessageNaTokens = async function (amount = MESSAGE_TOKEN_REWARD) {
  if (!S.u) return;
  const isStandardReward = amount === MESSAGE_TOKEN_REWARD;
  if (!isStandardReward && !isNappagAccount(S.u.uid)) {
    throw new Error("Sadece Nappag hesabı istediği kadar NaToken verebilir.");
  }
  await _origRewardMessageNaTokens(amount);
  if (isStandardReward) {
    await handleMessageMilestones();
  }
};

// Antik token envanteri + takas kartı (Shop sayfasının altına eklenir)
function ancientTokenSection() {
  const uid = S.u.uid;
  const err = h("div", { class: "msg", role: "status" });
  const prof = U[uid] || {};
  const inv = prof.ancientTokens || {};
  const msgCount = Math.max(0, Number(prof.msgCount) || 0);

  const card = h(
    "div",
    { class: "card w" },
    h("h2", {}, "Antik Tokenler"),
    h("div", { class: "note" }, "Toplam mesaj sayın: " + msgCount + " • Her 20/50/100/200/500 mesajda otomatik kazanılır.")
  );

  const grid = h("div", { class: "shop-grid" });
  Object.values(ANCIENT_TOKENS).forEach(def => {
    const count = (inv[def.key] || 0);
    grid.append(
      h(
        "div",
        { class: "shop-item" },
        h(
          "div",
          {},
          h("div", {
            style: "font-weight:700;color:" + def.color + (def.flash ? ";animation:antikFlash_" + def.key + " 1.4s infinite" : "")
          }, def.name),
          h("div", { class: "note" }, "Her " + def.every + " mesajda bir kazanılır")
        ),
        h("div", { style: "font-size:20px;font-weight:800;color:" + def.color }, count + " adet")
      )
    );
  });
  card.append(grid);

  const typeSel = h("select", {}, ...Object.values(ANCIENT_TOKENS).map(def => h("option", { value: def.key }, def.name)));
  const amountInp = h("input", { type: "number", min: "1", value: "1" });
  const targetInp = h("input", { type: "text", placeholder: "Alıcının kullanıcı adı" });

  const sendBtn = h(
    "button",
    {
      type: "button",
      class: "btn pri",
      on: {
        click: async () => {
          err.className = "msg";
          const key = typeSel.value;
          const amt = Math.max(1, Math.floor(Number(amountInp.value) || 0));
          const targetName = targetInp.value.trim().toLowerCase();
          if (!targetName) { err.textContent = "Alıcı kullanıcı adı gir."; return; }
          const have = ((U[uid].ancientTokens || {})[key] || 0);
          if (have < amt) { err.textContent = "Yeterli antik tokenin yok."; return; }

          sendBtn.disabled = true;
          try {
            const unameSnap = await getDoc(doc(db, "usernames", targetName));
            if (!unameSnap.exists()) { err.textContent = "Kullanıcı bulunamadı."; sendBtn.disabled = false; return; }
            const targetUid = unameSnap.data().uid;
            if (targetUid === uid) { err.textContent = "Kendine takas yapamazsın."; sendBtn.disabled = false; return; }

            const batch = writeBatch(db);
            batch.update(doc(db, "users", uid), { ["ancientTokens." + key]: increment(-amt) });
            batch.update(doc(db, "users", targetUid), { ["ancientTokens." + key]: increment(amt) });
            await batch.commit();

            if (!U[uid].ancientTokens) U[uid].ancientTokens = {};
            U[uid].ancientTokens[key] = have - amt;

            err.className = "msg ok";
            err.textContent = ANCIENT_TOKENS[key].name + " x" + amt + " gönderildi.";
            render(true);
          } catch (x) {
            err.textContent = E(x);
          }
          sendBtn.disabled = false;
        }
      }
    },
    "Takasla / Gönder"
  );

  card.append(
    h(
      "div",
      { style: "margin-top:10px" },
      h("label", {}, "Takas edilecek token"), typeSel,
      h("label", {}, "Adet"), amountInp,
      h("label", {}, "Alıcı kullanıcı adı"), targetInp,
      sendBtn,
      err
    )
  );
  return card;
}

const _origShopView = shopView;
shopView = function (main) {
  _origShopView(main);
  main.append(ancientTokenSection());
};

// Nappag için sınırsız NaToken basma paneli (Admin sayfasına eklenir)
function nappagMintCard() {
  const err = h("div", { class: "msg" });
  const targetInp = h("input", { type: "text", placeholder: "Kullanıcı adı (boş bırak = kendine)" });
  const amountInp = h("input", { type: "number", min: "1", value: "100" });

  const btn = h(
    "button",
    {
      type: "button",
      class: "btn pri",
      on: {
        click: async () => {
          err.className = "msg";
          const amt = Math.floor(Number(amountInp.value) || 0);
          if (amt <= 0) { err.textContent = "Geçerli bir miktar gir."; return; }
          let targetUid = S.u.uid;
          const tname = targetInp.value.trim().toLowerCase();
          try {
            if (tname) {
              const s = await getDoc(doc(db, "usernames", tname));
              if (!s.exists()) { err.textContent = "Kullanıcı bulunamadı."; return; }
              targetUid = s.data().uid;
            }
            btn.disabled = true;
            await updateDoc(doc(db, "users", targetUid), { naTokens: increment(amt) });
            if (U[targetUid]) U[targetUid].naTokens = (U[targetUid].naTokens || 0) + amt;
            err.className = "msg ok";
            err.textContent = amt + " NaToken basıldı → " + (tname || "kendi hesabın");
            render(true);
          } catch (x) {
            err.textContent = E(x);
          }
          btn.disabled = false;
        }
      }
    },
    "NaToken Bas (Sınırsız)"
  );

  return h(
    "div",
    { class: "card w" },
    h("h2", {}, "Nappag Merkez Bankası — Sınırsız NaToken Basımı"),
    h("div", { class: "note" }, "Bu özellik yalnızca Nappag hesabına açıktır."),
    h("label", {}, "Alıcı kullanıcı adı"), targetInp,
    h("label", {}, "Miktar"), amountInp,
    btn,
    err
  );
}

const _origAdminView = adminView;
adminView = function (main) {
  _origAdminView(main);
  if (S.u && isNappagAccount(S.u.uid)) {
    main.append(nappagMintCard());
  }
};
// ================== 3D Oyna Modu (Yüzlü Toplar) — Mobil/Landscape + Katalog + Kamera Orbit ==================

let THREE_3D = null, playScene = null, playRenderer = null, playCamera = null,
  playAnimReq = null, playCleanupFns = [], playerMeshes = {}, playUnsub = null, playKeys = {};
let joyVec = { x: 0, y: 0 }, joyTouchId = null;
let lookTouchId = null, lastLookX = 0, lastLookY = 0;
let isTouchDevice3D = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0);
let camOrbit = { yaw: 0, pitch: 0.18 };
let rightDragActive = false, rightDragLastX = 0, rightDragLastY = 0;

(function injectPlay3DStyles() {
  const style = document.createElement("style");
  style.textContent = `
    .play3d-overlay{position:fixed;inset:0;background:#0b0c10;z-index:998;display:flex;flex-direction:column;touch-action:none;overscroll-behavior:none}
    .play3d-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;
      padding:calc(8px + env(safe-area-inset-top)) calc(10px + env(safe-area-inset-right)) 8px calc(10px + env(safe-area-inset-left));
      color:#fff;font-size:12px;background:rgba(0,0,0,.4);position:relative;z-index:5}
    .play3d-top .btn{font-size:12px;padding:6px 10px;min-height:30px}
    .play3d-stage{flex:1;position:relative;overflow:hidden;cursor:grab}
    .play3d-stage.dragging-cam{cursor:grabbing}
    .play3d-rotate-hint{display:none;position:absolute;inset:0;z-index:30;background:rgba(10,10,14,.92);color:#fff;
      align-items:center;justify-content:center;text-align:center;font-size:15px;padding:20px;flex-direction:column;gap:10px}
    @media (orientation:portrait) and (max-width:900px){ .play3d-rotate-hint{display:flex} }
    .joy-base{position:absolute;left:calc(18px + env(safe-area-inset-left));bottom:calc(18px + env(safe-area-inset-bottom));
      width:108px;height:108px;border-radius:50%;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.25);z-index:10}
    .joy-knob{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;
      background:rgba(255,255,255,.35);border:2px solid rgba(255,255,255,.55)}
    .look-zone{position:absolute;right:0;top:0;bottom:0;width:62%;z-index:9}
    @media (orientation:landscape){
      .joy-base{width:96px;height:96px}
      .joy-knob{width:40px;height:40px;margin:-20px 0 0 -20px}
    }
    .cam-hint{position:absolute;left:50%;top:10px;transform:translateX(-50%);z-index:6;color:#fff;font-size:11px;
      background:rgba(0,0,0,.35);padding:4px 10px;border-radius:12px;pointer-events:none;white-space:nowrap}
    .catalog-wrap{position:fixed;inset:0;z-index:1000;background:rgba(8,9,12,.72);display:flex;align-items:center;justify-content:center;padding:16px}
    .catalog-card{background:var(--box);color:var(--ink);border-radius:8px;max-width:640px;width:100%;max-height:86vh;overflow-y:auto;padding:16px 18px}
    .acc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin:10px 0}
    .acc-item{border:1px solid var(--line);border-radius:6px;background:var(--bg);padding:10px;text-align:center;font-size:13px;cursor:pointer;transition:border-color .15s}
    .acc-item:hover{border-color:var(--head)}
    .acc-item .glyph{font-size:30px;display:block;margin:4px 0}
    .acc-item.owned-active{border-color:var(--head)}
    .acc-item .tag{font-size:11px;font-weight:700;margin-top:4px;display:inline-block;padding:2px 8px;border-radius:10px}
    .acc-item .tag.need{background:var(--soft);color:var(--mute)}
    .acc-item .tag.active{background:var(--head);color:var(--on)}
  `;
  document.head.appendChild(style);
})();

const ACCESSORY_CATALOG = [
  { id: "acc_hat", name: "Silindir Şapka", glyph: "🎩", price: 10000, oy: 1.05 },
  { id: "acc_crown", name: "Taç", glyph: "👑", price: 10000, oy: 1.08 },
  { id: "acc_glasses", name: "Güneş Gözlüğü", glyph: "🕶️", price: 10000, oy: 0.55 },
  { id: "acc_halo", name: "Melek Halesi", glyph: "😇", price: 10000, oy: 1.15 },
  { id: "acc_party", name: "Parti Şapkası", glyph: "🥳", price: 10000, oy: 1.05 },
  { id: "acc_wings", name: "Kanatlar", glyph: "🪽", price: 10000, oy: 0.55 },
  { id: "acc_fire", name: "Alev Aurası", glyph: "🔥", price: 10000, oy: 0.55 },
  { id: "acc_scarf", name: "Atkı", glyph: "🧣", price: 10000, oy: 0.3 },
  { id: "acc_crownblue", name: "Mavi Taç", glyph: "💎", price: 10000, oy: 1.08 },
  { id: "acc_cap", name: "Şapka (Cap)", glyph: "🧢", price: 10000, oy: 1.0 }
];

function getAccInventory(uid) {
  const prof = (uid && U[uid]) || {};
  return {
    owned: Array.isArray(prof.ownedAccessories) ? prof.ownedAccessories : [],
    equipped: prof.equippedAccessory || ""
  };
}

function accessoryGlyphCanvas(glyph) {
  const c = document.createElement("canvas");
  c.width = 128; c.height = 128;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 128, 128);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "92px Arial, 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif";
  ctx.fillText(glyph, 64, 70);
  return c;
}

function buildAccessorySprite(T, accId) {
  const item = ACCESSORY_CATALOG.find(x => x.id === accId);
  if (!item) return null;
  const tex = new T.CanvasTexture(accessoryGlyphCanvas(item.glyph));
  tex.needsUpdate = true;
  const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: true, depthWrite: false }));
  sp.scale.set(0.5, 0.5, 1);
  sp.position.set(0, item.oy, 0.1);
  sp.renderOrder = 4;
  sp.userData.isAccessory = true;
  return sp;
}

function syncAvatarAccessory(T, uid, group) {
  const want = (U[uid] && U[uid].equippedAccessory) || "";
  if (group.userData.accessoryId === want) return;
  if (group.userData.accessorySprite) {
    group.remove(group.userData.accessorySprite);
    group.userData.accessorySprite = null;
  }
  if (want) {
    const spr = buildAccessorySprite(T, want);
    if (spr) {
      group.add(spr);
      group.userData.accessorySprite = spr;
    }
  }
  group.userData.accessoryId = want;
}

// Tek tıkla satın al + kuşan (zaten sahipse: kuşan/çıkar)
async function buyOrEquipAccessory(item, msgEl) {
  if (!S.u) return;
  const uid = S.u.uid;
  msgEl.className = "msg";
  const bal = getNaTokens(uid);
  const inv = getAccInventory(uid);
  const isOwned = inv.owned.includes(item.id);

  if (!isOwned && bal < item.price) {
    msgEl.textContent = "Yetersiz NaToken! Gerekli: " + item.price + ", Mevcut: " + bal;
    return;
  }

  const nextBal = isOwned ? bal : bal - item.price;
  const nextOwned = isOwned ? inv.owned : [...inv.owned, item.id];
  const isActive = inv.equipped === item.id;
  const nextEquipped = isOwned ? (isActive ? "" : item.id) : item.id;

  if (!U[uid]) U[uid] = {};
  U[uid].naTokens = nextBal;
  U[uid].ownedAccessories = nextOwned;
  U[uid].equippedAccessory = nextEquipped;

  try {
    await updateDoc(doc(db, "users", uid), {
      naTokens: nextBal,
      ownedAccessories: nextOwned,
      equippedAccessory: nextEquipped
    });
  } catch (e) {
    try {
      await setDoc(doc(db, "users", uid), {
        naTokens: nextBal,
        ownedAccessories: nextOwned,
        equippedAccessory: nextEquipped
      }, { merge: true });
    } catch (x) {
      msgEl.textContent = E(x);
      return;
    }
  }

  msgEl.className = "msg ok";
  msgEl.textContent = !isOwned
    ? item.name + " satın alındı ve kuşanıldı! (-" + item.price + " NaToken)"
    : (isActive ? item.name + " çıkarıldı." : item.name + " kuşanıldı.");

  if (playScene && playerMeshes[uid] && THREE_3D) {
    syncAvatarAccessory(THREE_3D, uid, playerMeshes[uid]);
  }
}

function openCatalogPanel() {
  closeCatalogPanel();
  const uid = S.u.uid;
  const msg = h("div", { class: "msg", role: "status" });
  const card = h("div", { class: "catalog-card" });

  function draw() {
    const bal = getNaTokens(uid);
    const inv = getAccInventory(uid);
    const grid = h("div", { class: "acc-grid" });
    ACCESSORY_CATALOG.forEach(item => {
      const owned = inv.owned.includes(item.id);
      const active = inv.equipped === item.id;
      const tag = !owned
        ? h("span", { class: "tag need" }, item.price + " NaToken")
        : h("span", { class: "tag" + (active ? " active" : "") }, active ? "KUŞANILDI" : "SAHİPSİN");

      grid.append(
        h(
          "div",
          {
            class: "acc-item" + (active ? " owned-active" : ""),
            on: {
              click: async () => {
                await buyOrEquipAccessory(item, msg);
                draw();
              }
            }
          },
          h("span", { class: "glyph" }, item.glyph),
          h("div", { style: "font-weight:700" }, item.name),
          h("div", {}, tag)
        )
      );
    });
    card.textContent = "";
    card.append(
      h("h2", {}, "Katalog — Karakter Aksesuarları"),
      h("div", { class: "note" }, "Bakiyen: " + bal + " NaToken • Bir eşyaya tıklaman yeterli: satın alır ve otomatik kuşanır."),
      grid,
      msg,
      h("button", { type: "button", class: "btn pri", style: "width:100%;margin-top:10px", on: { click: closeCatalogPanel } }, "Kapat")
    );
  }

  const wrap = h("div", { id: "catalogOverlay", class: "catalog-wrap", on: { click: e => { if (e.target === wrap) closeCatalogPanel(); } } }, card);
  draw();
  document.body.append(wrap);
}

function closeCatalogPanel() {
  const existing = document.getElementById("catalogOverlay");
  if (existing) existing.remove();
}

async function ensureThree() {
  if (THREE_3D) return THREE_3D;
  const sources = [
    "https://unpkg.com/three@0.128.0/build/three.module.js",
    "https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.module.js",
    "https://esm.sh/three@0.128.0"
  ];
  for (const src of sources) {
    try { THREE_3D = await import(src); return THREE_3D; } catch (e) {}
  }
  throw new Error("Three.js yüklenemedi");
}

function uidColor3D(uid) {
  let hash = 0;
  for (let i = 0; i < uid.length; i++) hash = (hash * 31 + uid.charCodeAt(i)) >>> 0;
  return "hsl(" + (hash % 360) + ",70%,55%)";
}

function faceCanvas3D() {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 256, 256);
  ctx.fillStyle = "#17181c";
  ctx.beginPath(); ctx.arc(92, 108, 16, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(164, 108, 16, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#17181c";
  ctx.lineWidth = 12;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(128, 140, 40, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  return c;
}

function nameTagCanvas3D(name) {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 64;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "rgba(20,20,24,0.65)";
  if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(4, 14, 248, 36, 10); ctx.fill(); }
  else { ctx.fillRect(4, 14, 248, 36); }
  ctx.fillStyle = "#fff";
  ctx.font = "700 26px Inter, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(String(name || "?").slice(0, 16), 128, 40);
  return c;
}

function makePlayerAvatar3D(T, uid, name) {
  const color = uidColor3D(uid);
  const group = new T.Group();
  group.userData.accessoryId = "";
  group.userData.accessorySprite = null;

  const sphere = new T.Mesh(
    new T.SphereGeometry(0.5, 32, 32),
    new T.MeshStandardMaterial({ color: new T.Color(color), roughness: 0.5, metalness: 0.1 })
  );
  sphere.position.set(0, 0.5, 0);
  group.add(sphere);

  const faceTex = new T.CanvasTexture(faceCanvas3D());
  faceTex.needsUpdate = true;
  const faceSprite = new T.Sprite(new T.SpriteMaterial({ map: faceTex, transparent: true, depthTest: true, depthWrite: false }));
  faceSprite.scale.set(0.62, 0.62, 1);
  faceSprite.position.set(0, 0.52, 0.46);
  faceSprite.renderOrder = 2;
  group.add(faceSprite);

  const tagTex = new T.CanvasTexture(nameTagCanvas3D(name));
  tagTex.needsUpdate = true;
  const tagSprite = new T.Sprite(new T.SpriteMaterial({ map: tagTex, transparent: true, depthTest: false }));
  tagSprite.scale.set(1.1, 0.28, 1);
  tagSprite.position.set(0, 1.25, 0);
  tagSprite.renderOrder = 3;
  group.add(tagSprite);

  syncAvatarAccessory(T, uid, group);
  return group;
}

// ---- Harita güzelleştirme: mavi gökyüzü, çim zemin, ağaçlar, kayalar, bulutlar ----
function buildPrettyEnvironment(T, scene) {
  scene.background = new T.Color(0x87ceeb);
  scene.fog = new T.Fog(0x9fd4f0, 18, 55);

  scene.add(new T.HemisphereLight(0xbfe3ff, 0x3a6b3a, 1.0));
  const sun = new T.DirectionalLight(0xfff6e0, 0.85);
  sun.position.set(12, 20, 8);
  scene.add(sun);

  const ground = new T.Mesh(
    new T.PlaneGeometry(90, 90, 1, 1),
    new T.MeshStandardMaterial({ color: 0x4caf50, roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const pathMat = new T.MeshStandardMaterial({ color: 0xcdbb94, roughness: 1 });
  const path = new T.Mesh(new T.CircleGeometry(9, 32), pathMat);
  path.rotation.x = -Math.PI / 2;
  path.position.y = 0.01;
  scene.add(path);

  function makeTree(x, z, scale) {
    const g = new T.Group();
    const trunk = new T.Mesh(
      new T.CylinderGeometry(0.18 * scale, 0.22 * scale, 1.4 * scale, 8),
      new T.MeshStandardMaterial({ color: 0x6b4423, roughness: 1 })
    );
    trunk.position.y = 0.7 * scale;
    g.add(trunk);
    const leaves = new T.Mesh(
      new T.ConeGeometry(0.95 * scale, 1.9 * scale, 10),
      new T.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.9 })
    );
    leaves.position.y = 1.9 * scale;
    g.add(leaves);
    g.position.set(x, 0, z);
    return g;
  }

  function makeRock(x, z, scale) {
    const rock = new T.Mesh(
      new T.DodecahedronGeometry(0.4 * scale, 0),
      new T.MeshStandardMaterial({ color: 0x8a8a8a, roughness: 1, flatShading: true })
    );
    rock.position.set(x, 0.25 * scale, z);
    rock.rotation.set(Math.random(), Math.random(), Math.random());
    return rock;
  }

  function makeCloud(x, y, z, scale) {
    const g = new T.Group();
    const mat = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 1, transparent: true, opacity: 0.9 });
    for (let i = 0; i < 4; i++) {
      const puff = new T.Mesh(new T.SphereGeometry(0.6 * scale, 10, 10), mat);
      puff.position.set((i - 1.5) * 0.55 * scale, Math.sin(i) * 0.12 * scale, 0);
      g.add(puff);
    }
    g.position.set(x, y, z);
    return g;
  }

  const treePositions = [
    [-14, -10], [-11, 6], [-7, 14], [8, 13], [14, 7], [15, -6],
    [9, -14], [-4, -16], [-18, 2], [18, 1], [3, 18], [-9, -9]
  ];
  treePositions.forEach(([x, z]) => scene.add(makeTree(x, z, 0.9 + Math.random() * 0.6)));

  const rockPositions = [[5, -3], [-5, 4], [7, 7], [-8, -5], [2, 9], [-3, -11]];
  rockPositions.forEach(([x, z]) => scene.add(makeRock(x, z, 1 + Math.random() * 0.8)));

  const cloudPositions = [[-10, 9, -16], [8, 10.5, -18], [16, 11, 4], [-16, 9.5, 10], [0, 12, -22]];
  cloudPositions.forEach(([x, y, z]) => scene.add(makeCloud(x, y, z, 1.4 + Math.random())));
}

function onPlayKeyDown(e) { playKeys[e.key.toLowerCase()] = true; }
function onPlayKeyUp(e) { playKeys[e.key.toLowerCase()] = false; }

function closePlay3D() {
  closeCatalogPanel();
  if (playAnimReq) cancelAnimationFrame(playAnimReq);
  playAnimReq = null;
  if (playUnsub) { try { playUnsub(); } catch (e) {} playUnsub = null; }
  playCleanupFns.forEach(fn => { try { fn(); } catch (e) {} });
  playCleanupFns = [];
  document.removeEventListener("keydown", onPlayKeyDown);
  document.removeEventListener("keyup", onPlayKeyUp);
  if (S.u) { try { deleteDoc(doc(db, "playroom", S.u.uid)); } catch (e) {} }
  try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (e) {}
  try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch (e) {}
  const existing = document.getElementById("play3dOverlay");
  if (existing) existing.remove();
  playScene = null; playRenderer = null; playCamera = null; playerMeshes = {};
  joyVec = { x: 0, y: 0 }; joyTouchId = null; lookTouchId = null;
  camOrbit = { yaw: 0, pitch: 0.18 };
  rightDragActive = false;
}

async function openPlay3D() {
  if (!S.u) return;
  closeShortsMode();
  const T = await ensureThree().catch(e => {
    showToast("3D ortam yüklenemedi: " + (e && e.message));
    return null;
  });
  if (!T) return;
  closePlay3D();

  const overlay = h("div", { id: "play3dOverlay", class: "play3d-overlay" });
  const topbar = h(
    "div",
    { class: "play3d-top" },
    h("span", {}, isTouchDevice3D ? "NAPPAG 3D Oda • Sol joystick: hareket, Sağ alan: bakış" : "NAPPAG 3D Oda • WASD/Ok: hareket, Sağ tık+sürükle: kamera"),
    h(
      "div",
      { style: "display:flex;gap:6px;flex-wrap:wrap" },
      h("button", { type: "button", class: "btn pri", on: { click: openCatalogPanel } }, "🎒 Katalog"),
      h("button", { type: "button", class: "btn pri", on: { click: closePlay3D } }, "Kapat [Esc]")
    )
  );
  const stage = h("div", { class: "play3d-stage" });
  const camHint = isTouchDevice3D ? null : h("div", { class: "cam-hint" }, "Sağ tık + sürükle: kamerayı döndür");
  const rotateHint = h("div", { class: "play3d-rotate-hint" }, "📱 Daha iyi bir deneyim için cihazını yatay (landscape) çevir");
  overlay.append(topbar, stage, camHint, rotateHint);
  document.body.append(overlay);

  if (isTouchDevice3D) {
    try {
      await overlay.requestFullscreen?.().catch(() => {});
      if (screen.orientation && screen.orientation.lock) {
        await screen.orientation.lock("landscape").catch(() => {});
      }
    } catch (e) {}
  }

  const scene = new T.Scene();
  buildPrettyEnvironment(T, scene);

  const camera = new T.PerspectiveCamera(60, (stage.clientWidth || window.innerWidth) / Math.max(1, stage.clientHeight || window.innerHeight), 0.1, 100);
  const renderer = new T.WebGLRenderer({ antialias: true });
  renderer.setSize(stage.clientWidth || window.innerWidth, stage.clientHeight || window.innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  stage.append(renderer.domElement);

  const uidHashForSpawn = Array.from(S.u.uid).reduce((a, c) => a + c.charCodeAt(0), 0);
  const me = { x: ((uidHashForSpawn % 10) - 5), z: ((Math.floor(uidHashForSpawn / 10) % 10) - 5), ry: 0 };

  const myGroup = makePlayerAvatar3D(T, S.u.uid, uname(S.u.uid));
  scene.add(myGroup);
  playScene = scene; playRenderer = renderer; playCamera = camera;
  playerMeshes = { [S.u.uid]: myGroup };

  playKeys = {};
  document.addEventListener("keydown", onPlayKeyDown);
  document.addEventListener("keyup", onPlayKeyUp);

  function onResize() {
    const w = stage.clientWidth || window.innerWidth, hh = stage.clientHeight || window.innerHeight;
    camera.aspect = w / Math.max(1, hh);
    camera.updateProjectionMatrix();
    renderer.setSize(w, hh);
  }
  window.addEventListener("resize", onResize);
  window.addEventListener("orientationchange", onResize);
  playCleanupFns.push(() => window.removeEventListener("resize", onResize));
  playCleanupFns.push(() => window.removeEventListener("orientationchange", onResize));

  function onKeyEsc(e) { if (e.key === "Escape") closePlay3D(); }
  window.addEventListener("keydown", onKeyEsc);
  playCleanupFns.push(() => window.removeEventListener("keydown", onKeyEsc));

  // ---- Masaüstü: sağ tık + sürükle ile kamera orbit ----
  function onContextMenu(e) { e.preventDefault(); }
  function onMouseDown(e) {
    if (e.button === 2) {
      rightDragActive = true;
      rightDragLastX = e.clientX;
      rightDragLastY = e.clientY;
      stage.classList.add("dragging-cam");
    }
  }
  function onMouseMove(e) {
    if (!rightDragActive) return;
    const dx = e.clientX - rightDragLastX;
    const dy = e.clientY - rightDragLastY;
    rightDragLastX = e.clientX;
    rightDragLastY = e.clientY;
    camOrbit.yaw -= dx * 0.006;
    camOrbit.pitch = Math.max(-0.1, Math.min(0.9, camOrbit.pitch + dy * 0.004));
  }
  function onMouseUp(e) {
    if (e.button === 2) {
      rightDragActive = false;
      stage.classList.remove("dragging-cam");
    }
  }
  stage.addEventListener("contextmenu", onContextMenu);
  stage.addEventListener("mousedown", onMouseDown);
  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mouseup", onMouseUp);
  playCleanupFns.push(() => {
    stage.removeEventListener("contextmenu", onContextMenu);
    stage.removeEventListener("mousedown", onMouseDown);
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", onMouseUp);
  });

  // ---- Mobil kontroller ----
  if (isTouchDevice3D) {
    const joyBase = h("div", { class: "joy-base" });
    const joyKnob = h("div", { class: "joy-knob" });
    joyBase.append(joyKnob);
    const lookZone = h("div", { class: "look-zone" });
    stage.append(lookZone, joyBase);

    function updateJoyFromTouch(t) {
      const rect = joyBase.getBoundingClientRect();
      const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
      let dx = t.clientX - cx, dy = t.clientY - cy;
      const max = rect.width / 2;
      const dist = Math.min(max, Math.hypot(dx, dy));
      const ang = Math.atan2(dy, dx);
      dx = Math.cos(ang) * dist; dy = Math.sin(ang) * dist;
      joyKnob.style.transform = "translate(" + dx + "px," + dy + "px)";
      joyVec.x = dx / max;
      joyVec.y = dy / max;
    }
    function resetJoy() {
      joyKnob.style.transform = "translate(0,0)";
      joyVec.x = 0; joyVec.y = 0; joyTouchId = null;
    }
    function onJoyStart(e) {
      const t = e.changedTouches[0];
      joyTouchId = t.identifier;
      updateJoyFromTouch(t);
    }
    function onJoyMove(e) {
      for (const t of e.changedTouches) {
        if (t.identifier === joyTouchId) updateJoyFromTouch(t);
      }
    }
    function onJoyEnd(e) {
      for (const t of e.changedTouches) {
        if (t.identifier === joyTouchId) resetJoy();
      }
    }
    joyBase.addEventListener("touchstart", onJoyStart, { passive: true });
    window.addEventListener("touchmove", onJoyMove, { passive: true });
    window.addEventListener("touchend", onJoyEnd, { passive: true });
    window.addEventListener("touchcancel", onJoyEnd, { passive: true });
    playCleanupFns.push(() => {
      window.removeEventListener("touchmove", onJoyMove);
      window.removeEventListener("touchend", onJoyEnd);
      window.removeEventListener("touchcancel", onJoyEnd);
    });

    function onLookStart(e) {
      const t = e.changedTouches[0];
      lookTouchId = t.identifier;
      lastLookX = t.clientX; lastLookY = t.clientY;
    }
    function onLookMove(e) {
      for (const t of e.changedTouches) {
        if (t.identifier === lookTouchId) {
          const dx = t.clientX - lastLookX;
          const dy = t.clientY - lastLookY;
          me.ry -= dx * 0.005;
          camOrbit.pitch = Math.max(-0.1, Math.min(0.9, camOrbit.pitch + dy * 0.004));
          lastLookX = t.clientX; lastLookY = t.clientY;
        }
      }
    }
    function onLookEnd(e) {
      for (const t of e.changedTouches) {
        if (t.identifier === lookTouchId) lookTouchId = null;
      }
    }
    lookZone.addEventListener("touchstart", onLookStart, { passive: true });
    lookZone.addEventListener("touchmove", onLookMove, { passive: true });
    lookZone.addEventListener("touchend", onLookEnd, { passive: true });
    lookZone.addEventListener("touchcancel", onLookEnd, { passive: true });
  }

  let lastWrite = 0;
  let lastAccSyncCheck = 0;
  playUnsub = onSnapshot(query(collection(db, "playroom"), limit(60)), q => {
    const now = Date.now();
    const seen = {};
    q.docs.forEach(d => {
      const p = d.data();
      if (d.id === S.u.uid) return;
      if (!p || (now - (p.t || 0)) > 15000) return;
      seen[d.id] = true;
      if (!playerMeshes[d.id]) {
        const g = makePlayerAvatar3D(T, d.id, p.name || uname(d.id) || "?");
        scene.add(g);
        playerMeshes[d.id] = g;
      }
      const g = playerMeshes[d.id];
      g.position.x += (p.x - g.position.x) * 0.25;
      g.position.z += (p.z - g.position.z) * 0.25;
      g.rotation.y = p.ry || 0;
      syncAvatarAccessory(T, d.id, g);
    });
    Object.keys(playerMeshes).forEach(id => {
      if (id === S.u.uid) return;
      if (!seen[id]) { scene.remove(playerMeshes[id]); delete playerMeshes[id]; }
    });
  }, () => {});

  function animate() {
    playAnimReq = requestAnimationFrame(animate);
    const speed = 0.08;

    if (playKeys["w"] || playKeys["arrowup"]) { me.x -= Math.sin(me.ry) * speed; me.z -= Math.cos(me.ry) * speed; }
    if (playKeys["s"] || playKeys["arrowdown"]) { me.x += Math.sin(me.ry) * speed; me.z += Math.cos(me.ry) * speed; }
    if (playKeys["a"] || playKeys["arrowleft"]) { me.ry += 0.04; }
    if (playKeys["d"] || playKeys["arrowright"]) { me.ry -= 0.04; }

    if (Math.abs(joyVec.x) > 0.08 || Math.abs(joyVec.y) > 0.08) {
      const fwd = -joyVec.y, strafe = joyVec.x;
      me.x += (Math.sin(me.ry) * -fwd + Math.cos(me.ry) * strafe) * speed;
      me.z += (Math.cos(me.ry) * -fwd - Math.sin(me.ry) * strafe) * speed;
    }

    myGroup.position.set(me.x, 0, me.z);
    myGroup.rotation.y = me.ry;

    const totalAng = me.ry + camOrbit.yaw;
    const dist = 4.0;
    const height = 1.4 + camOrbit.pitch * 3.2;
    camera.position.x = me.x + Math.sin(totalAng) * dist;
    camera.position.z = me.z + Math.cos(totalAng) * dist;
    camera.position.y = height;
    camera.lookAt(me.x, 0.7, me.z);

    const t = Date.now();
    if (t - lastWrite > 150 && S.u) {
      lastWrite = t;
      setDoc(doc(db, "playroom", S.u.uid), { x: me.x, z: me.z, ry: me.ry, name: uname(S.u.uid), t }).catch(() => {});
    }
    if (t - lastAccSyncCheck > 1000) {
      lastAccSyncCheck = t;
      syncAvatarAccessory(T, S.u.uid, myGroup);
    }
    renderer.render(scene, camera);
  }
  animate();
}

window.addEventListener("beforeunload", () => {
  if (S.u) { try { deleteDoc(doc(db, "playroom", S.u.uid)); } catch (e) {} }
});

const _origRenderForPlay = render;
render = function (soft) {
  _origRenderForPlay(soft);
  const navEl = document.querySelector("#app > div.top");
  if (navEl && !document.getElementById("playBtn")) {
    const playBtn = h(
      "button",
      { type: "button", id: "playBtn", class: "btn pri", style: "margin:0 6px 0 0", on: { click: openPlay3D } },
      "🎮 Oyna"
    );
    navEl.insertBefore(playBtn, navEl.lastElementChild);
  }
};
render = function (soft) {
  _origRenderForPlay(soft);
  const navEl = document.querySelector("#app > div.top");
  if (navEl && !document.getElementById("playBtn")) {
    const playBtn = h(
      "button",
      { type: "button", id: "playBtn", class: "btn pri", style: "margin:0 6px 0 0", on: { click: openPlay3D } },
      "🎮 Oyna"
    );
    navEl.insertBefore(playBtn, navEl.lastElementChild);
  }
};
render = function (soft) {
  _origRenderForPlay(soft);
  const navEl = document.querySelector("#app > div.top");
  if (navEl && !document.getElementById("playBtn")) {
    const playBtn = h(
      "button",
      { type: "button", id: "playBtn", class: "btn pri", style: "margin:0 6px 0 0", on: { click: openPlay3D } },
      "🎮 Oyna"
    );
   // ============================================================
// NAPPAG PROFİL BANNER SİSTEMİ
// ============================================================

(function injectProfileBannerStyles() {
  const style = document.createElement("style");

  style.textContent = `
    .profile-banner {
      width: 100%;
      height: 210px;
      position: relative;
      overflow: hidden;
      margin: 0 0 16px;
      border: 1px solid var(--line);
      border-radius: 6px;
      background: linear-gradient(
        135deg,
        #B91C1C,
        #7F1D1D,
        #17181C
      );
    }

    .profile-banner-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      display: block;
    }

    .profile-banner-default {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgba(255,255,255,.85);
      font-size: 30px;
      font-weight: 800;
      letter-spacing: 5px;
    }

    .profile-banner-controls {
      position: absolute;
      right: 10px;
      bottom: 10px;
      z-index: 5;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .profile-banner-btn {
      background: rgba(0,0,0,.65);
      color: #FFFFFF;
      border: 1px solid rgba(255,255,255,.4);
      border-radius: 4px;
      padding: 8px 12px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }

    .profile-banner-btn:hover {
      background: rgba(0,0,0,.9);
    }

    .profile-banner-btn:disabled {
      opacity: .5;
      cursor: wait;
    }

    @media (max-width: 640px) {
      .profile-banner {
        height: 145px;
      }

      .profile-banner-default {
        font-size: 23px;
        letter-spacing: 3px;
      }

      .profile-banner-btn {
        font-size: 11px;
        padding: 6px 9px;
      }
    }
  `;

  document.head.appendChild(style);
})();

// ============================================================
// BANNER GÖRSELİNİ SIKIŞTIRMA
// ============================================================

async function compressProfileBanner(file) {

  if (!file || !file.type.startsWith("image/")) {
    throw new Error("invalid_image");
  }

  const sizes = [1200, 1000, 800, 600];

  for (const size of sizes) {

    const result = await shrink(
      file,
      size,
      false,
      0.75
    );

    if (result.length <= 400000) {
      return result;
    }
  }

  throw new Error("banner_too_large");
}

// ============================================================
// BANNER OLUŞTURMA
// ============================================================

function createProfileBanner(uid) {

  const profile = U[uid] || {};

  const isOwner = S.u && S.u.uid === uid;

  const banner = h("div", {
    class: "profile-banner",
    role: "region",
    "aria-label": "Profil kapak fotoğrafı"
  });

  // Kullanıcının mevcut banneri

  if (
    typeof profile.banner === "string" &&
    profile.banner.startsWith("data:image/jpeg;base64,")
  ) {

    banner.append(
      h("img", {
        class: "profile-banner-image",
        src: profile.banner,
        alt: uname(uid) + " profil banneri"
      })
    );

  } else {

    banner.append(
      h("div", {
        class: "profile-banner-default"
      }, "NAPPAG")
    );

  }

  // Başka kullanıcıların banneri düzenlemesini engelle

  if (!isOwner) {
    return banner;
  }

  // ==========================================================
  // GÖRSEL YÜKLEME
  // ==========================================================

  const fileInput = h("input", {
    type: "file",
    accept: "image/*",
    style: "display:none"
  });

  const uploadBtn = h("button", {
    type: "button",
    class: "profile-banner-btn",

    on: {
      click: () => fileInput.click()
    }

  }, profile.banner ? "📷 Banneri Değiştir" : "📷 Banner Ekle");

  // ==========================================================
  // BANNER KALDIRMA
  // ==========================================================

  const removeBtn = h("button", {
    type: "button",
    class: "profile-banner-btn",

    on: {

      click: async () => {

        if (!S.u || S.u.uid !== uid) return;

        if (!confirm("Profil bannerin kaldırılsın mı?")) {
          return;
        }

        uploadBtn.disabled = true;
        removeBtn.disabled = true;

        try {

          await updateDoc(
            doc(db, "users", uid),
            {
              banner: null,
              bannerUpdatedAt: Date.now()
            }
          );

          if (U[uid]) {
            U[uid].banner = null;
          }

          showToast("Profil banneri kaldırıldı.");

          if (S.u && S.view === "profile") {
            render(true);
          }

        } catch (error) {

          showToast(E(error));

        } finally {

          uploadBtn.disabled = false;
          removeBtn.disabled = false;

        }
      }
    }

  }, "🗑 Kaldır");

  // ==========================================================
  // FIREBASE BANNER KAYDETME
  // ==========================================================

  fileInput.addEventListener("change", async () => {

    if (!S.u || S.u.uid !== uid) return;

    const file = fileInput.files[0];

    if (!file) return;

    uploadBtn.disabled = true;
    removeBtn.disabled = true;

    uploadBtn.textContent = "Yükleniyor…";

    try {

      const imageData = await compressProfileBanner(file);

      if (!S.u || S.u.uid !== uid) return;

      await updateDoc(
        doc(db, "users", uid),
        {
          banner: imageData,
          bannerUpdatedAt: Date.now()
        }
      );

      if (U[uid]) {
        U[uid].banner = imageData;
      }

      showToast("Profil bannerin güncellendi!");

      if (S.u && S.view === "profile") {
        render(true);
      }

    } catch (error) {

      if (error.message === "banner_too_large") {

        showToast("Görsel çok büyük. Başka bir görsel seç.");

      } else if (error.message === "invalid_image") {

        showToast("Geçerli bir görsel dosyası seç.");

      } else {

        showToast(E(error));

      }

    } finally {

      fileInput.value = "";
      uploadBtn.disabled = false;
      removeBtn.disabled = false;
      uploadBtn.textContent = "📷 Banneri Değiştir";

    }
  });

  const controls = h(
    "div",
    {
      class: "profile-banner-controls"
    },
    uploadBtn,
    profile.banner ? removeBtn : null
  );

  banner.append(
    fileInput,
    controls
  );

  return banner;
}

// ============================================================
// MEVCUT PROFİL SİSTEMİNE ENTEGRASYON
// ============================================================

const _origProfileViewForBanner = profileView;

profileView = function (main) {

  _origProfileViewForBanner(main);

  const uid = S.arg || (S.u && S.u.uid);

  if (!uid || !U[uid]) return;

  const profileCard = main.querySelector(".card.w");

  if (!profileCard) return;

  if (profileCard.querySelector(".profile-banner")) {
    return;
  }

  const profileBanner = createProfileBanner(uid);

  const heading = profileCard.querySelector("h2");

  if (heading) {

    heading.insertAdjacentElement(
      "afterend",
      profileBanner
    );

  } else {

    profileCard.prepend(profileBanner);

  }
};

// ============================================================
// NAPPAG PROFİL BANNER SİSTEMİ SONU
// ============================================================ navEl.insertBefore(playBtn, navEl.lastElementChild);
  }
};
})().catch(function (e) {
  var a = document.getElementById("app");
  window.__nap.err = String((e && e.message) || e);
  if (a && /Yükleniyor/.test(a.textContent || "")) {
    a.innerHTML = '<div style="max-width:460px;margin:60px auto;padding:0 16px;text-align:center;font:15px/1.6 sans-serif"><p><b>Site yüklenemedi.</b> (sürüm 5)</p><p>' + window.__nap.err + '</p><p><a href="javascript:location.reload()">Yeniden dene</a></p></div>';
  }
});
</script>
</body>
</html>
