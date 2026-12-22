import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import {getAuth, connectAuthEmulator, setPersistence, browserSessionPersistence, signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged, signOut} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import {getFirestore, connectFirestoreEmulator, collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, query, where, orderBy, limit, startAfter, onSnapshot, serverTimestamp, runTransaction} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import {firebaseConfig, productionEnabled} from './firebase-config.js';
import {username, imageOK, limitedText} from './safety.js';

const $ = id => document.getElementById(id);
const local = ['localhost', '127.0.0.1'].includes(location.hostname);
const project = local ? 'demo-nappag-rev01' : 'nappag-8c527-ed4d6';
let auth, db, me, stopFeed, cursor, searchTimer, searchGeneration = 0, profileGeneration = 0;
let imageGeneration = {}, busy = new Set();
const posts = new Map();
const profilePosts = new Map();
let profileCursor;
let paged=false;
const blankAvatar = './avatar.svg';
function report(error) {
  const codes = {'auth/invalid-credential':'Kullanıcı adı veya şifre hatalı.', 'auth/email-already-in-use':'Bu kullanıcı adı kullanılıyor.', 'auth/weak-password':'Daha güçlü bir şifre seçin.', 'auth/too-many-requests':'Çok fazla deneme. Daha sonra tekrar deneyin.', 'permission-denied':'Bu işlem için yetkiniz yok.', 'auth/network-request-failed':'Bağlantı kurulamadı.'};
  for (const code of ['auth/wrong-password','auth/user-not-found','auth/invalid-login-credentials']) codes[code]='Kullanıcı adı veya şifre hatalı.';
  const message = codes[error.code] || (error.code ? 'İşlem tamamlanamadı. Bağlantı ve yapılandırmayı kontrol edin.' : error.message);
  $('status').textContent = message;
  if (!$('main-pg').classList.contains('hidden')) alert(message);
}
function action(name, fn) {
  window[name] = async (...args) => {
    if (busy.has(name)) return;
    busy.add(name);
    try { await fn(...args); } catch (e) { report(e); } finally { busy.delete(name); }
  };
}
function requireReady() { if (!auth || !db) throw Error('Firebase Web yapılandırması henüz tamamlanmadı.'); }
function element(tag, text, cls) { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; if (cls) e.className = cls; return e; }
function picture(src, cls) { const img = element('img', undefined, cls); img.alt = ''; img.src = imageOK(src) && src ? src : blankAvatar; return img; }
async function profile(uid) { const sn = await getDoc(doc(db,'users',uid)); return sn.exists() ? sn.data() : null; }

action('handleAuth', async register => {
  requireReady();
  const n = username($('u-name').value), password = $('u-pass').value;
  if (password.length < (register ? 12 : 6) || password.length > 128) throw Error(register ? 'Kayıt şifresi 12–128 karakter olmalıdır.' : 'Şifrenizi girin.');
  $('status').textContent = 'Lütfen bekleyin…';
  // Stable login identifier; displayed names can be changed independently.
  const email = n + '@users.nappag.com';
  if (register) await createUserWithEmailAndPassword(auth,email,password);
  else await signInWithEmailAndPassword(auth,email,password);
  $('u-pass').value = '';
});
async function ensureProfile(user) {
  const existing = await profile(user.uid);
  if (existing) return existing;
  const n = username(user.email.split('@')[0]);
  const data = {username:n, displayName:n, pic:'', bio:''};
  await runTransaction(db, async tx => {
    const ref = doc(db,'usernames',n), reserved = await tx.get(ref);
    if (reserved.exists() && reserved.data().uid !== user.uid) throw Error('Kullanıcı adı alınmış. Yöneticiyle iletişim kurun.');
    tx.set(ref,{uid:user.uid}); tx.set(doc(db,'users',user.uid),data);
  });
  return data;
}

