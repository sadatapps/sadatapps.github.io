(function(){
var D=null,$=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))},M=$('#app');
var SV={
android:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M17.6 9.48l1.84-3.18a.38.38 0 0 0-.66-.38l-1.86 3.22A11.4 11.4 0 0 0 12 8.1c-1.75 0-3.4.37-4.92 1.04L5.22 5.92a.38.38 0 0 0-.66.38L6.4 9.48A10.8 10.8 0 0 0 1 18h22a10.8 10.8 0 0 0-5.4-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"/></svg>',
windows:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 5.5l7.5-1v7H3zm0 13l7.5 1v-7H3zm8.5 1.1L21 21v-8.5h-9.5zm0-15.2v7.1H21V3z"/></svg>',
ios:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.4 12.6c0-2.5 2-3.6 2.1-3.7a4.6 4.6 0 0 0-3.6-2c-1.5-.2-3 .9-3.7.9-.8 0-2-.9-3.2-.8A4.8 4.8 0 0 0 4 9.4c-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.2.8 2.1-1.2 2.9-2.4a10 10 0 0 0 1.3-2.7 4.2 4.2 0 0 1-2.3-3.9zM14 5.3A4.2 4.2 0 0 0 15 2a4.4 4.4 0 0 0-2.9 1.5 4 4 0 0 0-1 3.1A3.6 3.6 0 0 0 14 5.3z"/></svg>',
web:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-3a15 15 0 0 0-1.3-3.9A8 8 0 0 1 18.9 8zM12 4a13 13 0 0 1 1.9 4h-3.8A13 13 0 0 1 12 4zM4.3 14a8 8 0 0 1 0-4h3.4a16 16 0 0 0 0 4zm.8 2h3a15 15 0 0 0 1.3 3.9A8 8 0 0 1 5.1 16zm3-8h-3a8 8 0 0 1 4.3-3.9A15 15 0 0 0 8.1 8zM12 20a13 13 0 0 1-1.9-4h3.8A13 13 0 0 1 12 20zm2.3-6H9.7a14 14 0 0 1 0-4h4.6a14 14 0 0 1 0 4zm.3 5.9a15 15 0 0 0 1.3-3.9h3a8 8 0 0 1-4.3 3.9zm1.7-5.9a16 16 0 0 0 0-4h3.4a8 8 0 0 1 0 4z"/></svg>',
dl:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 3a1 1 0 0 1 1 1v9.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 1 1 1.4-1.4l3.3 3.3V4a1 1 0 0 1 1-1zM5 19h14a1 1 0 1 1 0 2H5a1 1 0 1 1 0-2z"/></svg>',
share:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M18 16a3 3 0 0 0-2.4 1.2l-6.7-3.4a3 3 0 0 0 0-1.6l6.7-3.4A3 3 0 1 0 15 7l-6.7 3.4a3 3 0 1 0 0 3.2L15 17a3 3 0 1 0 3-1z"/></svg>'};
SV.play='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M8 5.1v13.8a1 1 0 0 0 1.5.9l10.8-6.9a1 1 0 0 0 0-1.7L9.5 4.2A1 1 0 0 0 8 5.1z"/></svg>';SV.pdf='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm0 2.5L17.5 8H14zM8 13h8v1.6H8zm0 3.2h8v1.6H8zM8 9.8h4v1.6H8z"/></svg>';SV.mac=SV.ios;SV.linux=SV.web;
SV.globe='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-3a15 15 0 0 0-1.3-3.9A8 8 0 0 1 18.9 8zM12 4a13 13 0 0 1 1.9 4h-3.8A13 13 0 0 1 12 4zM4.3 14a8 8 0 0 1 0-4h3.4a16 16 0 0 0 0 4zm.8 2h3a15 15 0 0 0 1.3 3.9A8 8 0 0 1 5.1 16zm3-8h-3a8 8 0 0 1 4.3-3.9A15 15 0 0 0 8.1 8zM12 20a13 13 0 0 1-1.9-4h3.8A13 13 0 0 1 12 20zm2.3-6H9.7a14 14 0 0 1 0-4h4.6a14 14 0 0 1 0 4zm.3 5.9a15 15 0 0 0 1.3-3.9h3a8 8 0 0 1-4.3 3.9zm1.7-5.9a16 16 0 0 0 0-4h3.4a8 8 0 0 1 0 4z"/></svg>';
var SO={
whatsapp:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5 0-1 .3-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.6-.1 1.2z"/></svg>',
youtube:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1z"/></svg>',
facebook:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/></svg>',
instagram:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21.9 7c-.1-1.6-.4-3-1.6-4.2S17.6 1.2 16 1.1C14.4 1 9.6 1 8 1.1c-1.6.1-3 .4-4.2 1.6S2.2 5.4 2.1 7C2 8.6 2 13.4 2.1 15c.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.6.1 6.4.1 8 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-6.4 0-8zm-2.1 9.8a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.9.4s-4.6.1-5.9-.4a3.2 3.2 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.8s-.1-4.5.4-5.8A3.2 3.2 0 0 1 6.1 3.4C7.4 2.9 10.4 3 12 3s4.6-.1 5.9.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.8s.1 4.5-.3 5.8z"/></svg>',
telegram:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M21.9 4.3l-3.2 15.1c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.1-8.2c.4-.4-.1-.5-.6-.2L6.2 13l-4.8-1.5c-1-.3-1.1-1 .2-1.5L20.5 2.8c.9-.3 1.6.2 1.4 1.5z"/></svg>',
tiktok:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.7a2.9 2.9 0 1 1-2-2.8V9.4a6.3 6.3 0 1 0 5.4 6.3V8.7a8.2 8.2 0 0 0 4.8 1.5V6.8z"/></svg>',
email:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2l-8 5-8-5V6l8 5 8-5z"/></svg>',
phone:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',
link:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0zM8.5 19.1a4.5 4.5 0 0 1-3.2-7.7l2.1-2.1a1 1 0 1 1 1.4 1.4l-2.1 2.1a2.5 2.5 0 0 0 3.5 3.5l2.1-2.1a1 1 0 1 1 1.4 1.4l-2.1 2.1a4.5 4.5 0 0 1-3.1 1.4zm8.1-4.4a1 1 0 0 1-.7-1.7l2.1-2.1a2.5 2.5 0 0 0-3.5-3.5l-2.1 2.1a1 1 0 1 1-1.4-1.4l2.1-2.1a4.5 4.5 0 0 1 6.4 6.4l-2.1 2.1a1 1 0 0 1-.8.2z"/></svg>'};
SO.website=SV.globe;
var LG=window.LANGS,TX=window.I18N,L='fa',PREV=false;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
/* اعداد: در زبان‌های راست‌به‌چپ فارسی، در انگلیسی لاتین */
function fa(n){n=String(n==null?'':n);if(LG[L]&&!LG[L].digits)return n.replace(/[۰-۹]/g,function(c){return'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)});return n.replace(/\d/g,function(d){return'۰۱۲۳۴۵۶۷۸۹'[d]})}
/* متن رابط کاربری: اول تغییرات مدیر، بعد ترجمه پیش‌فرض، بعد دری */
function t(k,v){var o=D&&D.settings.i18n&&D.settings.i18n[L]&&D.settings.i18n[L][k],s=o||(TX[L]&&TX[L][k])||TX.fa[k]||k;if(v)Object.keys(v).forEach(function(x){s=s.split('{'+x+'}').join(v[x])});return s}
/* متن محتوا (برنامه، دسته، تنظیمات): ترجمه همان زبان اگر باشد، وگرنه متن اصلی */
function tr(o,f){if(!o)return'';var x=o.tr&&o.tr[L]&&o.tr[L][f];if(Array.isArray(x)?x.length:(x&&String(x).trim()))return x;return o[f]}
function S(f){var s=D.settings,o=s.tr&&s.tr[L]&&s.tr[L][f];if(!o&&L=='en'&&f=='siteName'&&s.siteNameEn)return s.siteNameEn;return tr(s,f)}
function PN(p){return t('p_'+p)!='p_'+p?t('p_'+p):p}
function enabled(){var e=D.settings.languages;e=(e&&e.length?e:Object.keys(LG)).filter(function(x){return LG[x]});return e}
function pickLang(){var e=enabled(),u=new URLSearchParams(location.search).get('lang'),m=localStorage.getItem('lang'),d=D.settings.defaultLang||'fa';
 if(u&&e.indexOf(u)>-1){localStorage.setItem('lang',u);return u}if(m&&e.indexOf(m)>-1)return m;return e.indexOf(d)>-1?d:e[0]}
function applyLang(){var h=document.documentElement;h.lang=LG[L].code;h.dir=LG[L].dir}
function setLang(l){L=l;localStorage.setItem('lang',l);applyLang();shell();route()}
function wa(x){var n=String(D.settings.whatsapp||'').replace(/[۰-۹]/g,function(c){return'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)}).replace(/\D/g,'');if(n.indexOf('00')==0)n=n.slice(2);else if(n[0]=='0')n='93'+n.slice(1);else if(n.length==9&&n[0]=='7')n='93'+n;return'https://wa.me/'+n+(x?'?text='+encodeURIComponent(x):'')}
function apps(){return D.apps.filter(function(a){return a.visible!==false})}
function catObj(id){return D.categories.find(function(x){return x.id==id})}
function cat(id){var c=catObj(id);return c?tr(c,'name'):''}
function catKind(c){if(!c)return'';if(c.section)return c.section;return/بازی|game/i.test(c.name+' '+c.id)?'game':'app'}
function kind(a){if(a.type=='game')return'game';if(catKind(catObj(a.category))=='game')return'game';return'app'}
function tyName(a){var k=kind(a);return k=='game'?t('type_game'):(a.type=='software'?t('type_software'):t('type_app'))}
function myOS(){var u=navigator.userAgent;if(/android/i.test(u))return'android';if(/iphone|ipad|ipod/i.test(u))return'ios';if(/windows/i.test(u))return'windows';if(/mac os/i.test(u))return'mac';if(/linux/i.test(u))return'linux';return''}
function ytId(u){var m=String(u||'').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);return m?m[1]:''}
function vt(v){return(v.tr&&v.tr[L])||v.title||''}
function vidHtml(v){var y=ytId(v.url),ti=vt(v);return'<div class="vid"><div class="vf">'+(y?'<iframe src="https://www.youtube-nocookie.com/embed/'+y+'" title="'+esc(ti)+'" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>':'<video controls preload="metadata" src="'+esc(v.url)+'"></video>')+'</div>'+(ti?'<b>'+esc(ti)+'</b>':'')+'</div>'}
function isNew(a){if(!a.updated)return false;var d=(Date.now()-new Date(String(a.updated).replace(/[۰-۹]/g,function(c){return'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)})).getTime())/864e5;return d>=0&&d<=30}
function plats(a){var s={};(a.downloads||[]).forEach(function(d){s[d.platform]=1});return Object.keys(s)}
function pbadges(a){return plats(a).map(function(p){return'<span class="pb" title="'+esc(PN(p))+'">'+(SV[p]||'')+esc(PN(p))+'</span>'}).join('')}
function arrow(){return LG[L].dir=='rtl'?'←':'→'}
function card(a){var k=kind(a);return'<a class="card" href="#/app/'+esc(a.id)+'"><div class="top"><img class="ic" loading="lazy" src="'+esc(a.icon||'favicon.svg')+'" alt=""><div style="min-width:0"><h3>'+esc(tr(a,'name'))+'</h3><span class="tag'+(k=='game'?' gm':'')+'">'+esc(tyName(a))+'</span> '+(isNew(a)?'<span class="tag nw">'+t('new')+'</span> ':'')+(a.featured?'<span class="tag acc">'+t('pick')+'</span>':'')+'</div></div><p>'+esc(tr(a,'tagline'))+'</p><div class="cf"><div class="pbs">'+pbadges(a)+((a.videos||[]).some(function(v){return v.url})?'<span class="pb">'+SV.play+t('video')+'</span>':'')+((a.docs||[]).some(function(v){return v.url})?'<span class="pb">'+SV.pdf+t('guide_badge')+'</span>':'')+'</div>'+(a.version?'<span class="muted ver">'+t('version')+' '+esc(fa(a.version))+'</span>':'')+'</div></a>'}
function empty(x,s){return'<div class="box center empty" style="grid-column:1/-1"><div class="ei">'+SV.dl+'</div><b>'+x+'</b><p class="muted">'+s+'</p></div>'}
function sec(x,href,items){return'<h2 class="sec">'+x+(href?' <a href="'+href+'">'+t('see_all')+' '+arrow()+'</a>':'')+'</h2><div class="grid">'+items.map(card).join('')+'</div>'}
function home(){var s=D.settings,all=apps(),f=all.filter(function(a){return a.featured}),g=all.filter(function(a){return kind(a)=='game'}),p=all.filter(function(a){return kind(a)=='app'});
var ht=esc(S('heroTitle')||''),on=esc(S('ownerName')||'');if(on&&ht.indexOf(on)>-1)ht=ht.replace(on,'<span class="hl">'+on+'</span>');
M.innerHTML='<section class="hero">'+(s.heroImage?'<img src="'+esc(s.heroImage)+'" alt="">':'')+'<div class="glow"></div><div class="in">'+(S('tagline')?'<span class="badge"><i></i>'+esc(S('tagline'))+'</span>':'')+'<h1>'+ht+'</h1><p>'+esc(S('heroText'))+'</p><form class="search" id="hs"><input id="hq" placeholder="'+esc(t('search_ph'))+'"><button class="btn">'+t('search')+'</button></form><div class="cta"><a class="btn gold" href="#/list/app">'+t('view_apps')+'</a><a class="btn glass" href="#/list/game">'+t('games')+'</a></div><div class="stats">'+(p.length?'<div><b>'+fa(p.length)+'</b><span>'+t('stat_app')+'</span></div>':'')+(g.length?'<div><b>'+fa(g.length)+'</b><span>'+t('stat_game')+'</span></div>':'')+'<div><b>'+t('free')+'</b><span>'+t('download_word')+'</span></div><div><b>'+t('direct')+'</b><span>'+t('wa_support')+'</span></div></div></div></section>'+
'<div class="feats"><div class="feat"><b>'+t('f1t')+'</b><span class="muted">'+t('f1d')+'</span></div><div class="feat"><b>'+t('f2t')+'</b><span class="muted">'+t('f2d')+'</span></div><div class="feat"><b>'+t('f3t')+'</b><span class="muted">'+t('f3d')+'</span></div></div>'+
(f.length?sec(t('featured'),null,f):'')+
(p.length?sec(t('apps_sec'),'#/list/app',p.slice().reverse().slice(0,6)):'')+
(g.length?sec(t('games_sec'),'#/list/game',g.slice().reverse().slice(0,6)):'')+
(!all.length?'<div class="grid" style="margin-top:20px">'+empty(t('soon'),t('soon_d'))+'</div>':'');
$('#hs').onsubmit=function(e){e.preventDefault();location.hash='#/list/all?q='+encodeURIComponent($('#hq').value)}}
function list(type,q){type=type=='game'||type=='app'?type:'all';var st={cat:'',q:q||'',sort:'new'};
var base=apps().filter(function(a){return type=='all'||kind(a)==type});
var T={game:t('games_sec'),app:t('apps_sec'),all:t('all_items')}[type];
document.title=T+' | '+S('siteName');
var cats=D.categories.filter(function(c){return base.some(function(a){return a.category==c.id})});
M.innerHTML='<div class="lh"><h1>'+T+' <span class="cnt" id="cnt"></span></h1><div class="seg">'+[['all',t('all')],['app',t('apps')],['game',t('games')]].map(function(x){return'<a href="#/list/'+x[0]+'" class="'+(type==x[0]?'on':'')+'">'+x[1]+'</a>'}).join('')+'</div></div>'+
'<div class="lt"><div class="search" style="border:1px solid var(--line);flex:1"><input id="lq" placeholder="'+esc(t('list_ph'))+'" value="'+esc(st.q)+'"></div><select id="srt" class="srt"><option value="new">'+t('newest')+'</option><option value="name">'+t('by_name')+'</option></select></div>'+
(cats.length>1?'<div class="chips" id="ch"></div>':'<div style="height:14px"></div>')+'<div class="grid" id="lg"></div>';
function chips(){if(!$('#ch'))return;$('#ch').innerHTML='<button class="chip'+(st.cat==''?' on':'')+'" data-c="">'+t('all')+'</button>'+cats.map(function(c){return'<button class="chip'+(st.cat==c.id?' on':'')+'" data-c="'+esc(c.id)+'">'+esc(tr(c,'name'))+'</button>'}).join('');
$$('#ch .chip').forEach(function(b){b.onclick=function(){st.cat=b.dataset.c;chips();draw()}})}
function txt(a){var x=[a.name,a.tagline,a.description,(a.features||[]).join(' ')];if(a.tr)Object.keys(a.tr).forEach(function(l){var o=a.tr[l]||{};x.push(o.name,o.tagline,o.description,(o.features||[]).join(' '))});return x.join(' ').toLowerCase()}
function draw(){var k=st.q.trim().toLowerCase(),r=base.filter(function(a){if(st.cat&&a.category!=st.cat)return false;return k?txt(a).indexOf(k)>-1:true});
r=st.sort=='name'?r.slice().sort(function(x,y){return String(tr(x,'name')).localeCompare(tr(y,'name'),LG[L].code)}):r.slice().reverse();
$('#cnt').textContent=t('count',{n:fa(r.length)});
$('#lg').innerHTML=r.length?r.map(card).join(''):(base.length?empty(t('no_result'),t('no_result_d')):empty(type=='game'?t('no_game'):t('no_app'),t('coming')))}
$('#lq').oninput=function(e){st.q=e.target.value;draw()};$('#srt').onchange=function(e){st.sort=e.target.value;draw()};chips();draw()}
function share(url,title){if(navigator.share){navigator.share({title:title,url:url}).catch(function(){})}else{navigator.clipboard&&navigator.clipboard.writeText(url);toast(t('link_copied'))}}
function toast(x){var e=$('#toast');if(!e){e=document.createElement('div');e.id='toast';e.className='toast';document.body.appendChild(e)}e.textContent=x;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove('show')},2500)}
function dlabel(d){/* برچسب دلخواه مدیر فقط در زبان اصلی؛ در زبان‌های دیگر ترجمه خودکار */if(d.tr&&d.tr[L])return d.tr[L];if(L==(D.settings.defaultLang||'fa')&&d.label)return d.label;return t('l_'+d.platform)!='l_'+d.platform?t('l_'+d.platform):(d.label||d.platform)}
function detail(id){var a=D.apps.find(function(x){return x.id==id});if(!a){M.innerHTML='<div class="box center pad" style="margin-top:30px"><h2>'+t('not_found')+'</h2><p class="muted">'+t('not_found_d')+'</p><a class="btn" href="#/">'+t('back_home')+'</a></div>';return}
var nm=tr(a,'name');document.title=nm+' | '+S('siteName');var k=kind(a),os=myOS(),ds=(a.downloads||[]).slice(),pageUrl=location.href.split('#')[0].split('?')[0]+(L!='fa'?'?lang='+L:'')+'#/app/'+encodeURIComponent(a.id);
ds.sort(function(x,y){return(y.platform==os)-(x.platform==os)});
var multi=plats(a).length>1,feats=tr(a,'features')||[];
var dl=ds.map(function(d){var mine=d.platform==os&&multi,meta=[d.version||a.version?t('version')+' '+fa(d.version||a.version):'',d.size?fa(d.size):''].filter(Boolean).join(' · ');
 return'<div class="dli'+(mine?' mine':'')+'">'+(mine?'<span class="mtag">'+t('fits')+'</span>':'')+'<div class="dlh"><span class="pi">'+(SV[d.platform]||'')+'</span><div><b>'+esc(dlabel(d))+'</b>'+(meta?'<small>'+esc(meta)+'</small>':'')+'</div></div>'+
 (d.url?'<div class="dla"><a class="btn" href="'+esc(d.url)+'" target="_blank" rel="noopener" download>'+SV.dl+' '+t('download')+'</a><button class="btn ghost sq" data-sh="'+esc(/^https?:/.test(d.url)?d.url:location.href.split('#')[0].split('?')[0]+d.url)+'" data-st="'+esc(nm+' — '+PN(d.platform))+'" title="'+esc(t('send_link'))+'">'+SV.share+'</button></div>':'<span class="btn ghost dis" style="width:100%">'+t('soon_btn')+'</span>')+'</div>'}).join('')||'<p class="muted">'+t('dl_soon')+'</p>';
var rel=apps().filter(function(x){return x.id!=a.id&&kind(x)==k}).slice(0,3),vids=(a.videos||[]).filter(function(v){return v.url}),docs=(a.docs||[]).filter(function(d){return d.url});
M.innerHTML='<nav class="bc"><a href="#/">'+t('home')+'</a> / <a href="#/list/'+k+'">'+(k=='game'?t('games'):t('apps'))+'</a> / <span>'+esc(nm)+'</span></nav><div class="det"><div><div class="box det-hd"><img src="'+esc(a.icon||'favicon.svg')+'" alt=""><div><h1>'+esc(nm)+'</h1><div class="muted">'+esc(tr(a,'tagline'))+'</div><span class="tag'+(k=='game'?' gm':'')+'">'+esc(tyName(a))+'</span> '+(cat(a.category)?'<span class="tag">'+esc(cat(a.category))+'</span> ':'')+(isNew(a)?'<span class="tag nw">'+t('new')+'</span>':'')+'<div class="pbs" style="margin-top:8px">'+pbadges(a)+'</div></div></div>'+
(vids.length?'<div class="box"><h3 style="margin-top:0">'+t('videos')+'</h3><div class="vids">'+vids.map(vidHtml).join('')+'</div></div>':'')+
((a.screenshots||[]).length?'<div class="box"><h3 style="margin-top:0">'+t('screenshots')+'</h3><div class="shots">'+a.screenshots.map(function(s){return'<img loading="lazy" src="'+esc(s)+'" alt="">'}).join('')+'</div></div>':'')+
'<div class="box"><h3 style="margin-top:0">'+t('intro')+'</h3><p class="pre">'+esc(tr(a,'description'))+'</p>'+(feats.length?'<h3>'+t('features')+'</h3><ul class="fl">'+feats.map(function(f){return'<li>'+esc(f)+'</li>'}).join('')+'</ul>':'')+'</div>'+
(tr(a,'changelog')?'<div class="box"><h3 style="margin-top:0">'+t('whats_new',{v:esc(fa(a.version||''))})+'</h3><p class="pre">'+esc(tr(a,'changelog'))+'</p></div>':'')+
(tr(a,'guide')?'<div class="box"><h3 style="margin-top:0">'+t('install_guide')+'</h3><p class="pre">'+esc(tr(a,'guide'))+'</p></div>':'')+
'</div><aside><div class="box"><h3 style="margin-top:0">'+t('dl_title')+'</h3>'+(multi?'<p class="note2">'+t('multi_note',{k:k=='game'?t('type_game'):t('type_app'),p:plats(a).map(PN).join(t('and')),i:'<span class="ii">'+SV.share+'</span>'})+'</p>':'')+'<div class="dl">'+dl+'</div><div class="meta" style="margin-top:14px"><div><span>'+t('version')+'</span>'+esc(fa(a.version||'-'))+'</div><div><span>'+t('size')+'</span>'+esc(fa(a.size||'-'))+'</div><div><span>'+t('updated')+'</span>'+esc(fa(a.updated||'-'))+'</div><div><span>'+t('maker')+'</span>'+esc(S('ownerName'))+'</div>'+(tr(a,'requirements')?'<div style="grid-column:1/-1"><span>'+t('req')+'</span>'+esc(fa(tr(a,'requirements')))+'</div>':'')+'</div><button class="btn ghost" id="shp" style="width:100%;margin-top:12px">'+SV.share+' '+t('share_page')+'</button></div>'+
(docs.length?'<div class="box"><h3 style="margin-top:0">'+t('docs')+'</h3><div class="docs">'+docs.map(function(d){return'<div class="doc"><span class="pi pdf">'+SV.pdf+'</span><div style="flex:1;min-width:0"><b>'+esc(vt(d)||t('docs'))+'</b>'+(d.size?'<small>'+esc(fa(d.size))+'</small>':'')+'</div><a class="btn ghost sm2" href="'+esc(d.url)+'" target="_blank" rel="noopener">'+t('view')+'</a><a class="btn sm2" href="'+esc(d.url)+'" download title="'+esc(t('download'))+'">'+SV.dl+'</a></div>'}).join('')+'</div></div>':'')+
((a.plans||[]).length?'<div class="box"><h3 style="margin-top:0">'+t('plans')+'</h3><div class="plans">'+a.plans.map(function(p,i){var pn=tr(p,'name');return'<div class="plan"><div style="display:flex;justify-content:space-between;gap:8px"><strong>'+esc(pn)+'</strong><b>'+esc(fa(tr(p,'price')))+'</b></div><div class="muted pre" style="font-size:13px">'+esc(tr(p,'features'))+'</div>'+(i>0?'<a class="btn wa" style="width:100%;margin-top:8px;height:36px" target="_blank" rel="noopener" href="'+wa(t('wa_act',{p:pn,a:nm}))+'">'+t('activate_wa')+'</a>':'')+'</div>'}).join('')+'</div></div>':'')+
'<div class="box"><h3 style="margin-top:0">'+t('question')+'</h3><a class="btn wa" style="width:100%" target="_blank" rel="noopener" href="'+wa(t('wa_q',{a:nm}))+'">'+t('msg_wa')+'</a></div></aside></div>'+
(rel.length?sec(k=='game'?t('related_games'):t('related_apps'),'#/list/'+k,rel):'');
$$('[data-sh]').forEach(function(b){b.onclick=function(){share(b.dataset.sh,b.dataset.st)}});
$('#shp').onclick=function(){share(pageUrl,nm)};
$$('.shots img').forEach(function(i){i.onclick=function(){var l=document.createElement('div');l.className='lb';l.innerHTML='<img src="'+i.src+'">';l.onclick=function(){l.remove()};document.body.appendChild(l)}})}
/* لینک‌های شبکه‌های اجتماعی از تنظیمات */
var SOC=['whatsapp','phone','email','telegram','facebook','youtube','instagram','tiktok','website'];
function socUrl(k){var s=D.settings,v=String(s[k]||'').trim();if(!v)return'';if(k=='whatsapp')return wa(t('wa_hello'));if(k=='phone')return'tel:'+v.replace(/\s/g,'');if(k=='email')return'mailto:'+v;if(k=='telegram'&&!/^https?:/.test(v))return'https://t.me/'+v.replace(/^@/,'');if(!/^https?:/.test(v))return'https://'+v;return v}
function socName(k){return{whatsapp:t('whatsapp'),phone:t('phone'),email:t('email'),telegram:'Telegram',facebook:'Facebook',youtube:'YouTube',instagram:'Instagram',tiktok:'TikTok',website:'Website'}[k]}
function socials(){return SOC.filter(function(k){return socUrl(k)}).map(function(k){return'<a class="soc s-'+k+'" href="'+esc(socUrl(k))+'" target="_blank" rel="noopener" title="'+esc(socName(k))+'" aria-label="'+esc(socName(k))+'">'+SO[k]+'</a>'}).join('')}
function lt(l){var x=l.titles&&l.titles[L];return x||l.title||l.url}
function links(place){return(D.settings.links||[]).filter(function(l){return l.url&&(l.place||'footer')==place||l.place=='both'&&l.url})}
function about(){var s=D.settings;document.title=t('about')+' | '+S('siteName');M.innerHTML='<div class="box" style="margin-top:28px"><div class="about"><div class="ph">'+(s.ownerPhoto?'<img src="'+esc(s.ownerPhoto)+'" alt="">':'س‌ک')+'</div><div><h1 style="margin:0">'+esc(S('ownerName'))+'</h1><div class="muted">'+esc(S('ownerTitle'))+'</div><p class="pre">'+esc(S('ownerBio'))+'</p></div></div></div><div class="box"><h3 style="margin-top:0">'+t('contacts')+'</h3><div class="meta">'+
SOC.filter(function(k){return socUrl(k)}).map(function(k){var v=k=='whatsapp'?String(s.whatsapp):s[k];return'<div><span>'+esc(socName(k))+'</span><a href="'+esc(socUrl(k))+'" target="_blank" rel="noopener" dir="ltr" class="cv">'+esc(v)+'</a></div>'}).join('')+
(S('address')?'<div><span>'+t('address')+'</span>'+esc(S('address'))+'</div>':'')+'</div>'+(links('footer').concat(links('header')).length?'<h3>'+t('links')+'</h3><div class="lnks">'+(D.settings.links||[]).filter(function(l){return l.url}).map(function(l){return'<a class="btn ghost" href="'+esc(l.url)+'" target="_blank" rel="noopener">'+SO.link+esc(lt(l))+'</a>'}).join('')+'</div>':'')+'</div>'}
function route(){var h=location.hash.slice(1)||'/',q='',i=h.indexOf('?q=');if(i>-1){q=decodeURIComponent(h.slice(i+3));h=h.slice(0,i)}var p=h.split('/');
document.title=S('siteName')+' | '+(D.settings.siteNameEn||'');$('#nav').classList.remove('open');$('#lgm')&&$('#lgm').classList.remove('open');
$$('.nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')=='#'+h)});
if(p[1]=='app')detail(decodeURIComponent(p[2]));else if(p[1]=='list')list(p[2],q);else if(p[1]=='about')about();else home();window.scrollTo(0,0)}
function shell(){var s=D.settings,e=enabled();$('#bName').textContent=L=='en'&&s.siteNameEn?s.siteNameEn:S('siteName');$('#bEn').textContent=L=='en'?(s.siteName||''):(s.siteNameEn||'');
$('#hdrWa').href=wa(t('wa_site',{s:S('siteName')}));$('#hdrWa').textContent=t('whatsapp');$('#hdrWa').style.display=s.whatsapp?'':'none';$('#themeBtn').title=t('theme');
$('#nav').innerHTML='<a href="#/">'+t('home')+'</a><a href="#/list/app">'+t('apps')+'</a><a href="#/list/game">'+t('games')+'</a><a href="#/about">'+t('about')+'</a>'+links('header').map(function(l){return'<a href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(lt(l))+'</a>'}).join('');
var lb=$('#lgBox');if(e.length>1){lb.style.display='';$('#lgBtn').innerHTML=SV.globe+'<span>'+esc(LG[L].name)+'</span>';$('#lgBtn').title=t('language');
$('#lgm').innerHTML=e.map(function(x){return'<button data-l="'+x+'" class="'+(x==L?'on':'')+'" dir="'+LG[x].dir+'" lang="'+LG[x].code+'">'+esc(LG[x].name)+'</button>'}).join('');
$$('#lgm button').forEach(function(b){b.onclick=function(){$('#lgm').classList.remove('open');setLang(b.dataset.l)}})}else lb.style.display='none';
var so=socials(),fl=links('footer');
$('#ftr').innerHTML='<div><b style="color:var(--fg)">'+esc(S('siteName'))+'</b><br>'+esc(S('tagline'))+(so?'<div class="socs">'+so+'</div>':'')+'</div><div class="fl2"><a href="#/list/app">'+t('apps')+'</a><a href="#/list/game">'+t('games')+'</a><a href="#/about">'+t('about')+'</a>'+fl.map(function(l){return'<a href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(lt(l))+'</a>'}).join('')+'</div><div>© '+fa(new Date().getFullYear())+' '+esc(S('ownerName'))+' — '+t('rights')+'</div>';
var f=$('.fab');if(s.whatsapp){if(!f){f=document.createElement('a');f.className='fab';f.target='_blank';f.rel='noopener';f.innerHTML=SO.whatsapp.replace('<svg','<svg width="28" height="28"');document.body.appendChild(f)}f.href=wa(t('wa_hello'));f.title=t('whatsapp')}else if(f)f.remove();
var pb=$('#pvb');if(PREV){if(!pb){pb=document.createElement('div');pb.id='pvb';pb.className='pvb';document.body.insertBefore(pb,document.body.firstChild)}pb.innerHTML='<span>'+t('preview')+'</span><a href="./">'+t('close_preview')+'</a>'}}
var th=localStorage.getItem('theme');if(th=='dark')document.documentElement.classList.add('dark');
$('#themeBtn').onclick=function(){var d=document.documentElement.classList.toggle('dark');localStorage.setItem('theme',d?'dark':'light')};
$('#menuBtn').onclick=function(){$('#nav').classList.toggle('open')};
$('#lgBtn').onclick=function(e){e.stopPropagation();$('#lgm').classList.toggle('open')};
document.addEventListener('click',function(){$('#lgm').classList.remove('open')});
M.innerHTML='<div class="sk sk-h"></div><div class="grid">'+'<div class="sk sk-c"></div>'.repeat(3)+'</div>';
function start(j){D=j;D.apps=D.apps||[];D.categories=D.categories||[];D.settings=D.settings||{};L=pickLang();applyLang();shell();route();window.onhashchange=route}
/* حالت پیش‌نمایش (دمو): اطلاعات ذخیره‌نشده پنل مدیریت را نشان می‌دهد */
var pv=new URLSearchParams(location.search).get('preview');
if(pv){try{var pj=JSON.parse(localStorage.getItem('sa_preview')||'null');if(pj){PREV=true;start(pj)}}catch(e){}}
if(!PREV)fetch('data/site.json?v='+Date.now()).then(function(r){return r.json()}).then(start).catch(function(){var l=localStorage.getItem('lang')||'fa';M.innerHTML='<p class="center pad">'+((TX[l]||TX.fa).load_err)+'</p>'});
if('serviceWorker' in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(function(){});
})();
