let trail=[],backing=false,leaving=false;
const salam=()=>{const h=new Date().getHours();return'Selamat '+(h<11?'pagi':h<15?'siang':h<18?'sore':'malam')};
let theme='terang';const setTheme=t=>{theme=t;document.documentElement.dataset.theme=t;try{localStorage.theme=t}catch{}};
try{setTheme(localStorage.theme||'terang')}catch{}
const MOOD=[['BAD','#f4705e'],['NOT BAD','#eab540'],['GOOD','#bfdc5e']];
function robot(){const d=document.createElement('div');d.className='robot';d.innerHTML=`<div class="r1"><i></i><i></i></div><div class="r2">${'<i></i>'.repeat(9)}</div><div class="r3"><i></i><i></i></div><b>LOADING</b>`;document.body.append(d);setTimeout(()=>d.remove(),3400)}
function openRate(oid){
  const d=document.createElement('div');d.className='rate';
  d.innerHTML=`<button class="x">✕</button><p>Bagaimana pengalaman belanjamu?</p><div class="face"><i></i><i></i><u></u></div><h1></h1><input type="range" min="0" max="2" value="2"><div class="row"><small>Bad</small><small>Not bad</small><small>Good</small></div><textarea placeholder="Catatan" hidden></textarea><div class="row"><button class="n">Tambah catatan</button><button class="dark k">Kirim →</button></div>`;
  document.body.append(d);const r=d.querySelector('input'),t=d.querySelector('textarea');
  const set=()=>{d.dataset.m=r.value;d.style.background=MOOD[r.value][1];d.querySelector('h1').textContent=MOOD[r.value][0]};r.oninput=set;set();
  d.querySelector('.x').onclick=()=>d.remove();d.querySelector('.n').onclick=()=>{t.hidden=false;t.focus()};
  d.querySelector('.k').onclick=async()=>{check(await db.from('reviews').insert({order_id:oid,rating:+r.value+1,note:t.value}));d.remove();render()};
}
let py=null,pd=0;const cord=document.createElement('div');cord.className='cord';cord.innerHTML='<i></i>';document.body.append(cord);
const pull=h=>{cord.style.height=h+'px';cord.classList.toggle('show',h>0)};
let px=0;addEventListener('touchstart',e=>{py=scrollY<=0&&me&&['home','explore','fav'].includes(view)&&!e.target.closest('.overlay,.rate,.swipe,.pills')?e.touches[0].clientY:null;px=e.touches[0].clientX;pd=0},{passive:true});
addEventListener('touchmove',e=>{if(py==null)return;const t=e.touches[0],dy=t.clientY-py,dx=Math.abs(t.clientX-px);if(pd==0){if(dx<12&&Math.abs(dy)<12)return;if(dy<dx*1.8){py=null;return}}pd=Math.max(1,dy);cord.style.transition='none';pull(Math.min(200,pd*.6));cord.classList.toggle('ready',pd*.6>90)},{passive:true});
addEventListener('touchend',async()=>{if(py==null)return;py=null;cord.style.transition='height .6s cubic-bezier(.3,2,.4,1)';if(pd*.6>90){pull(70);cord.classList.add('lit');try{await refresh()}catch{}setTimeout(()=>{pull(0);cord.className='cord'},700)}else pull(0)});
const LOGO='<svg class="logo" viewBox="0 0 48 48" aria-label="Logo Bobo"><path d="M16 17v-3a8 8 0 0116 0v3" fill="none" stroke="#1d1c20" stroke-width="3.5"/><rect x="5" y="15" width="38" height="30" rx="13" fill="#b18cf5"/><circle cx="18" cy="28" r="2.8"/><circle cx="30" cy="28" r="2.8"/><path d="M18 35q6 5 12 0" fill="none" stroke="#1d1c20" stroke-width="2.8" stroke-linecap="round"/></svg>';
const TABS=[['home','⌂','Home'],['explore','◎','Explore'],['cart','🛒','Cart'],['fav','♡','Favorite'],['account','☺','Akun']];
document.body.insertAdjacentHTML('beforeend',`<nav hidden><i><svg viewBox="0 0 110 76" preserveAspectRatio="none"><path d="M0 0C20 0 18 8 23 19C29 34 40 41 55 41S81 34 87 19C92 8 90 0 110 0V76H0Z"/></svg><b></b></i>${TABS.map(([v,i,l])=>`<button data-a="nav" data-id="${v}"><span>${i}</span>${l}</button>`).join('')}</nav><div class="splash">${LOGO}<b>Bobo Online Store</b></div>`);
let last;
function drawNav(){const n=document.querySelector('nav'),x=Math.max(0,TABS.findIndex(t=>t[0]==(view=='detail'?[...trail].reverse().find(v=>TABS.some(t=>t[0]==v))||'home':view=='admin'?'account':view)));n.hidden=false;const i=n.querySelector('i');i.classList.toggle('none',x<0);if(x>=0)i.style.left=`calc(8px + (100% - 16px) * ${(x+.5)/5})`;n.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i==x));
  const m=document.querySelector('#app');if(last!=view){if(view=='home')trail=[];else if(last&&!backing)trail.push(last);last=view;m.classList.remove('enter');void m.offsetWidth;m.classList.add('enter');scrollTo(0,0)}}