async function chooseImage(file, imgId) {
  const generation = imageGeneration[imgId] = (imageGeneration[imgId] || 0) + 1;
  if (!file) return;
  if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > 5*1024*1024) throw Error('PNG, JPEG veya WebP seçin (en fazla 5 MB).');
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement('canvas'), scale = Math.min(1, 800 / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.max(1,Math.round(bitmap.width*scale)); canvas.height = Math.max(1,Math.round(bitmap.height*scale));
    canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
    let image;
    for (const quality of [.8,.6,.4,.25]) { image = canvas.toDataURL('image/jpeg',quality); if (imageOK(image)) break; }
    if (!imageOK(image)) throw Error('Görsel sıkıştırıldıktan sonra çok büyük. Daha küçük bir görsel seçin.');
    if (generation !== imageGeneration[imgId]) return;
    $(imgId).src = image; $(imgId).style.display='block';
  } finally { bitmap.close(); }
}
action('prevImg', (imgId,fileId) => chooseImage($(fileId).files[0],imgId));
$('inp').addEventListener('paste', e => {
  const item = [...(e.clipboardData?.items || [])].find(x => x.type.startsWith('image/'));
  if (item) { e.preventDefault(); chooseImage(item.getAsFile(),'p-img').catch(report); }
});
action('send', async () => {
  if (!me) throw Error('Oturum açmalısınız.');
  const t = limitedText($('inp').value,4000), m = $('p-img').getAttribute('src') || '';
  if (!t && !m) return;
  if (!imageOK(m)) throw Error('Geçersiz resim.');
  await addDoc(collection(db,'messages'), {authorId:auth.currentUser.uid,t,m,n:me.displayName,p:me.pic,ts:serverTimestamp(),likes:[],dislikes:[],comments:[]});
  $('inp').value=''; $('p-img').removeAttribute('src'); $('p-img').style.display='none'; $('f-up').value='';
  imageGeneration['p-img'] = (imageGeneration['p-img'] || 0) + 1;
});
function render(items,target) {
  const fragment = document.createDocumentFragment();
  for (const [id,d] of items) {
    const card=element('div',undefined,'card'), head=element('button',undefined,'act-btn');
    head.append(picture(d.p,'avatar'),element('b','@'+d.n)); head.onclick=()=>window.openUser(d.authorId);
    const text=element('div',d.t); text.style.whiteSpace='pre-wrap'; card.append(head,text);
    if (d.m && imageOK(d.m)) { const img=picture(d.m); img.style.cssText='width:100%;border-radius:10px;margin-top:10px'; card.append(img); }
    const actions=element('div',undefined,'actions');
    for (const [type,label,values] of [['l','♥',d.likes],['d','💔',d.dislikes]]) {
      const button=element('button',`${label} ${values.length}`,'act-btn'); button.setAttribute('aria-label',type==='l'?'Beğen':'Beğenme');
      button.setAttribute('aria-pressed',String(values.includes(auth.currentUser.uid))); if (values.includes(auth.currentUser.uid)) button.style.color='#007bff';
      button.onclick=()=>window.vote(id,type); actions.append(button);
    }
    const comment=element('button',`💬 ${d.comments.length}`,'act-btn'); comment.onclick=()=>window.addComment(id); actions.append(comment); card.append(actions);
    if (d.comments.length) {
      const area=element('div',undefined,'comment-area');
      for (const c of d.comments) { const row=element('div'), who=element('button','@'+c.n+':','act-btn'); who.onclick=()=>window.openUser(c.uid); row.append(who,document.createTextNode(c.t)); area.append(row); }
      card.append(area);
    }
    fragment.append(card);
  }
  $(target).replaceChildren(fragment);
}
function load() {
  stopFeed?.(); posts.clear(); cursor=null; paged=false;
  stopFeed=onSnapshot(query(collection(db,'messages'),orderBy('ts','desc'),limit(20)),sn=>{
    for (const change of sn.docChanges()) {
      if (change.type==='removed') {
        const uid=auth.currentUser?.uid;
        // A document leaving the newest-20 window may still exist on an older page.
        getDoc(change.doc.ref).then(current=>{
          if (auth.currentUser?.uid!==uid) return;
          if (!current.exists()) posts.delete(change.doc.id); else posts.set(current.id,current.data());
          render([...posts].sort((a,b)=>(b[1].ts?.toMillis()||0)-(a[1].ts?.toMillis()||0)),'posts-list');
        }).catch(report);
      } else posts.set(change.doc.id,change.doc.data());
    }
    if (!paged && !sn.metadata.hasPendingWrites) cursor=sn.docs.at(-1);
    render([...posts].sort((a,b)=>(b[1].ts?.toMillis()||Date.now())-(a[1].ts?.toMillis()||Date.now())),'posts-list');
  },report);
}
action('morePosts', async () => {
  if (!cursor) return;
  paged=true;
  const sn=await getDocs(query(collection(db,'messages'),orderBy('ts','desc'),startAfter(cursor),limit(20)));
  for (const d of sn.docs) posts.set(d.id,d.data()); cursor=sn.docs.at(-1) || cursor;
  render([...posts].sort((a,b)=>(b[1].ts?.toMillis()||0)-(a[1].ts?.toMillis()||0)),'posts-list');
});
async function refreshPost(id) {
  const sn=await getDoc(doc(db,'messages',id)); if (sn.exists()) posts.set(id,sn.data());
  render([...posts].sort((a,b)=>(b[1].ts?.toMillis()||0)-(a[1].ts?.toMillis()||0)),'posts-list');
  if ($('profile-pg').style.display==='block' && sn.exists()) {
    if ($('profile-pg').dataset.uid===sn.data().authorId) {
      profilePosts.set(sn.id,sn.data()); render([...profilePosts],'p-li');
    }
  }
}
action('vote', async (id,type) => {
  await runTransaction(db,async tx=>{
    const ref=doc(db,'messages',id), sn=await tx.get(ref); if (!sn.exists()) throw Error('Gönderi bulunamadı.');
    const data=sn.data(), uid=auth.currentUser.uid, field=type==='l'?'likes':'dislikes', other=type==='l'?'dislikes':'likes';
    const selected=data[field].includes(uid), current=data[field].filter(x=>x!==uid);
    if (!selected && current.length>=500) throw Error('Bu gönderide tepki sınırına ulaşıldı.');
    tx.update(ref,{[field]:selected?current:[...current,uid],[other]:data[other].filter(x=>x!==uid)});
  });
  await refreshPost(id);
});
action('addComment',async id=>{
  const input=prompt('Yorumunuz (en fazla 500 karakter):'); if (input===null) return;
  const t=limitedText(input,500,true);
  await runTransaction(db,async tx=>{
    const ref=doc(db,'messages',id), sn=await tx.get(ref); if (!sn.exists()) throw Error('Gönderi bulunamadı.');
    const comments=sn.data().comments; if (comments.length>=100) throw Error('Yorum sınırına ulaşıldı.');
    tx.update(ref,{comments:[...comments,{uid:auth.currentUser.uid,n:me.displayName,t}]});
  });
  await refreshPost(id);
});
window.searchUsers = value => {
  clearTimeout(searchTimer); const generation=++searchGeneration;
  const term=value.trim().toLowerCase(); $('search-results').replaceChildren();
  if (!/^[a-z0-9_]{1,24}$/.test(term) || !me) { $('search-results').classList.add('hidden'); return; }
  searchTimer=setTimeout(async()=>{
    try {
      const sn=await getDocs(query(collection(db,'users'),orderBy('username'),where('username','>=',term),where('username','<=',term+'\uf8ff'),limit(10)));
      if (generation!==searchGeneration || !me) return;
      for (const d of sn.docs) { const u=d.data(), row=element('button','@'+u.username+' — '+u.displayName,'search-item'); row.prepend(picture(u.pic,'avatar')); row.onclick=()=>window.openUser(d.id); $('search-results').append(row); }
      $('search-results').classList.remove('hidden');
    } catch(e) { report(e); }
  },350);
};
action('openUser',async uid=>{
  const generation=++profileGeneration, u=await profile(uid); if (!u || generation!==profileGeneration) return;
  profilePosts.clear(); profileCursor=null;
  $('profile-pg').dataset.uid=uid; $('profile-pg').style.display='block'; $('p-av').src=u.pic||blankAvatar;
  $('p-un').textContent=u.displayName+' (@'+u.username+')'; $('p-bi').textContent=u.bio;
  $('edit-btn').style.display=uid===auth.currentUser.uid?'inline-block':'none'; $('p-li').replaceChildren();
  const sn=await getDocs(query(collection(db,'messages'),where('authorId','==',uid),orderBy('ts','desc'),limit(20)));
  if (generation!==profileGeneration) return;
  for (const d of sn.docs) profilePosts.set(d.id,d.data()); profileCursor=sn.docs.at(-1);
  render([...profilePosts],'p-li'); $('search-results').classList.add('hidden');
});
action('moreProfile',async()=>{
  if (!profileCursor) return;
  const generation=profileGeneration, uid=$('profile-pg').dataset.uid;
  const sn=await getDocs(query(collection(db,'messages'),where('authorId','==',uid),orderBy('ts','desc'),startAfter(profileCursor),limit(20)));
  if (generation!==profileGeneration) return;
  for (const d of sn.docs) profilePosts.set(d.id,d.data()); profileCursor=sn.docs.at(-1)||profileCursor;
  render([...profilePosts],'p-li');
});
window.openSelf=()=>window.openUser(auth.currentUser.uid);
action('openEdit',async()=>{
  me=await profile(auth.currentUser.uid); $('edit-pg').style.display='block'; $('ed-av-prev').src=me.pic||blankAvatar; $('ed-name').value=me.displayName; $('ed-bio').value=me.bio;
});
action('saveP',async()=>{
  const displayName=limitedText($('ed-name').value,40,true), bio=limitedText($('ed-bio').value,500), pic=$('ed-av-prev').getAttribute('src')===blankAvatar?'':$('ed-av-prev').getAttribute('src');
  if (!imageOK(pic)) throw Error('Geçersiz profil fotoğrafı.');
  await updateDoc(doc(db,'users',auth.currentUser.uid),{displayName,bio,pic}); me={...me,displayName,bio,pic};
  $('edit-pg').style.display='none'; await window.openUser(auth.currentUser.uid);
});
window.closeP=()=>{ ++profileGeneration; $('profile-pg').style.display='none'; };
window.closeEdit=()=>$('edit-pg').style.display='none';
action('logout',async()=>{ await signOut(auth); });