const header=()=>{const h=new Date().getHours(),s=h<11?'pagi':h<15?'siang':h<18?'sore':'malam';return`<header>${LOGO}<div class="grow"><b>Bobo Online Store</b><br><small>Belanja dari rumah</small></div><img class="avatar" src="${esc(me.photo)}" alt="Akun" data-a="nav" data-id="account"></header>`};
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input,textarea'))e.preventDefault()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a=add],[data-a=addq]');if(!b)return;const img=b.closest('.card,.hero-card,.panel .row,.stack article')?.querySelector('img');if(!img)return;
  const r=img.getBoundingClientRect(),c=img.cloneNode();c.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;object-fit:contain;z-index:25;pointer-events:none`;document.body.append(c);
  c.animate([{},{transform:`translate(${innerWidth/2-r.left-r.width/2}px,${innerHeight-100-r.top-r.height/2}px) scale(.15) rotate(30deg)`,opacity:.4}],{duration:650,easing:'cubic-bezier(.5,-.3,.7,1)'}).onfinish=()=>c.remove()},true);
const db=supabase.createClient(SUPABASE_URL,SUPABASE_KEY),$=s=>document.querySelector(s);
const rp=n=>'Rp'+Number(n).toLocaleString('id-ID');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const load=(k,d)=>{try{return JSON.parse(localStorage[k])}catch{return d}};
let user,me,admin,products=[],delivery=false,view='home',cat='Semua',q='',cart=load('cart',{}),fav=load('fav',[]),cur,qty=1;
const CATS=['Makanan','Minuman','Snack','Sembako','Perawatan','Rumah Tangga','Lainnya'];
const check=r=>{if(r.error){alert(r.error.message);throw r.error}return r.data};
async function init(){
  user=(await db.auth.getSession()).data.session?.user;
  if(!user){document.body.className='intro';$('#app').innerHTML=`<div class="brand">${LOGO}<b>Bobo Online Store</b></div><div class="stage">${[['Keripik Kentang','Rp12.000','#e3d0fb','🍟'],['Air Mineral','Rp4.000','#bcd6ff','💧']].map(([n,p,c,i],x)=>`<div class="float f${x}"><div style="background:${c}"><b>${n}</b><span>${i}</span></div><small>${p}</small><em>Add To Cart</em></div>`).join('')}<i class="bub b0">🛒</i><i class="bub b1">♥</i></div>
  <h1>Your Favorite<br>Needs, <span class="thin">Anytime</span></h1><p><small>Belanja dari rumah di Bobo Online Store.</small></p><button class="dark full big" data-a="login"><img class="g" src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="">Lanjutkan dengan Google</button><p style="text-align:center;margin-top:12px"><a class="priv" href="privasi.html"><small>Kebijakan Privasi</small></a></p>`;return}
  if(sessionStorage.robot){delete sessionStorage.robot;robot()}
  me=check(await db.from('profiles').select().eq('id',user.id).maybeSingle());
  if(!me)return profileForm();
  admin=check(await db.rpc('is_admin'));await refresh();
}
let sold={};
const pick=l=>CATS.flatMap(c=>l.filter(p=>p.category==c&&p.available).sort((a,b)=>(sold[b.id]||0)-(sold[a.id]||0)||a.r-b.r).slice(0,2));
const seed={};
const snapshot=()=>JSON.stringify([products.map(p=>[p.id,p.name,p.price,p.available,p.image]),delivery,sold]);
let syncing=false;
async function sync(){
  if(syncing||!me)return;syncing=true;
  try{const before=snapshot();await load_data();if(view=='home'&&before!=snapshot())render()}catch{}
  syncing=false;
}
async function refresh(){await load_data();render()}
async function load_data(){
  products=check(await db.from('products').select().eq('active',true).order('created_at',{ascending:false}));
  delivery=check(await db.from('settings').select().single()).delivery;
  sold=Object.fromEntries(((await db.rpc('popular')).data||[]).map(x=>[x.id,x.n]));products.forEach(p=>p.r=seed[p.id]??=Math.random());}
function profileForm(){
  $('#sheet').innerHTML=`<div class="overlay"><form class="pop" id="pf">${LOGO}<h2>Kenalan dulu, yuk</h2>
  <input name="name" placeholder="Nama sesuai KTP" required>
  <textarea name="ktp_address" placeholder="Alamat sesuai KTP" required></textarea>
  <textarea name="ship_address" placeholder="Alamat pengiriman" required></textarea>
  <input name="wa" type="tel" placeholder="No. WhatsApp (08…)" pattern="(\\+?62|0)8[0-9]{7,12}" required>
  <label class="upload">📷 <span>Pilih foto profil</span><input name="photo" type="file" accept="image/*" required></label>
  <small>Data dipakai hanya untuk memproses pesananmu.</small><button class="dark full">Simpan</button></form></div>`;
}
async function shrink(file,size){
  const b=await createImageBitmap(file),s=Math.min(1,size/Math.max(b.width,b.height)),c=document.createElement('canvas');
  c.width=b.width*s;c.height=b.height*s;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return c;
}
async function studio(file,onP){
  const {removeBackground}=await import('https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm');
  const dl={},small=await new Promise(r=>shrink(file,512).then(c=>c.toBlob(r,'image/png')));
  const img=await createImageBitmap(await removeBackground(small,{model:'isnet_quint8',progress:(k,c,t)=>{if(!t)return;if(k.startsWith('fetch')){dl[k]=[c,t];const v=Object.values(dl);onP(70*v.reduce((a,x)=>a+x[0],0)/v.reduce((a,x)=>a+x[1],0))}else onP(70+25*c/t)}}));
  const t=document.createElement('canvas');t.width=t.height=64;const tx=t.getContext('2d');tx.drawImage(img,0,0,64,64);
  const d=tx.getImageData(0,0,64,64).data;let x=0,y=0;
  for(let i=0;i<d.length;i+=4){if(d[i+3]<200)continue;const [r,g,b]=[d[i],d[i+1],d[i+2]],mx=Math.max(r,g,b),mn=Math.min(r,g,b),c=mx-mn;if(c<30)continue;
    const h=(mx==r?(g-b)/c:mx==g?(b-r)/c+2:(r-g)/c+4)*Math.PI/3;x+=Math.cos(h)*c;y+=Math.sin(h)*c}
  const hue=x||y?(Math.atan2(y,x)*180/Math.PI+360)%360:265,color=`hsl(${hue} 75% 85%)`;
  const c=document.createElement('canvas');c.width=c.height=450;const k=c.getContext('2d');k.scale(.5625,.5625);
  k.fillStyle=color;k.fillRect(0,0,800,800);const s=Math.min(700/img.width,700/img.height),w=img.width*s,h=img.height*s;
  k.shadowColor='#0004';k.shadowBlur=30;k.shadowOffsetY=18;k.drawImage(img,(800-w)/2,(800-h)/2,w,h);
  return{color,blob:await new Promise(r=>c.toBlob(r,'image/webp',.85))};
}
const ICON={Semua:'✦',Makanan:'🍜',Minuman:'🥤',Snack:'🍿',Sembako:'🌾',Perawatan:'🧴','Rumah Tangga':'🧹',Lainnya:'🛍'};
const card=p=>`<article class="card" style="background:${esc(p.color)}" data-a="open" data-id="${p.id}"><div><b class="nm">${esc(p.name)}</b><br><span class="tag">${p.available?esc(p.category):'Habis'}</span></div><img src="${esc(p.image)}" alt=""><b class="pr">${rp(p.price)}</b><button class="dark bag" data-a="add" data-id="${p.id}" aria-label="Tambah">🛒</button></article>`;
const TONE={Makanan:'#df8238',Minuman:'#4f86cc',Snack:'#8a67d4',Sembako:'#5e9e44',Perawatan:'#bd66c2','Rumah Tangga':'#e96a4c',Lainnya:'#e0575c'};
let opened;
const wallet=l=>`<div class="stack">${l.map(p=>`<article class="${opened==p.id?'open':''}" style="--c:${esc(p.color)}" data-a="pick" data-id="${p.id}"><div class="top"><span class="ic">${ICON[p.category]||'🛍'}</span><div class="grow"><b>${esc(p.name)}</b><br><small>${rp(p.price)} · ${p.available?'Tersedia':'Habis'}</small></div><i>•••</i></div><div class="body"><img src="${esc(p.image)}" alt=""><div class="row"><button data-a="open" data-id="${p.id}">Lihat detail</button><button class="dark" data-a="add" data-id="${p.id}">+ Keranjang</button></div></div></article>`).join('')}</div>`;
const items=()=>Object.entries(cart).map(([id,n])=>({p:products.find(p=>p.id==id),n})).filter(i=>i.p);
function add(id,n){const p=products.find(p=>p.id==id);cart[id]=p.available?Math.max(0,(cart[id]||0)+n):0;if(!cart[id])delete cart[id];localStorage.cart=JSON.stringify(cart)}
function render(){
  document.body.className='';const list=products.filter(p=>(cat=='Semua'||p.category==cat)&&p.name.toLowerCase().includes(q));
  const pills=`<div class="pills">${['Semua',...CATS].map(c=>`<button class="${c==cat?'dark':''}" data-a="cat" data-id="${c}">${ICON[c]}<small>${c}</small></button>`).join('')}</div>`;
  const grid=l=>`<div class="grid">${l.map(card).join('')||'<p>Belum ada produk di sini.</p>'}</div>`;
  let h='';
  if(view=='home')h=`<div class="row"><h1>${salam()},<br><span class="thin">${esc(me.name.split(' ')[0])} 👋</span></h1></div>${pills}<h2>${cat} <b>Collections</b></h2><div class="swipe">${list.slice(0,6).map(card).join('')}</div>
    <h2>Discover</h2><div class="tiles"><button data-a="nav" data-id="explore" style="background:#f2a93b">Paling<br>Favorit</button><button data-a="nav" data-id="explore" style="background:#35b4f0">Produk<br>Terbaru</button></div>${list.length?'<h2>Rekomendasi Untukmu</h2>'+wallet(pick(list)):''}`;
  if(view=='explore')h=`<h1 class="thin"><b>${cat=='Semua'?'Explore':cat}</b><br>Collections</h1><input id="q" type="search" placeholder="Search here" value="${esc(q)}">${pills}<p><small>${list.length} items</small></p>${grid(list)}`;
  if(view=='fav')h=`<h1>Favorit</h1><br>${grid(products.filter(p=>fav.includes(p.id)))}`;
  if(view=='detail')h=`<div class="detail"><div class="row"><button data-a="nav" data-id="home">‹</button><small>${esc(cur.name)}</small><button data-a="fav">${fav.includes(cur.id)?'♥':'♡'}</button></div><div class="amount">${rp(cur.price)}<br><small>${cur.available?'Tersedia':'Habis'}</small><br><small class="src">Sebagian foto produk: Open Food Facts (CC BY-SA)</small></div>
    <div class="hero-card" style="background:${esc(cur.color)}"><img src="${esc(cur.image)}" alt=""><div class="row step"><button data-a="qty" data-id="-1">−</button><h1>${qty}</h1><button data-a="qty" data-id="1">+</button></div><button class="dark full big" data-a="addq">Add To Cart, ${rp(cur.price*qty)}</button></div></div>`;
  if(view=='cart'){const it=items();h=`<div class="row"><h1>Cart</h1><span class="count">${it.length}</span></div><div class="panel">${it.map(({p,n})=>`<div class="row"><img class="dot" src="${esc(p.image)}" alt=""><span class="grow">${esc(p.name)}<br><button class="mini" data-a="less" data-id="${p.id}">−</button> ${n} <button class="mini" data-a="add" data-id="${p.id}">+</button></span><span class="price">${rp(p.price*n)}</span></div>`).join('')||'Keranjang masih kosong.'}<div class="total"><small>Total Amount</small><br>${rp(it.reduce((s,i)=>s+i.p.price*i.n,0))}</div></div>
    ${it.length?`<form id="co"><select name="method"><option value="pickup">Ambil di toko / Store pickup</option>${delivery?'<option value="delivery">Diantar / Delivery</option>':''}</select>${delivery?'':'<small>Delivery belum tersedia / not available.</small>'}
    <select name="pay" id="pay"><option value="cod">COD (bayar saat terima)</option><option value="qris">QRIS</option></select><div id="qr" hidden><img class="qris" src="qris.png" alt="QRIS ESON SPACE"><small>Atas nama ESON SPACE. Setelah pesanan dibuat, upload bukti bayar di halaman Akun (batas 24 jam).</small></div><button class="full big pay">Make Payment <span>→</span></button></form>`:''}`}
  if(view=='account')h=`<h1>Akun</h1><p>${esc(me.name)}<br>${esc(me.wa)}<br>${esc(me.ship_address)}</p><h2>Pesanan</h2><div id="orders"></div><h2>Tema</h2><div class="themes">${[['terang','Terang','#f7f5fa,#b18cf5'],['peach','Peach Steel','#fe8254,#3f5a62'],['glass','Glass','#e3202b,#12060a']].map(([k,n,c])=>`<button data-a="theme" data-id="${k}" class="${theme==k?'sel':''}"><i style="background:linear-gradient(135deg,${c})"></i>${n}${theme==k?' ✓':''}</button>`).join('')}</div>${admin?'<button class="dark full" data-a="nav" data-id="admin">Kelola toko</button>':''}<button class="full" data-a="logout">Keluar</button>`;
  if(view=='admin')h=`<h1>Kelola toko</h1><label class="row"><span>Delivery tersedia</span><input style="width:24px" type="checkbox" id="dv" ${delivery?'checked':''}></label>
    <h2>Tambah produk</h2><form id="np"><input name="name" placeholder="Nama produk" required><button type="button" class="full" data-a="find">🔎 Cari foto otomatis</button><div id="found"></div><small>Atau pakai kamera:</small><label class="upload">📸 <span>Foto produk</span><input name="photo" type="file" accept="image/*" capture="environment"></label><small>Taruh produk di meja, tanpa dipegang.</small><div id="prev"></div><input name="price" type="number" min="0" placeholder="Harga (Rp)" required><select name="category">${CATS.map(c=>`<option>${c}</option>`).join('')}</select><button class="dark full">Tayangkan</button></form>
    <h2>Ketersediaan</h2>${products.map(p=>`<div class="row av"><span>${esc(p.name)}</span><label class="sw"><input type="checkbox" data-avail="${p.id}" ${p.available?'checked':''}>Tersedia</label><button data-a="hide" data-id="${p.id}">Sembunyikan</button></div>`).join('')}<div id="orders"></div>`;
  const n=items().reduce((s,i)=>s+i.n,0);
  $('#app').innerHTML=header()+h+(n&&['home','explore','fav'].includes(view)?`<button class="dark cartbar row" data-a="nav" data-id="cart"><i class="count">${n}</i><span class="grow">Cart<br><small>${n} item</small></span><span>${items().slice(0,4).map(i=>`<img src="${esc(i.p.image)}" alt="">`).join('')}</span></button>`:'');drawNav();if(view=='admin')restore();
  if(view=='detail'||view=='cart')$('.cartbar')?.remove();
  if(view=='account'||view=='admin')orders();
}
async function orders(){
  const adm=view=='admin';await db.rpc('expire_orders');
  let r=db.from('orders').select('*,profiles(name,wa,ship_address)').order('created_at',{ascending:false}).limit(50);if(!adm)r=r.eq('user_id',user.id);
  const data=check(await r),rv=(await db.from('reviews').select()).data||[],el=$('#orders');if(!el)return;
  const info=o=>`<b>#${o.id} ${rp(o.total)}</b> <span class="st">${o.status}</span><br>${o.items.map(i=>`${i.qty}× ${esc(i.name)}`).join(', ')}<br><small>${o.method=='pickup'?'Ambil di toko':'Delivery'}, ${o.pay.toUpperCase()}</small>`;
  const who=o=>`<br>${esc(o.profiles.name)}, ${esc(o.profiles.wa)}<br>${esc(o.profiles.ship_address)}`;
  if(!adm){el.innerHTML=data.map(o=>`<div class="order">${info(o)}${o.status=='menunggu bukti'?`${o.note?`<p class="warn">Ditolak: ${esc(o.note)}</p>`:''}<img class="qris" src="qris.png" alt="QRIS ESON SPACE"><label class="upload">🧾 <span>Upload bukti bayar (JPG/PNG)</span><input type="file" accept="image/jpeg,image/png" data-proof="${o.id}"></label><small>Batas: ${new Date(o.due).toLocaleString('id-ID')}</small>`:''}${o.status=='selesai'&&!rv.some(x=>x.order_id==o.id)?`<button class="dark full" data-a="rate" data-id="${o.id}">Beri ulasan</button>`:''}</div>`).join('')||'<p>Belum ada pesanan.</p>';return}
  const wait=data.filter(o=>o.status=='menunggu persetujuan');
  el.innerHTML=`<h2>Menunggu persetujuan (${wait.length})</h2><p class="warn">Cek dulu uang masuk di GoPay Merchant sebelum menyetujui.</p>${wait.map(o=>`<div class="order">${info(o)}${who(o)}<img class="qris" src="${esc(o.proof)}" alt="Bukti bayar"><input id="why${o.id}" placeholder="Alasan jika ditolak"><div class="row"><button data-a="no" data-id="${o.id}">Tolak</button><button class="dark" data-a="ok" data-id="${o.id}">Setujui</button></div></div>`).join('')}
  <h2>Ulasan pelanggan</h2>${rv.map(x=>`<p class="order"><b>${MOOD[x.rating-1][0]}</b> · pesanan #${x.order_id}<br>${esc(x.note)}</p>`).join('')||'<p>Belum ada ulasan.</p>'}<h2>Semua pesanan</h2>${data.map(o=>`<div class="order">${info(o)}${who(o)}<select data-order="${o.id}">${[...new Set([o.status,...(o.status.startsWith('menunggu')?[]:['disiapkan','selesai']),'batal'])].map(s=>`<option ${s==o.status?'selected':''}>${s}</option>`).join('')}</select></div>`).join('')}`;
}
let shot;
document.onclick=async e=>{
  const el=e.target.closest('[data-a]');if(!el)return;const{a,id}=el.dataset;
  if(a=='rate')return openRate(+id);
  if(a=='theme')setTheme(id);
  if(a=='find')return findPhoto(el);
  if(a=='pickimg')return pickPhoto(el);
  if(a=='update')return checkUpdate(el);
  if(a=='start')return $('#sheet').innerHTML=`<div class="overlay"><div class="pop"><h2>Masuk dulu, yuk</h2><button class="dark full big" data-a="login"><img class="g" src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="">Lanjutkan dengan Google</button></div></div>`;
  if(a=='login'){$('#sheet').innerHTML='';sessionStorage.robot=1}
  if(a=='login')return db.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin}});
  if(a=='logout'){await db.auth.signOut();localStorage.removeItem('cart');localStorage.removeItem('fav');cart={};fav=[];user=me=null;admin=false;view='home';last=null;trail=[];$('#app').innerHTML='';document.querySelector('nav').hidden=true;return init()}
  if(a=='nav'){view=id;if(id=='home')setTimeout(sync,400)}
  if(a=='cat')cat=id;
  if(a=='pick'){opened=opened==id?null:id;document.querySelectorAll('.stack article').forEach(x=>x.classList.toggle('open',x.dataset.id==opened));if(opened)setTimeout(()=>el.scrollIntoView({behavior:'smooth',block:'center'}),420);return}
  if(a=='open'){cur=products.find(p=>p.id==id);qty=1;view='detail';if(document.startViewTransition){el.style.viewTransitionName='hero';document.startViewTransition(()=>{el.style.viewTransitionName='';render();scrollTo(0,0)});return}}
  if(a=='qty')qty=Math.max(1,qty+ +id);
  if(a=='add')add(id,1);if(a=='less')add(id,-1);
  if(a=='addq'){add(cur.id,qty);view='home'}
  if(a=='fav'){fav=fav.includes(cur.id)?fav.filter(i=>i!=cur.id):[...fav,cur.id];localStorage.fav=JSON.stringify(fav)}
  if(a=='ok')check(await db.from('orders').update({status:'dibayar',note:null}).eq('id',id));
  if(a=='no')check(await db.from('orders').update({status:'menunggu bukti',proof:null,note:$('#why'+id).value||'Bukti tidak sesuai',due:new Date(Date.now()+864e5).toISOString()}).eq('id',id));
  if(a=='hide'){check(await db.from('products').update({active:false}).eq('id',id));return refresh()}
  render();
};
document.oninput=e=>{if(e.target.id=='q'){q=e.target.value.toLowerCase();render();const i=$('#q');i.focus()}};
document.onchange=async e=>{const t=e.target;
  if(t.closest('.upload'))t.previousElementSibling.textContent='Foto terpilih ✓';
  if(t.id=='pay')$('#qr').hidden=t.value!='qris';
  if(t.id=='dv'){check(await db.from('settings').update({delivery:t.checked}).eq('id',1));delivery=t.checked}
  if(t.dataset.avail){check(await db.from('products').update({available:t.checked}).eq('id',t.dataset.avail));await refresh()}
  if(t.dataset.proof){const img=(await shrink(t.files[0],900)).toDataURL('image/jpeg',.8);check(await db.rpc('upload_proof',{oid:+t.dataset.proof,img}));render()}
  if(t.dataset.order)check(await db.from('orders').update({status:t.value}).eq('id',t.dataset.order));
  if(t.name=='photo'&&t.form.id=='np'&&t.files[0])await process(t.files[0]);
};
document.onsubmit=async e=>{e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f)),b=f.querySelector('button');b.disabled=true;
  try{
    if(f.id=='pf'){v.photo=(await shrink(v.photo,200)).toDataURL('image/jpeg',.8);check(await db.from('profiles').insert({...v,id:user.id}));$('#sheet').innerHTML='';await init()}
    if(f.id=='co'){const id=check(await db.rpc('place_order',{cart,p_method:v.method,p_pay:v.pay}));cart={};localStorage.cart='{}';view='account';alert(`Pesanan #${id} dibuat`);await refresh()}
    if(f.id=='np')await publish(f,v);
  }finally{b.disabled=false}
};
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
init();
let sx;document.ontouchstart=e=>sx=e.touches[0].clientX;
document.ontouchend=e=>{const d=e.changedTouches[0].clientX-sx;if(view!='detail'||Math.abs(d)<70)return;const i=products.findIndex(p=>p.id==cur.id);cur=products[(i+(d<0?1:-1)+products.length)%products.length];qty=1;render()};
const VERSI='v.2.3';
document.addEventListener('click',e=>{
  if(e.target.closest('header .logo,.brand'))document.body.insertAdjacentHTML('beforeend',`<div class="overlay" id="info"><div class="pop">${LOGO}<h2>Bobo Online Store</h2><p><small>${VERSI}</small></p><div class="log"><b>Ditambahkan</b><ul><li>Peningkatan fitur</li></ul><b>Diperbaiki</b><ul><li>Perbaikan bug dan peningkatan performa</li></ul></div><button class="full" data-a="update">Check update</button><p><small>Developed by Eson Studio</small></p></div></div>`);
  else if(e.target.id=='info')e.target.remove();
});
function loader(box){
  box.innerHTML='<div class="ld"><div class="orb"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/></svg><b>0%</b></div><small>AI sedang merapikan foto…</small></div>';
  let p=0;const orb=box.querySelector('.orb'),b=orb.querySelector('b'),set=v=>{p=Math.max(p,Math.min(99,Math.round(v)));b.textContent=p+'%'};
  const id=setInterval(()=>set(p+(p<95?1:0)),900),stop=()=>clearInterval(id);
  return{set,stop,done:()=>{stop();orb.classList.add('ok');b.textContent='✓';return new Promise(r=>setTimeout(r,900))}};
}
async function checkUpdate(el){
  el.textContent='Mengecek…';
  try{const t=await(await fetch('app.js',{cache:'no-store'})).text(),v=t.match(/const VERSI='(v[\d.]+)'/)[1];
    if(v==VERSI){el.textContent='Sudah versi terbaru ✓';return}
    el.textContent='Memperbarui ke '+v+'…';
    for(const k of await caches.keys())await caches.delete(k);
    for(const r of await navigator.serviceWorker.getRegistrations())await r.update();
    location.reload();
  }catch{el.textContent='Gagal cek, periksa internet'}
}

const arm=()=>{if(me&&history.state?.g!==1)history.pushState({g:1},'')};
addEventListener('click',()=>{leaving=false;arm()},true);
addEventListener('popstate',()=>{
  if(!me)return;if(leaving){history.back();return}
  if(working){if(!confirm('Batalkan proses foto?')){history.pushState({g:1},'');return}job++;working=false;stage=null}
  history.pushState({g:1},'');
  const open=document.querySelector('#info,.rate,#exit');if(open){open.remove();return}
  if(view!='home'){view=trail.pop()||'home';if(view=='detail'&&!cur)view='home';backing=true;render();backing=false;return}
  document.body.insertAdjacentHTML('beforeend',`<div class="overlay" id="exit"><div class="pop">${LOGO}<h2>Mau keluar dari toko?</h2><p><small>Masih banyak yang bisa dilihat, lho.</small></p><button class="dark full big" id="stay">Lanjut Belanja</button><button class="full quit" id="quit">Keluar</button></div></div>`);
  document.querySelector('#stay').onclick=()=>document.querySelector('#exit').remove();
  document.querySelector('#quit').onclick=e=>{e.stopPropagation();leaving=true;e.target.textContent='Tekan kembali sekali lagi';window.close();history.back()};
});

let job=0,working=false,stage=null,draft={};
const goBtn=()=>{const g=$('#np button.dark');if(g)g.disabled=working};
async function original(file){
  const img=await shrink(file,420),c=document.createElement('canvas');c.width=c.height=450;const k=c.getContext('2d');
  k.fillStyle='#e3d0fb';k.fillRect(0,0,450,450);k.drawImage(img,(450-img.width)/2,(450-img.height)/2);
  return{color:'#e3d0fb',url:c.toDataURL('image/jpeg',.7),blob:await new Promise(r=>c.toBlob(r,'image/webp',.7))};
}
async function process(file){
  const me_=++job,box=document.createElement('div');stage=box;$('#prev').replaceChildren(box);shot=null;working=true;goBtn();
  const inner=document.createElement('div');box.append(inner);const ld=loader(inner);
  const show=r=>{shot=r;working=false;box.innerHTML=`<img class="qris" src="${r.url||URL.createObjectURL(r.blob)}" alt="Hasil foto">`;goBtn()};
  const help=()=>{const d=document.createElement('div');d.className='row';d.innerHTML='<button type="button">Coba lagi</button><button type="button">Pakai foto asli</button>';
    d.children[0].onclick=()=>process(file);d.children[1].onclick=async()=>{const n=++job;ld.stop();const r=await original(file);if(n==job)show(r)};box.append(d)};
  const slow=setTimeout(()=>{if(me_==job&&working)help()},25000);
  try{const r=await studio(file,ld.set);if(me_!=job)return;await ld.done();if(me_==job)show(r)}
  catch{if(me_!=job)return;ld.stop();working=false;inner.textContent='Gagal memproses. Cek internet.';if(!box.querySelector('.row'))help();goBtn()}
  finally{clearTimeout(slow);if(me_!=job)ld.stop()}
}
function restore(){
  const f=$('#np');if(!f)return;for(const[k,v]of Object.entries(draft))if(f.elements[k])f.elements[k].value=v;
  if(stage&&(working||shot))$('#prev').replaceChildren(stage);goBtn();
}
document.addEventListener('input',e=>{if(e.target.form?.id=='np'&&e.target.type!='file')draft[e.target.name]=e.target.value});
document.addEventListener('change',e=>{if(e.target.name=='category')draft.category=e.target.value});
async function findPhoto(el){
  const q=el.form.name.value.trim(),box=$('#found');if(!q)return alert('Ketik nama produk dulu');
  const size=(q.match(/\d+([.,]\d+)?\s*(mg|ml|kg|g|l)\b/i)||[''])[0],norm=x=>String(x||'').toLowerCase().replace(/\s/g,'');
  el.disabled=true;box.textContent='Mencari…';
  try{
    const u='https://world.openfoodfacts.org/cgi/search.pl?search_simple=1&action=process&json=1&page_size=20&fields=product_name,quantity,image_front_url&search_terms='+encodeURIComponent(q.replace(size,'').trim());
    const r=await(await fetch(u)).json(),l=r.products.filter(p=>p.image_front_url).sort((a,b)=>(norm(b.quantity)==norm(size))-(norm(a.quantity)==norm(size))).slice(0,6);
    box.innerHTML=l.length?`<div class="hits">${l.map(p=>`<button type="button" data-a="pickimg" data-id="${esc(p.image_front_url)}"><img src="${esc(p.image_front_url)}" alt=""><small>${esc(p.product_name)} ${esc(p.quantity)}</small></button>`).join('')}</div>`:'Tidak ketemu. Pakai kamera ya.';
  }catch{box.textContent='Pencarian gagal. Coba lagi sebentar, atau pakai kamera.'}
  el.disabled=false;
}
async function pickPhoto(el){
  const form=el.closest('form');$('#found').innerHTML='';
  try{await process(await(await fetch(el.dataset.id)).blob())}catch{$('#prev').textContent='Foto gagal diambil. Pilih yang lain.'}
}