async function boot() {
  const allowedHosts = ['nappag.com','www.nappag.com','nappag-8c527-ed4d6.web.app','nappag-8c527-ed4d6.firebaseapp.com'];
  if (!local && !allowedHosts.includes(location.hostname)) {
    $('status').textContent='Bu adres uygulama için yapılandırılmamış. Yerel test için http://127.0.0.1:5000 kullanın.'; return;
  }
  if (!local && (!productionEnabled || !firebaseConfig.apiKey || !firebaseConfig.appId || firebaseConfig.projectId!==project)) {
    $('status').textContent='Firebase Web yapılandırması bekleniyor. Yerel test için http://127.0.0.1:5000 kullanın.'; return;
  }
  const cfg=local?{apiKey:'demo-key',projectId:project,authDomain:project+'.firebaseapp.com',appId:'1:123456789:web:demo'}:firebaseConfig;
  const app=initializeApp(cfg); auth=getAuth(app); db=getFirestore(app);
  if (local) { connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true}); connectFirestoreEmulator(db,'127.0.0.1',8080); }
  await setPersistence(auth,browserSessionPersistence);
  $('status').textContent=local?'Yerel test ortamı — canlı Firebase kullanılmıyor.':'';
  onAuthStateChanged(auth,async user=>{
    stopFeed?.(); stopFeed=null; me=null; ++profileGeneration; ++searchGeneration; clearTimeout(searchTimer);
    $('main-pg').classList.add('hidden'); $('auth-pg').classList.remove('hidden');
    for (const id of ['profile-pg','edit-pg']) $(id).style.display='none';
    $('posts-list').replaceChildren(); $('search-results').replaceChildren();
    if (!user) return;
    try {
      me=await ensureProfile(user); if (auth.currentUser?.uid!==user.uid) return;
      $('auth-pg').classList.add('hidden'); $('main-pg').classList.remove('hidden'); load();
    } catch(e) { report(e); await signOut(auth); }
  });
}
window.reloadPage=()=>location.reload();
for (const event of ['click','change']) {
  for (const el of document.querySelectorAll(`[data-${event}]`)) {
    const [name,args]=JSON.parse(el.dataset[event]);
    el.addEventListener(event,()=>window[name](...args));
    if (event==='click' && el.tagName!=='BUTTON') {
      el.tabIndex=0; el.setAttribute('role','button');
      el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();}});
    }
  }
}
$('src-inp').addEventListener('input',e=>window.searchUsers(e.target.value));
boot().catch(report);