async function publish(f,v){
  if(!shot)return alert('Pilih foto dulu');
  const d=document.createElement('div');d.className='busy';d.innerHTML='<div class="pop"><div class="spin"></div><h2>Mengunggah foto…</h2><small>Jangan tutup aplikasi.</small></div>';
  document.body.append(d);const say=t=>d.querySelector('h2').textContent=t;
  const wait=q=>Promise.race([q,new Promise((_,no)=>setTimeout(()=>no(new Error('Terlalu lama, sinyal mungkin lemah. Cek daftar Ketersediaan sebelum mencoba lagi.')),60000))]).then(r=>{if(r.error)throw r.error;return r});
  try{
    const path=`${Date.now()}.${shot.blob.type.split('/')[1]}`;
    await wait(db.storage.from('products').upload(path,shot.blob));say('Menyimpan produk…');delete v.photo;
    await wait(db.from('products').insert({...v,color:shot.color,image:db.storage.from('products').getPublicUrl(path).data.publicUrl}));
    d.querySelector('.spin').className='spin ok';say('Produk tayang');draft={};stage=null;d.querySelector('small').textContent='';shot=null;
    await new Promise(r=>setTimeout(r,1000));d.remove();await refresh();
  }catch(e){d.querySelector('.spin').remove();say('Gagal tayang');d.querySelector('small').textContent=e.message;
    d.querySelector('.pop').insertAdjacentHTML('beforeend','<button class="dark full">Tutup</button>');d.querySelector('button').onclick=()=>d.remove()}
}
