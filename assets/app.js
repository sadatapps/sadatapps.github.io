(function(){
/* سازگاری با مرورگرهای قدیمی (UC Browser، Opera Mini، اندرویدهای قدیمی) */
if(window.Element&&!Element.prototype.matches)Element.prototype.matches=Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector;
if(window.Element&&!Element.prototype.closest)Element.prototype.closest=function(s){var e=this;while(e&&e.nodeType===1){if(e.matches(s))return e;e=e.parentElement||e.parentNode}return null};
if(window.NodeList&&!NodeList.prototype.forEach)NodeList.prototype.forEach=Array.prototype.forEach;
if(!Object.assign)Object.assign=function(t){for(var i=1;i<arguments.length;i++){var o=arguments[i];if(o)for(var k in o)if(Object.prototype.hasOwnProperty.call(o,k))t[k]=o[k]}return t};
if(!Array.prototype.find)Array.prototype.find=function(f){for(var i=0;i<this.length;i++)if(f(this[i],i,this))return this[i]};
if(!String.prototype.repeat)String.prototype.repeat=function(n){return new Array(n+1).join(this)};
/* خواندن پارامتر از آدرس بدون نیاز به URLSearchParams */
function QP(q,k){q=String(q||'').replace(/^[?#]/,'');var r=null;q.split('&').forEach(function(x){var i=x.indexOf('='),n=i<0?x:x.slice(0,i);if(n==k&&r===null){try{r=decodeURIComponent((i<0?'':x.slice(i+1)).replace(/\+/g,' '))}catch(e){r=x.slice(i+1)}}});return r}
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
SV.heart='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 21.2l-1.4-1.3C5.4 15.2 2 12.1 2 8.3 2 5.2 4.4 3 7.4 3c1.7 0 3.4.8 4.6 2.1C13.2 3.8 14.9 3 16.6 3 19.6 3 22 5.2 22 8.3c0 3.8-3.4 6.9-8.6 11.6z"/></svg>';
SV.star='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z"/></svg>';
SV.up='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 5a1 1 0 0 1 .7.3l6 6a1 1 0 0 1-1.4 1.4L13 8.4V19a1 1 0 1 1-2 0V8.4l-4.3 4.3a1 1 0 0 1-1.4-1.4l6-6A1 1 0 0 1 12 5z"/></svg>';
SV.search='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M10.5 3a7.5 7.5 0 0 1 5.9 12.1l4.3 4.2a1 1 0 0 1-1.4 1.4l-4.2-4.3A7.5 7.5 0 1 1 10.5 3zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z"/></svg>';
SV.grid='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z"/></svg>';
SV.lst='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 5h16v3H4zm0 5.5h16v3H4zM4 16h16v3H4z"/></svg>';
SV.home='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3z"/></svg>';
SV.apps='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M5 3h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm10 0h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM5 13h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zm10 0h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z"/></svg>';
SV.game='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M7 7h10a5 5 0 0 1 4.9 6l-.8 4a2.5 2.5 0 0 1-4.3 1.2L14.5 16h-5l-2.3 2.2A2.5 2.5 0 0 1 2.9 17l-.8-4A5 5 0 0 1 7 7zm0 3v1.5H5.5v1.5H7v1.5h1.5V13H10v-1.5H8.5V10zm8.5.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm2 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>';
SV.info='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 8a1 1 0 0 0-1 1v6a1 1 0 1 0 2 0v-6a1 1 0 0 0-1-1zm0-4a1.3 1.3 0 1 0 0 2.6A1.3 1.3 0 0 0 12 6z"/></svg>';
SV.bug='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a4 4 0 0 1 4 4v.3A6 6 0 0 1 18 9h2a1 1 0 1 1 0 2h-2v2h2a1 1 0 1 1 0 2h-2a6 6 0 0 1-12 0H4a1 1 0 1 1 0-2h2v-2H4a1 1 0 1 1 0-2h2a6 6 0 0 1 2-2.7V6a4 4 0 0 1 4-4zm-1 9v7a1 1 0 1 0 2 0v-7a1 1 0 1 0-2 0z"/></svg>';
SV.copy='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M8 3h9a2 2 0 0 1 2 2v11h-2V5H8zm-3 4h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/></svg>';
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
function pickLang(){var e=enabled(),u=QP(location.search,'lang'),m=localStorage.getItem('lang'),d=D.settings.defaultLang||'fa';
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
/* تشخیص دستگاه: اندروید، آیفون/آیپد، ویندوز، مک، لینوکس — و گوشی یا کمپیوتر */
function myOS(){var u=navigator.userAgent||'',pf=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||'';if(/android/i.test(u)||/android/i.test(pf))return'android';if(/iphone|ipad|ipod/i.test(u)||(/mac/i.test(pf+u)&&navigator.maxTouchPoints>1))return'ios';if(/windows/i.test(u+pf))return'windows';if(/mac os|macintosh/i.test(u)||/mac/i.test(pf))return'mac';if(/linux|cros/i.test(u+pf))return'linux';return''}
function devType(){var u=navigator.userAgent||'',os=myOS(),m=navigator.userAgentData&&navigator.userAgentData.mobile;if(/ipad|tablet/i.test(u)||(os=='ios'&&!/iphone|ipod/i.test(u))||(os=='android'&&!/mobile/i.test(u)))return'tablet';if(m||os=='android'||os=='ios'||/mobi/i.test(u))return'phone';return'pc'}
var OS=myOS(),DEV=devType();document.documentElement.classList.add('dev-'+DEV);if(OS)document.documentElement.classList.add('os-'+OS);
function fitsMe(a){return!!OS&&plats(a).indexOf(OS)>-1}
function devLabel(){return t('dev_'+DEV)+(OS?' '+PN(OS):'')}
function ytId(u){var m=String(u||'').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);return m?m[1]:''}
function vt(v){return(v.tr&&v.tr[L])||v.title||''}
function vidHtml(v){var y=ytId(v.url),ti=vt(v);return'<div class="vid"><div class="vf">'+(y?'<iframe src="https://www.youtube-nocookie.com/embed/'+y+'" title="'+esc(ti)+'" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>':'<video controls preload="metadata" src="'+esc(v.url)+'"></video>')+'</div>'+(ti?'<b>'+esc(ti)+'</b>':'')+'</div>'}
function isNew(a){if(!a.updated)return false;var d=(Date.now()-new Date(String(a.updated).replace(/[۰-۹]/g,function(c){return'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)})).getTime())/864e5;return d>=0&&d<=30}
function plats(a){var s={};(a.downloads||[]).forEach(function(d){s[d.platform]=1});return Object.keys(s)}
function pbadges(a){return plats(a).map(function(p){return'<span class="pb" title="'+esc(PN(p))+'">'+(SV[p]||'')+esc(PN(p))+'</span>'}).join('')}
function arrow(){return LG[L].dir=='rtl'?'←':'→'}
function card(a){var k=kind(a);return'<a class="card" href="#/app/'+esc(a.id)+'">'+favBtn(a.id)+'<div class="top"><span class="icw"><img class="ic" loading="lazy" src="'+esc(a.icon||'icons/icon-192.png')+'" alt=""></span><div style="min-width:0"><h3><bdi>'+esc(tr(a,'name'))+'</bdi></h3><span class="tag'+(k=='game'?' gm':'')+'">'+esc(tyName(a))+'</span> '+(isNew(a)?'<span class="tag nw">'+t('new')+'</span> ':'')+(a.featured?'<span class="tag acc">'+t('pick')+'</span> ':'')+(fitsMe(a)?'<span class="tag fit">'+(SV[OS]||'')+t('fits')+'</span>':'')+'</div></div><p>'+esc(tr(a,'tagline'))+'</p><div class="cf"><div class="pbs">'+pbadges(a)+((a.videos||[]).some(function(v){return v.url})?'<span class="pb">'+SV.play+t('video')+'</span>':'')+((a.docs||[]).some(function(v){return v.url})?'<span class="pb">'+SV.pdf+t('guide_badge')+'</span>':'')+'</div>'+(a.version?'<span class="muted ver">'+t('version')+' '+esc(fa(a.version))+'</span>':'')+'</div></a>'}
function empty(x,s){return'<div class="box center empty" style="grid-column:1/-1"><div class="ei">'+SV.dl+'</div><b>'+x+'</b><p class="muted">'+s+'</p></div>'}
function sec(x,href,items){return'<h2 class="sec">'+x+(href?' <a href="'+href+'">'+t('see_all')+' '+arrow()+'</a>':'')+'</h2><div class="grid">'+items.map(card).join('')+'</div>'}
function home(){var s=D.settings,all=apps(),f=all.filter(function(a){return a.featured}),g=all.filter(function(a){return kind(a)=='game'}),p=all.filter(function(a){return kind(a)=='app'});
var ht=esc(S('heroTitle')||''),on=esc(S('ownerName')||'');if(on&&ht.indexOf(on)>-1)ht=ht.replace(on,'<span class="hl">'+on+'</span>');
M.innerHTML='<section class="hero">'+(s.heroImage?'<img src="'+esc(s.heroImage)+'" alt="">':'')+'<div class="glow"></div><div class="in">'+(S('tagline')?'<span class="badge"><i></i>'+esc(S('tagline'))+'</span>':'')+'<h1>'+ht+'</h1><p>'+esc(S('heroText'))+'</p><form class="search" id="hs"><input id="hq" placeholder="'+esc(t('search_ph'))+'"><button class="btn">'+t('search')+'</button></form><div class="cta"><a class="btn gold" href="#/list/app">'+t('view_apps')+'</a><a class="btn glass" href="#/list/game">'+t('games')+'</a></div><div class="stats">'+(p.length?'<div><b>'+fa(p.length)+'</b><span>'+t('stat_app')+'</span></div>':'')+(g.length?'<div><b>'+fa(g.length)+'</b><span>'+t('stat_game')+'</span></div>':'')+'<div><b>'+t('free')+'</b><span>'+t('download_word')+'</span></div><div><b>'+t('direct')+'</b><span>'+t('wa_support')+'</span></div></div>'+(OS?'<a class="devc" href="#/list/all?mine=1">'+(SV[OS]||'')+'<span>'+t('dev_you')+': <b>'+esc(devLabel())+'</b></span>'+(all.filter(fitsMe).length?'<em>'+t('for_you',{n:fa(all.filter(fitsMe).length)})+' '+arrow()+'</em>':'')+'</a>':'')+'</div><div class="hlogo" aria-hidden="true"><img src="icons/logo-hero.png" alt=""></div></section>'+
'<div class="feats"><div class="feat"><b>'+t('f1t')+'</b><span class="muted">'+t('f1d')+'</span></div><div class="feat"><b>'+t('f2t')+'</b><span class="muted">'+t('f2d')+'</span></div><div class="feat"><b>'+t('f3t')+'</b><span class="muted">'+t('f3d')+'</span></div></div>'+
'<div class="slog"><span>'+t('slogan')+'</span></div>'+(function(){var r=byIds(lsGet('sa_recent',[])).slice(0,4);return r.length?sec(t('recent'),null,r):''})()+(f.length?sec(t('featured'),null,f):'')+
(p.length?sec(t('apps_sec'),'#/list/app',p.slice().reverse().slice(0,6)):'')+
(g.length?sec(t('games_sec'),'#/list/game',g.slice().reverse().slice(0,6)):'')+
(!all.length?'<div class="grid" style="margin-top:20px">'+empty(t('soon'),t('soon_d'))+'</div>':'');
setMeta(S('heroText')||S('tagline'));ld({'@context':'https://schema.org','@type':'Organization',name:S('siteName'),alternateName:D.settings.siteNameEn||undefined,url:location.href.split('#')[0].split('?')[0],logo:absU('icons/icon-512.png'),founder:{'@type':'Person',name:S('ownerName')}});$('#hs').onsubmit=function(e){e.preventDefault();location.hash='#/list/all?q='+encodeURIComponent($('#hq').value)}}
function list(type,q){type=type=='game'||type=='app'?type:'all';var hp=location.hash.split('?')[1]||'';
var st={cat:QP(hp,'cat')||'',q:q||'',sort:QP(hp,'sort')||'new',mine:QP(hp,'mine')=='1',plat:QP(hp,'p')||'',view:lsGet('sa_view','grid')};
var base=apps().filter(function(a){return type=='all'||kind(a)==type});
var T={game:t('games_sec'),app:t('apps_sec'),all:t('all_items')}[type];
document.title=T+' | '+S('siteName');setMeta(T+' — '+S('tagline'));
var cats=D.categories.filter(function(c){return base.some(function(a){return a.category==c.id})});
var pls={};base.forEach(function(a){plats(a).forEach(function(p){pls[p]=(pls[p]||0)+1})});var plk=Object.keys(pls);
/* سرخط همیشه در یک جا: عنوان بالا، دکمه‌های همه/برنامه‌ها/بازی‌ها زیر آن به عرض کامل — دیگر جابجا نمی‌شود */
M.innerHTML='<div class="lh lh2"><h1>'+T+' <span class="cnt" id="cnt"></span></h1><div class="seg seg3">'+[['all',t('all')],['app',t('apps')],['game',t('games')]].map(function(x){return'<a href="#/list/'+x[0]+'" class="'+(type==x[0]?'on':'')+'">'+x[1]+'</a>'}).join('')+'</div></div>'+
'<div class="lt"><div class="search"><input id="lq" type="search" placeholder="'+esc(t('list_ph'))+'" value="'+esc(st.q)+'"></div><select id="srt" class="srt"><option value="new">'+t('newest')+'</option><option value="upd">'+t('by_upd')+'</option><option value="name">'+t('by_name')+'</option></select><div class="vt" role="group"><button type="button" class="icon-btn" data-v="grid" title="'+esc(t('grid_v'))+'">'+SV.grid+'</button><button type="button" class="icon-btn" data-v="list" title="'+esc(t('list_v'))+'">'+SV.lst+'</button></div></div>'+
'<div class="chips" id="ch"></div><div class="grid" id="lg"></div>';
$('#srt').value=st.sort;
function sync(){var p=[];if(st.q)p.push('q='+encodeURIComponent(st.q));if(st.cat)p.push('cat='+encodeURIComponent(st.cat));if(st.sort!='new')p.push('sort='+st.sort);if(st.mine)p.push('mine=1');if(st.plat)p.push('p='+st.plat);var u='#/list/'+type+(p.length?'?'+p.join('&'):'');try{history.replaceState(null,'',u)}catch(e){}}
function chips(){var h='';
 if(OS)h+='<button class="chip mine'+(st.mine?' on':'')+'" data-k="mine">'+(SV[OS]||'')+t('mine')+'</button>';
 if(plk.length>1)h+='<button class="chip'+(!st.plat&&!st.mine?' on':'')+'" data-p="">'+t('plat_all')+'</button>'+plk.map(function(p){return'<button class="chip pl'+(st.plat==p?' on':'')+'" data-p="'+esc(p)+'">'+(SV[p]||'')+esc(PN(p))+' <small>'+fa(pls[p])+'</small></button>'}).join('');
 if(cats.length>1)h+='<span class="chsep"></span><button class="chip'+(st.cat==''?' on':'')+'" data-c="">'+t('all')+'</button>'+cats.map(function(c){var n=base.filter(function(a){return a.category==c.id}).length;return'<button class="chip'+(st.cat==c.id?' on':'')+'" data-c="'+esc(c.id)+'">'+esc(tr(c,'name'))+' <small>'+fa(n)+'</small></button>'}).join('');
 $('#ch').innerHTML=h;$('#ch').style.display=h?'':'none';
 $$('#ch [data-k=mine]').forEach(function(b){b.onclick=function(){st.mine=!st.mine;if(st.mine)st.plat='';chips();draw()}});
 $$('#ch [data-p]').forEach(function(b){b.onclick=function(){st.plat=b.getAttribute('data-p');if(st.plat)st.mine=false;chips();draw()}});
 $$('#ch [data-c]').forEach(function(b){b.onclick=function(){st.cat=b.getAttribute('data-c');chips();draw()}})}
function vtog(){$$('.vt [data-v]').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-v')==st.view)});$('#lg').classList.toggle('rows',st.view=='list')}
$$('.vt [data-v]').forEach(function(b){b.onclick=function(){st.view=b.getAttribute('data-v');lsSet('sa_view',st.view);vtog()}});
function txt(a){var x=[a.name,a.tagline,a.description,(a.features||[]).join(' '),cat(a.category),a.id,plats(a).map(PN).join(' ')];if(a.tr)Object.keys(a.tr).forEach(function(l){var o=a.tr[l]||{};x.push(o.name,o.tagline,o.description,(o.features||[]).join(' '))});return nz(x.join(' '))}
function draw(){var ks=nz(st.q).trim().split(/\s+/).filter(Boolean),r=base.filter(function(a){if(st.cat&&a.category!=st.cat)return false;if(st.mine&&!fitsMe(a))return false;if(st.plat&&plats(a).indexOf(st.plat)<0)return false;var tx=txt(a);return ks.every(function(k){return tx.indexOf(k)>-1})});
r=st.sort=='name'?r.slice().sort(function(x,y){return String(tr(x,'name')).localeCompare(tr(y,'name'),LG[L].code)}):st.sort=='upd'?r.slice().sort(function(x,y){return((pdate(y.updated)||0)-(pdate(x.updated)||0))}):r.slice().reverse();
$('#cnt').textContent=t('count',{n:fa(r.length)});
$('#lg').innerHTML=r.length?r.map(card).join(''):(base.length?'<div class="box center empty" style="grid-column:1/-1"><div class="ei">'+SV.search+'</div><b>'+t('no_result')+'</b><p class="muted">'+t('no_result_d')+'</p>'+(st.q&&D.settings.whatsapp?'<a class="btn wa" target="_blank" rel="noopener" href="'+wad(t('req_msg',{q:st.q}))+'">'+SO.whatsapp+' '+t('req_app')+'</a>':'')+'</div>':empty(type=='game'?t('no_game'):t('no_app'),t('coming')));sync()}
var tm;$('#lq').oninput=function(e){st.q=e.target.value;clearTimeout(tm);tm=setTimeout(draw,120)};$('#srt').onchange=function(e){st.sort=e.target.value;draw()};chips();vtog();draw();
if(q&&DEV=='pc')$('#lq').focus()}

function share(url,title){if(navigator.share){navigator.share({title:title,url:url}).catch(function(){})}else{navigator.clipboard&&navigator.clipboard.writeText(url);toast(t('link_copied'))}}
function toast(x){var e=$('#toast');if(!e){e=document.createElement('div');e.id='toast';e.className='toast';document.body.appendChild(e)}e.textContent=x;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove('show')},2500)}
function dlabel(d){/* برچسب دلخواه مدیر فقط در زبان اصلی؛ در زبان‌های دیگر ترجمه خودکار */if(d.tr&&d.tr[L])return d.tr[L];if(L==(D.settings.defaultLang||'fa')&&d.label)return d.label;return t('l_'+d.platform)!='l_'+d.platform?t('l_'+d.platform):(d.label||d.platform)}
function detail(id){var a=D.apps.find(function(x){return x.id==id});if(!a){M.innerHTML='<div class="box center pad" style="margin-top:30px"><h2>'+t('not_found')+'</h2><p class="muted">'+t('not_found_d')+'</p><a class="btn" href="#/">'+t('back_home')+'</a></div>';return}
var nm=tr(a,'name');document.title=nm+' | '+S('siteName');addRecent(a.id);setMeta(tr(a,'tagline')||tr(a,'description'),a.icon);var k=kind(a),os=OS,ds=(a.downloads||[]).slice(),pageUrl=location.href.split('#')[0].split('?')[0]+(L!='fa'?'?lang='+L:'')+'#/app/'+encodeURIComponent(a.id);
ds.sort(function(x,y){return(y.platform==os)-(x.platform==os)});
var multi=plats(a).length>1,feats=tr(a,'features')||[];
function dItem(d){var mine=d.platform==os&&multi,big=DEV!='pc'&&mb(d.size||(ds.length==1?a.size:''))>=100,meta=[d.version||a.version?t('version')+' '+fa(d.version||a.version):'',d.size?fa(d.size):''].filter(Boolean).join(' · ');
 return'<div class="dli'+(mine?' mine':'')+'">'+(mine?'<span class="mtag">'+t('fits')+'</span>':'')+'<div class="dlh"><span class="pi">'+(SV[d.platform]||'')+'</span><div><b>'+esc(dlabel(d))+'</b>'+(meta?'<small>'+esc(meta)+'</small>':'')+'</div></div>'+
 (big?'<p class="note2 warn sm">'+t('big_file',{s:esc(fa(d.size||a.size))})+'</p>':'')+(d.url?'<div class="dla"><a class="btn dlb" data-pl="'+esc(d.platform)+'" href="'+esc(d.url)+'" target="_blank" rel="noopener" download>'+SV.dl+' '+t('download')+'</a><button class="btn ghost sq" data-sh="'+esc(/^https?:/.test(d.url)?d.url:location.href.split('#')[0].split('?')[0]+d.url)+'" data-st="'+esc(nm+' — '+PN(d.platform))+'" title="'+esc(t('send_link'))+'">'+SV.share+'</button></div>':'<span class="btn ghost dis" style="width:100%">'+t('soon_btn')+'</span>')+((d.platform=='android'||d.platform=='windows'||d.platform=='ios')&&d.url?'<button type="button" class="lnkb" data-guide="'+esc(d.platform)+'">'+SV.info+t('how_install')+'</button>':'')+'</div>'}
/* همه فایل‌ها همیشه نشان داده می‌شوند؛ فایل مناسب دستگاه شما اول می‌آید و بقیه زیر «برای دستگاه‌های دیگر» */
var g1=ds.filter(function(d){return d.platform==os}),g2=ds.filter(function(d){return d.platform!=os});
var dl=ds.length?(g1.length&&g2.length?'<div class="dgh">'+(SV[os]||'')+t('your_dev_dl')+'</div>'+g1.map(dItem).join('')+'<div class="dgh">'+t('other_dev')+'</div>'+g2.map(dItem).join(''):ds.map(dItem).join('')):'<p class="muted">'+t('dl_soon')+'</p>';
var mob=ds.filter(function(d){return(d.platform=='android'||d.platform=='ios')&&d.url}).length,qrb=DEV=='pc'&&mob&&window.qrcode?'<div class="box qrb"><div class="qr">'+qrSvg(pageUrl)+'</div><div><h3>'+t('qr_t')+'</h3><p class="muted">'+t('qr_d')+'</p></div></div>':'';
var rel=apps().filter(function(x){return x.id!=a.id&&kind(x)==k}).slice(0,3),vids=(a.videos||[]).filter(function(v){return v.url}),docs=(a.docs||[]).filter(function(d){return d.url});
M.innerHTML='<nav class="bc"><a href="#/">'+t('home')+'</a> / <a href="#/list/'+k+'">'+(k=='game'?t('games'):t('apps'))+'</a> / <span>'+esc(nm)+'</span></nav><div class="det"><div><div class="box det-hd"><span class="icw lg"><img src="'+esc(a.icon||'icons/icon-192.png')+'" alt=""></span><div style="flex:1;min-width:0"><h1><bdi>'+esc(nm)+'</bdi></h1><div class="muted">'+esc(tr(a,'tagline'))+'</div><span class="tag'+(k=='game'?' gm':'')+'">'+esc(tyName(a))+'</span> '+(cat(a.category)?'<span class="tag">'+esc(cat(a.category))+'</span> ':'')+(isNew(a)?'<span class="tag nw">'+t('new')+'</span>':'')+'<div class="pbs" style="margin-top:8px">'+pbadges(a)+'</div><div class="dh-act">'+favBtn(a.id,1)+(a.updated?'<span class="muted upd">'+t('updated')+': '+esc(ago(a.updated))+'</span>':'')+'</div></div></div>'+
(vids.length?'<div class="box"><h3 style="margin-top:0">'+t('videos')+'</h3><div class="vids">'+vids.map(vidHtml).join('')+'</div></div>':'')+
((a.screenshots||[]).length?'<div class="box"><h3 style="margin-top:0">'+t('screenshots')+'</h3><div class="shots">'+a.screenshots.map(function(s){return'<img loading="lazy" src="'+esc(s)+'" alt="">'}).join('')+'</div></div>':'')+
'<div class="box"><h3 style="margin-top:0">'+t('intro')+'</h3><p class="pre">'+esc(tr(a,'description'))+'</p>'+(feats.length?'<h3>'+t('features')+'</h3><ul class="fl">'+feats.map(function(f){return'<li>'+esc(f)+'</li>'}).join('')+'</ul>':'')+'</div>'+
(tr(a,'changelog')?'<div class="box"><h3 style="margin-top:0">'+t('whats_new',{v:esc(fa(a.version||''))})+'</h3><p class="pre">'+esc(tr(a,'changelog'))+'</p></div>':'')+
(tr(a,'guide')?'<div class="box"><h3 style="margin-top:0">'+t('install_guide')+'</h3><p class="pre">'+esc(tr(a,'guide'))+'</p></div>':'')+
'</div><aside><div class="box"><h3 style="margin-top:0">'+t('dl_title')+'</h3>'+(multi?'<p class="note2">'+t('multi_note',{k:k=='game'?t('type_game'):t('type_app'),p:plats(a).map(PN).join(t('and')),i:'<span class="ii">'+SV.share+'</span>'})+'</p>':'')+(OS&&ds.length&&!fitsMe(a)?'<p class="note2 warn">'+t('no_os',{o:esc(devLabel())})+'</p>':'')+'<div class="dl">'+dl+'</div><div class="meta" style="margin-top:14px"><div><span>'+t('version')+'</span>'+esc(fa(a.version||'-'))+'</div><div><span>'+t('size')+'</span>'+esc(fa(a.size||'-'))+'</div><div><span>'+t('updated')+'</span>'+esc(a.updated?fdate(a.updated):'-')+'</div><div><span>'+t('maker')+'</span>'+esc(S('ownerName'))+'</div>'+(tr(a,'requirements')?'<div style="grid-column:1/-1"><span>'+t('req')+'</span>'+esc(fa(tr(a,'requirements')))+'</div>':'')+'</div><div class="shr"><span class="muted">'+t('share_on')+'</span><a class="soc s-whatsapp" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(nm+' — '+pageUrl)+'" title="WhatsApp">'+SO.whatsapp+'</a><a class="soc s-telegram" target="_blank" rel="noopener" href="https://t.me/share/url?url='+encodeURIComponent(pageUrl)+'&text='+encodeURIComponent(nm)+'" title="Telegram">'+SO.telegram+'</a><a class="soc s-facebook" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(pageUrl)+'" title="Facebook">'+SO.facebook+'</a><button type="button" class="soc" data-cp="'+esc(pageUrl)+'" title="'+esc(t('copy'))+'">'+SV.copy+'</button><button type="button" class="soc" id="shp" title="'+esc(t('share_page'))+'">'+SV.share+'</button></div></div>'+qrb+
(docs.length?'<div class="box"><h3 style="margin-top:0">'+t('docs')+'</h3><div class="docs">'+docs.map(function(d){return'<div class="doc"><span class="pi pdf">'+SV.pdf+'</span><div style="flex:1;min-width:0"><b>'+esc(vt(d)||t('docs'))+'</b>'+(d.size?'<small>'+esc(fa(d.size))+'</small>':'')+'</div><a class="btn ghost sm2" href="'+esc(d.url)+'" target="_blank" rel="noopener">'+t('view')+'</a><a class="btn sm2" href="'+esc(d.url)+'" download title="'+esc(t('download'))+'">'+SV.dl+'</a></div>'}).join('')+'</div></div>':'')+
((a.plans||[]).length?'<div class="box"><h3 style="margin-top:0">'+t('plans')+'</h3><div class="plans">'+a.plans.map(function(p,i){var pn=tr(p,'name');return'<div class="plan"><div style="display:flex;justify-content:space-between;gap:8px"><strong>'+esc(pn)+'</strong><b>'+esc(fa(tr(p,'price')))+'</b></div><div class="muted pre" style="font-size:13px">'+esc(tr(p,'features'))+'</div>'+(i>0?'<a class="btn wa" style="width:100%;margin-top:8px;height:36px" target="_blank" rel="noopener" href="'+wad(t('wa_act',{p:pn,a:nm}))+'">'+t('activate_wa')+'</a>':'')+'</div>'}).join('')+'</div></div>':'')+
'<div class="box"><h3 style="margin-top:0">'+t('question')+'</h3><a class="btn wa" style="width:100%" target="_blank" rel="noopener" href="'+wad(t('wa_q',{a:nm}))+'">'+t('msg_wa')+'</a><a class="btn ghost" style="width:100%;margin-top:8px" target="_blank" rel="noopener" href="'+wad(t('report_msg',{a:nm,v:a.version||''}))+'">'+SV.bug+' '+t('report')+'</a></div></aside></div>'+
(rel.length?sec(k=='game'?t('related_games'):t('related_apps'),'#/list/'+k,rel):'');
$$('[data-sh]').forEach(function(b){b.onclick=function(){share(b.dataset.sh,b.dataset.st)}});
$('#shp').onclick=function(){share(pageUrl,nm)};
var shl=$$('.shots img').map(function(i){return i.getAttribute('src')});$$('.shots img').forEach(function(im,n){im.onclick=function(){gallery(shl,n)}});
ld({'@context':'https://schema.org','@type':(k=='game'?'VideoGame':'SoftwareApplication'),name:nm,description:tr(a,'tagline')||'',image:a.icon?absU(a.icon):undefined,operatingSystem:plats(a).map(function(p){return t('p_'+p)}).join(', '),applicationCategory:k=='game'?'GameApplication':'BusinessApplication',softwareVersion:a.version||undefined,author:{'@type':'Person',name:S('ownerName')},offers:{'@type':'Offer',price:'0',priceCurrency:'AFN'}})}
/* لینک‌های شبکه‌های اجتماعی از تنظیمات */
var SOC=['whatsapp','phone','email','telegram','facebook','youtube','instagram','tiktok','website'];
function socUrl(k){var s=D.settings,v=String(s[k]||'').trim();if(!v)return'';if(k=='whatsapp')return wa(t('wa_hello'));if(k=='phone')return'tel:'+v.replace(/\s/g,'');if(k=='email')return'mailto:'+v;if(k=='telegram'&&!/^https?:/.test(v))return'https://t.me/'+v.replace(/^@/,'');if(!/^https?:/.test(v))return'https://'+v;return v}
function socName(k){return{whatsapp:t('whatsapp'),phone:t('phone'),email:t('email'),telegram:'Telegram',facebook:'Facebook',youtube:'YouTube',instagram:'Instagram',tiktok:'TikTok',website:'Website'}[k]}
function socials(){return SOC.filter(function(k){return socUrl(k)}).map(function(k){return'<a class="soc s-'+k+'" href="'+esc(socUrl(k))+'" target="_blank" rel="noopener" title="'+esc(socName(k))+'" aria-label="'+esc(socName(k))+'">'+SO[k]+'</a>'}).join('')}
function lt(l){var x=l.titles&&l.titles[L];return x||l.title||l.url}
function links(place){return(D.settings.links||[]).filter(function(l){return l.url&&(l.place||'footer')==place||l.place=='both'&&l.url})}
function about(){var s=D.settings,all=apps(),pc=all.filter(function(a){return kind(a)=='app'}).length,gc=all.filter(function(a){return kind(a)=='game'}).length,pl={};all.forEach(function(a){plats(a).forEach(function(p){pl[p]=1})});
document.title=t('about')+' | '+S('siteName');setMeta(S('ownerBio'),s.ownerPhoto);
var st=[[pc,t('stat_app')],[gc,t('stat_game')],[Object.keys(pl).length,t('st_plat')],[enabled().length,t('st_lang')]].filter(function(x){return x[0]>0});
M.innerHTML='<section class="box ab-hero"><div class="about"><div class="ph">'+(s.ownerPhoto?'<img src="'+esc(s.ownerPhoto)+'" alt="">':'<img src="icons/logo-hero.png" alt="">')+'</div><div><span class="kick">'+t('about_k')+'</span><h1>'+esc(S('ownerName'))+'</h1><div class="muted">'+esc(S('ownerTitle'))+'</div><p class="pre">'+esc(S('ownerBio'))+'</p><p class="slog2">«'+t('slogan')+'»</p></div></div>'+(st.length?'<div class="abst">'+st.map(function(x){return'<div><b>'+fa(x[0])+'</b><span>'+x[1]+'</span></div>'}).join('')+'</div>':'')+'</section>'+
'<h2 class="sec">'+t('values')+'</h2><div class="vals">'+[1,2,3,4].map(function(n){return'<div class="val v'+n+'"><i>'+['✓','◆','☎','↻'][n-1]+'</i><b>'+t('v'+n+'t')+'</b><span class="muted">'+t('v'+n+'d')+'</span></div>'}).join('')+'</div>'+
'<div class="box thanks"><div class="th-ic">♥</div><div><h3>'+t('thanks_t')+'</h3><p>'+t('thanks_d')+'</p><b class="sig">— '+esc(S('ownerName'))+'</b></div></div>'+
'<div class="box"><h3 style="margin-top:0">'+t('contacts')+'</h3><div class="meta">'+
SOC.filter(function(k){return socUrl(k)}).map(function(k){var v=k=='whatsapp'?String(s.whatsapp):s[k];return'<div><span>'+esc(socName(k))+'</span><a href="'+esc(socUrl(k))+'" target="_blank" rel="noopener" dir="ltr" class="cv">'+esc(v)+'</a></div>'}).join('')+
(S('address')?'<div><span>'+t('address')+'</span>'+esc(S('address'))+'</div>':'')+'</div>'+((s.links||[]).filter(function(l){return l.url}).length?'<h3>'+t('links')+'</h3><div class="lnks">'+(s.links||[]).filter(function(l){return l.url}).map(function(l){return'<a class="btn ghost" href="'+esc(l.url)+'" target="_blank" rel="noopener">'+SO.link+esc(lt(l))+'</a>'}).join('')+'</div>':'')+'</div>'+
(s.whatsapp?'<div class="box cta-b"><div><h3>'+t('cta_t')+'</h3><p class="muted">'+t('cta_d')+'</p></div><a class="btn wa" target="_blank" rel="noopener" href="'+wa(t('wa_site',{s:S('siteName')}))+'">'+SO.whatsapp+' '+t('msg_wa')+'</a></div>':'')}
/* ===================== v6: امکانات تازه ===================== */
/* علاقه‌مندی‌ها و دیده‌شده‌های اخیر — فقط در همین مرورگر ذخیره می‌شود */
function lsGet(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function favs(){return lsGet('sa_fav',[])}
function isFav(id){return favs().indexOf(id)>-1}
function togFav(id){var f=favs(),i=f.indexOf(id);if(i>-1)f.splice(i,1);else f.unshift(id);lsSet('sa_fav',f);toast(i>-1?t('fav_rm'):t('fav_added'));return i<0}
function favBtn(id,big){var on=isFav(id);return'<button type="button" class="fav'+(on?' on':'')+(big?' big':'')+'" data-fav="'+esc(id)+'" aria-pressed="'+on+'" title="'+esc(on?t('fav_rm'):t('fav_add'))+'">'+SV.heart+(big?'<span>'+(on?t('fav_rm'):t('fav_add'))+'</span>':'')+'</button>'}
function addRecent(id){var r=lsGet('sa_recent',[]).filter(function(x){return x!=id});r.unshift(id);lsSet('sa_recent',r.slice(0,8))}
function byIds(ids){var m={};apps().forEach(function(a){m[a.id]=a});return ids.map(function(i){return m[i]}).filter(Boolean)}
/* جستجوی هوشمند: ي/ی، ك/ک، اعداد فارسی و انگلیسی یکی حساب می‌شوند */
function nz(s){return String(s||'').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[ۀة]/g,'ه').replace(/[أإآ]/g,'ا').replace(/[\u200c\u064b-\u065f]/g,'').replace(/[۰-۹]/g,function(c){return'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)}).replace(/[٠-٩]/g,function(c){return'٠١٢٣٤٥٦٧٨٩'.indexOf(c)}).toLowerCase()}
/* تاریخ: «۳ روز پیش» و تاریخ هجری شمسی */
function pdate(s){if(!s)return null;var d=new Date(String(s).replace(/[۰-۹]/g,function(c){return'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)}));return isNaN(d)?null:d}
function ago(s){var d=pdate(s);if(!d)return'';var n=Math.floor((Date.now()-d.getTime())/864e5);if(n<1)return t('ago_today');if(n<31)return t('ago_d',{n:fa(n)});if(n<365)return t('ago_m',{n:fa(Math.floor(n/30))});return t('ago_y',{n:fa(Math.floor(n/365))})}
function fdate(s){var d=pdate(s);if(!d)return s||'-';try{return d.toLocaleDateString(L=='en'?'en-GB':(L=='ps'?'ps-AF':'fa-AF')+'-u-ca-persian',{year:'numeric',month:'long',day:'numeric'})}catch(e){return s}}
/* حجم فایل به مگابایت (برای هشدار فایل بزرگ) */
function mb(s){var m=nz(s).replace(/,/g,'.').match(/([\d.]+)\s*(gb|mb|kb|گیگ|مگ|کیلو)/i);if(!m)return 0;var n=parseFloat(m[1]),u=m[2].toLowerCase();return/gb|گیگ/.test(u)?n*1024:/kb|کیلو/.test(u)?n/1024:n}
/* پیام واتساپ با نوع دستگاه کاربر */
function wad(x){return wa(x+'\n\n'+t('dev_you')+': '+devLabel())}
/* کد QR برای اسکن با گوشی */
function qrSvg(txt){try{var q=qrcode(0,'M');q.addData(txt);q.make();return q.createSvgTag({cellSize:4,margin:2,scalable:true})}catch(e){return''}}
/* توضیحات صفحه برای گوگل و شبکه‌های اجتماعی */
function setMeta(desc,img){function m(sel,attr,val){var e=document.head.querySelector(sel);if(e)e.setAttribute(attr,val)}var d=String(desc||S('tagline')||'').slice(0,180);m('meta[name=description]','content',d);m('meta[property="og:description"]','content',d);m('meta[property="og:title"]','content',document.title);if(img)m('meta[property="og:image"]','content',absU(img));m('meta[property="og:url"]','content',location.href)}
function absU(u){return/^https?:/.test(u)?u:location.href.split('#')[0].split('?')[0]+u}
function ld(o){var e=$('#ld');if(!e){e=document.createElement('script');e.type='application/ld+json';e.id='ld';document.head.appendChild(e)}e.textContent=o?JSON.stringify(o):''}
/* پنجره کوچک (راهنمای نصب و غیره) */
function modal(title,html){closeModal();var w=document.createElement('div');w.className='mdl';w.id='mdl';w.innerHTML='<div class="mdl-b box" role="dialog" aria-modal="true"><button class="icon-btn mdl-x" aria-label="'+esc(t('close'))+'">×</button><h3>'+title+'</h3>'+html+'</div>';w.onclick=function(e){if(e.target==w||e.target.closest('.mdl-x'))closeModal()};document.body.appendChild(w);document.body.classList.add('noscroll')}
function closeModal(){var w=$('#mdl');if(w)w.parentNode.removeChild(w);document.body.classList.remove('noscroll')}
function ltrw(x){return String(x).replace(/[A-Za-z][A-Za-z0-9 .'’\-]*[A-Za-z0-9]/g,function(w){return'<bdi dir="ltr">'+w+'</bdi>'})}
function steps(s){return'<ol class="steps">'+String(s).split('|').map(function(x){return'<li>'+(LG[L].dir=='rtl'?ltrw(x):x)+'</li>'}).join('')+'</ol>'}
function guide(p){if(p=='android')modal(t('apk_t'),steps(t('apk_s')));else if(p=='windows')modal(t('exe_t'),steps(t('exe_s')));else if(p=='ios')modal(t('h_ios_t'),steps(t('h_ios_s')))}
/* گالری عکس‌ها با قبلی/بعدی، کشیدن انگشت و دکمه Esc */
function gallery(list,i){closeModal();var w=document.createElement('div');w.className='lb';w.id='mdl';function show(){w.innerHTML='<img src="'+esc(list[i])+'" alt=""><button class="lbn lbp" aria-label="'+esc(t('prev'))+'">‹</button><button class="lbn lbx" aria-label="'+esc(t('next'))+'">›</button><button class="lbn lbc" aria-label="'+esc(t('close'))+'">×</button><span class="lbi">'+fa(i+1)+' / '+fa(list.length)+'</span>'}
function go(d){i=(i+d+list.length)%list.length;show()}show();w.onclick=function(e){if(e.target.closest('.lbp'))go(LG[L].dir=='rtl'?1:-1);else if(e.target.closest('.lbx'))go(LG[L].dir=='rtl'?-1:1);else if(e.target.tagName!='IMG')closeModal()};
var sx=0;w.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});w.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)go(dx>0?1:-1)});w._k=go;document.body.appendChild(w);document.body.classList.add('noscroll')}
/* صفحه راهنما */
function help(){document.title=t('help')+' | '+S('siteName');setMeta(t('help_d'));
var sec2=[['android',t('h_and_t'),t('apk_s')],['windows',t('exe_t'),t('exe_s')],['ios',t('h_ios_t'),t('h_ios_s')],['pro',t('h_pro_t'),t('h_pro_s')]];
M.innerHTML='<div class="lh"><h1>'+t('help_t')+'</h1></div><p class="muted lead">'+t('help_d')+'</p><div class="hgrid">'+sec2.map(function(x){return'<div class="box hcard'+(x[0]==OS?' mine':'')+'"><div class="hc-h"><span class="pi">'+(SV[x[0]]||SV.star)+'</span><h3>'+x[1]+'</h3>'+(x[0]==OS?'<span class="tag fit">'+t('fits')+'</span>':'')+'</div>'+steps(x[2])+'</div>'}).join('')+'</div>'+
'<h2 class="sec">'+t('faq')+'</h2><div class="faq">'+[1,2,3,4,5,6].map(function(n){return'<details class="box"><summary>'+ltrw(t('q'+n))+'</summary><p>'+ltrw(t('a'+n))+'</p></details>'}).join('')+'</div>'+
(D.settings.whatsapp?'<div class="box cta-b"><div><h3>'+t('cta_t')+'</h3><p class="muted">'+t('cta_d')+'</p></div><a class="btn wa" href="#/contact">'+SO.whatsapp+' '+t('contact')+'</a></div>':'')}
/* صفحه تماس: پیام آماده برای واتساپ */
function contact(){document.title=t('contact')+' | '+S('siteName');setMeta(t('c_d'));var o=apps();
M.innerHTML='<div class="lh"><h1>'+t('c_t')+'</h1></div><div class="det"><div class="box"><p class="muted" style="margin-top:0">'+t('c_d')+'</p><form id="cf" class="cform"><label>'+t('c_name')+'<input id="cn" autocomplete="name"></label><label>'+t('c_sub')+'<select id="cs">'+[1,2,3,4].map(function(n){return'<option>'+t('c_s'+n)+'</option>'}).join('')+'</select></label>'+(o.length?'<label>'+t('c_app')+'<select id="ca"><option value="">—</option>'+o.map(function(a){return'<option>'+esc(tr(a,'name'))+'</option>'}).join('')+'</select></label>':'')+'<label>'+t('c_msg')+'<textarea id="cm2" rows="5" required></textarea></label><button class="btn wa" type="submit">'+SO.whatsapp+' '+t('c_send')+'</button></form></div>'+
'<aside><div class="box"><h3 style="margin-top:0">'+t('contacts')+'</h3><div class="meta one">'+SOC.filter(function(k){return socUrl(k)}).map(function(k){var v=k=='whatsapp'?String(D.settings.whatsapp):D.settings[k];return'<div><span>'+esc(socName(k))+'</span><a href="'+esc(socUrl(k))+'" target="_blank" rel="noopener" dir="ltr" class="cv">'+esc(v)+'</a> <button type="button" class="cp" data-cp="'+esc(v)+'" title="'+esc(t('copy'))+'">⧉</button></div>'}).join('')+(S('address')?'<div><span>'+t('address')+'</span>'+esc(S('address'))+'</div>':'')+'</div></div></aside></div>';
$('#cf').onsubmit=function(e){e.preventDefault();var m=$('#cm2').value.trim();if(!m){$('#cm2').focus();return}var x=t('c_s_l')+': '+$('#cs').value+($('#ca')&&$('#ca').value?'\n'+t('c_app')+': '+$('#ca').value:'')+($('#cn').value.trim()?'\n'+t('c_name')+': '+$('#cn').value.trim():'')+'\n\n'+m;window.open(wad(x),'_blank')}}
/* صفحه علاقه‌مندی‌ها */
function favPage(){document.title=t('fav')+' | '+S('siteName');var r=byIds(favs());
M.innerHTML='<div class="lh"><h1>'+t('fav')+' <span class="cnt">'+t('count',{n:fa(r.length)})+'</span></h1></div><div class="grid">'+(r.length?r.map(card).join(''):'<div class="box center empty" style="grid-column:1/-1"><div class="ei">'+SV.heart+'</div><b>'+t('fav_empty')+'</b><p class="muted">'+t('fav_empty_d')+'</p><a class="btn" href="#/list/all">'+t('view_apps')+'</a></div>')+'</div>'}
/* برای مرورگرهای قدیمی (UC، Opera Mini و...) که فاصله flex را نمی‌شناسند */
(function(){var d=document.createElement('div');d.style.display='flex';d.style.flexDirection='column';d.style.rowGap='1px';d.appendChild(document.createElement('div'));d.appendChild(document.createElement('div'));document.body.appendChild(d);var ok=d.scrollHeight===1;d.parentNode.removeChild(d);if(!ok)document.documentElement.classList.add('nogap');if(!(window.CSS&&CSS.supports&&(CSS.supports('backdrop-filter','blur(1px)')||CSS.supports('-webkit-backdrop-filter','blur(1px)'))))document.documentElement.classList.add('noblur')})();

function route(){var h=location.hash.slice(1)||'/',q='',i=h.indexOf('?');if(i>-1){q=QP(h.slice(i+1),'q')||'';h=h.slice(0,i)}applyLang();var p=h.split('/');
document.title=S('siteName')+' | '+(D.settings.siteNameEn||'');$('#nav').classList.remove('open');$('#nav a')&&0;$('#lgm')&&$('#lgm').classList.remove('open');
closeModal();ld(null);var key='#'+h;$$('.nav a,.bnav a').forEach(function(a){var hr=a.getAttribute('href');a.classList.toggle('on',hr==key||(hr!='#/'&&p[1]=='list'&&hr=='#/list/'+(p[2]||'all')))});
if(p[1]=='app')detail(decodeURIComponent(p[2]));else if(p[1]=='list')list(p[2],q);else if(p[1]=='about')about();else if(p[1]=='help')help();else if(p[1]=='contact')contact();else if(p[1]=='fav')favPage();else home();
M.classList.remove('fadein');void M.offsetWidth;M.classList.add('fadein');
/* برگشت به همان جای قبلی صفحه، وقتی دکمه برگشت زده شود */
var y=0;try{y=+sessionStorage.getItem('scr:'+location.hash)||0}catch(e){}if(!BACK)y=0;BACK=false;window.scrollTo(0,y)}
var BACK=false;window.addEventListener('popstate',function(){BACK=true});
function shell(){var s=D.settings,e=enabled();$('#bName').textContent=L=='en'&&s.siteNameEn?s.siteNameEn:S('siteName');$('#bEn').textContent=L=='en'?(s.siteName||''):(s.siteNameEn||'');
$('#hdrWa').href=wa(t('wa_site',{s:S('siteName')}));$('#hdrWa').textContent=t('whatsapp');$('#hdrWa').style.display=s.whatsapp?'':'none';$('#themeBtn').title=t('theme');
$('#nav').innerHTML='<a href="#/">'+t('home')+'</a><a href="#/list/app">'+t('apps')+'</a><a href="#/list/game">'+t('games')+'</a><a href="#/help">'+t('help')+'</a><a href="#/about">'+t('about')+'</a><a href="#/contact">'+t('contact')+'</a>'+links('header').map(function(l){return'<a href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(lt(l))+'</a>'}).join('');
var lb=$('#lgBox');if(e.length>1){lb.style.display='';$('#lgBtn').innerHTML=SV.globe+'<span>'+esc(LG[L].name)+'</span>';$('#lgBtn').title=t('language');
$('#lgm').innerHTML=e.map(function(x){return'<button data-l="'+x+'" class="'+(x==L?'on':'')+'" dir="'+LG[x].dir+'" lang="'+LG[x].code+'">'+esc(LG[x].name)+'</button>'}).join('');
$$('#lgm button').forEach(function(b){b.onclick=function(){$('#lgm').classList.remove('open');setLang(b.dataset.l)}})}else lb.style.display='none';
var so=socials(),fl=links('footer');
$('#ftr').innerHTML='<div><b style="color:var(--fg)">'+esc(S('siteName'))+'</b><br>'+esc(S('tagline'))+'<br><small class="fslog">'+t('slogan')+'</small>'+(so?'<div class="socs">'+so+'</div>':'')+'</div><div class="fl2"><a href="#/list/app">'+t('apps')+'</a><a href="#/list/game">'+t('games')+'</a><a href="#/fav">'+t('fav')+'</a><a href="#/help">'+t('help')+'</a><a href="#/about">'+t('about')+'</a><a href="#/contact">'+t('contact')+'</a>'+fl.map(function(l){return'<a href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(lt(l))+'</a>'}).join('')+'</div><div>© '+fa(new Date().getFullYear())+' '+esc(S('ownerName'))+' — '+t('rights')+'</div><div class="ftools"><span class="fzc" role="group" aria-label="'+esc(t('font'))+'"><span>'+t('font')+'</span><button type="button" data-fz="-1" aria-label="A-">A−</button><button type="button" data-fz="1" aria-label="A+">A+</button></span>'+(standalone()?'':'<button type="button" class="btn ghost sm2 instb"'+(bip||OS=='ios'?'':' style="display:none"')+'>'+SV.dl+' '+t('install')+'</button>')+'</div>';
/* منوی پایین برای گوشی */
var bn=$('.bnav');if(!bn){bn=document.createElement('nav');bn.className='bnav';document.body.appendChild(bn)}bn.innerHTML=[['#/',SV.home,t('home')],['#/list/app',SV.apps,t('apps')],['#/list/game',SV.game,t('games')],['#/fav',SV.heart,t('fav')],['#/help',SV.info,t('help')]].map(function(x){return'<a href="'+x[0]+'">'+x[1]+'<span>'+x[2]+'</span></a>'}).join('');
$('#srchBtn')&&($('#srchBtn').title=t('search'));var sk=$('.skip');if(sk)sk.textContent=t('skip');
var f=$('.fab');if(s.whatsapp){if(!f){f=document.createElement('a');f.className='fab';f.target='_blank';f.rel='noopener';f.innerHTML=SO.whatsapp.replace('<svg','<svg width="28" height="28"');document.body.appendChild(f)}f.href=wa(t('wa_hello'));f.title=t('whatsapp')}else if(f)f.remove();
var pb=$('#pvb');if(PREV){if(!pb){pb=document.createElement('div');pb.id='pvb';pb.className='pvb';document.body.insertBefore(pb,document.body.firstChild)}pb.innerHTML='<span>'+t('preview')+'</span><a href="./">'+t('close_preview')+'</a>'}}
/* حالت شب/روز: اگر کاربر انتخاب نکرده باشد، از تنظیم گوشی/کمپیوتر پیروی می‌کند */
var th=localStorage.getItem('theme');if(th=='dark'||(!th&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark');
function themeMeta(){var m=document.head.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',document.documentElement.classList.contains('dark')?'#0a1324':'#e9f6f4')}themeMeta();
$('#themeBtn').onclick=function(){var d=document.documentElement.classList.toggle('dark');localStorage.setItem('theme',d?'dark':'light');themeMeta()};
$('#menuBtn').onclick=function(e){e.stopPropagation();$('#nav').classList.toggle('open')};
$('#lgBtn').onclick=function(e){e.stopPropagation();$('#lgm').classList.toggle('open')};
document.addEventListener('click',function(e){$('#lgm').classList.remove('open');if(!e.target.closest('#nav'))$('#nav').classList.remove('open')});
/* اندازه متن */
var fz=lsGet('sa_fz',0);function applyFz(){document.documentElement.style.fontSize=(100+fz*8)+'%';document.documentElement.setAttribute('data-fz',fz)}applyFz();
/* کلیک‌های عمومی: قلب علاقه‌مندی، کپی، دکمه‌های دانلود، اندازه متن، نصب سایت */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-fav]');
 if(b){e.preventDefault();e.stopPropagation();var on=togFav(b.getAttribute('data-fav'));$$('[data-fav="'+b.getAttribute('data-fav')+'"]').forEach(function(x){x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);var s=x.querySelector('span');if(s)s.textContent=on?t('fav_rm'):t('fav_add')});return}
 b=e.target.closest&&e.target.closest('[data-cp]');if(b){e.preventDefault();copyTxt(b.getAttribute('data-cp'));return}
 b=e.target.closest&&e.target.closest('[data-fz]');if(b&&b.tagName=='BUTTON'){fz=Math.max(-1,Math.min(3,fz+(+b.getAttribute('data-fz'))));lsSet('sa_fz',fz);applyFz();return}
 b=e.target.closest&&e.target.closest('.dlb');if(b){var p=b.getAttribute('data-pl');toast(t('dl_start'));if(p=='android'||p=='windows')setTimeout(function(){guide(p)},900)}
 b=e.target.closest&&e.target.closest('[data-guide]');if(b){e.preventDefault();guide(b.getAttribute('data-guide'))}
 b=e.target.closest&&e.target.closest('.instb');if(b){e.preventDefault();doInstall()}
 b=e.target.closest&&e.target.closest('#srchBtn');if(b){e.preventDefault();openSearch()}});
function copyTxt(x){function ok(){toast(t('link_copied'))}if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(x).then(ok,function(){fb()});else fb();function fb(){var ta=document.createElement('textarea');ta.value=x;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}document.body.removeChild(ta)}}
/* عکس خراب → لوگوی سایت */
document.addEventListener('error',function(e){var i=e.target;if(i&&i.tagName=='IMG'&&!i._fb){i._fb=1;i.src='icons/icon-192.png'}},true);
/* جستجوی سریع از سرخط سایت (کلید / هم کار می‌کند) */
function openSearch(){modal(t('search'),'<form id="qsf" class="search"><input id="qsi" type="search" placeholder="'+esc(t('search_ph'))+'"><button class="btn">'+t('search')+'</button></form><div id="qsr" class="qsr"></div>');var i=$('#qsi');i.focus();
 i.oninput=function(){var k=nz(i.value).trim();$('#qsr').innerHTML=k?apps().filter(function(a){return nz([a.name,a.tagline,tr(a,'name'),tr(a,'tagline')].join(' ')).indexOf(k)>-1}).slice(0,6).map(function(a){return'<a href="#/app/'+esc(a.id)+'" class="qsi"><img src="'+esc(a.icon||'icons/icon-192.png')+'" alt=""><span><b><bdi>'+esc(tr(a,'name'))+'</bdi></b><small class="muted">'+esc(tyName(a))+'</small></span></a>'}).join(''):''};
 $('#qsf').onsubmit=function(e){e.preventDefault();closeModal();location.hash='#/list/all?q='+encodeURIComponent(i.value)}}
document.addEventListener('keydown',function(e){if(e.key=='Escape'){closeModal();$('#nav').classList.remove('open')}var g=$('#mdl');if(g&&g._k&&(e.key=='ArrowLeft'||e.key=='ArrowRight'))g._k((e.key=='ArrowLeft')==(LG[L].dir=='rtl')?1:-1);
 if(e.key=='/'&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||'')){e.preventDefault();openSearch()}});
/* سرخط هنگام پایین رفتن کوچک می‌شود + دکمه بالای صفحه */
var tb=document.createElement('button');tb.className='totop';tb.innerHTML=SV.up;tb.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};document.body.appendChild(tb);
var sct=0;window.addEventListener('scroll',function(){if(sct)return;sct=setTimeout(function(){sct=0;var y=window.pageYOffset||0;document.documentElement.classList.toggle('scrolled',y>10);tb.classList.toggle('show',y>600);try{sessionStorage.setItem('scr:'+location.hash,y)}catch(e){}},80)},{passive:true});
/* قطع و وصل انترنت */
function net(on){var b=$('#netb');if(on){if(b){b.parentNode.removeChild(b);toast(t('online'))}return}if(!b){b=document.createElement('div');b.id='netb';b.className='netb';b.textContent=t('offline');document.body.appendChild(b)}}
window.addEventListener('offline',function(){net(false)});window.addEventListener('online',function(){net(true)});
/* نصب سایت مثل یک برنامه (PWA) */
var bip=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();bip=e;$$('.instb').forEach(function(x){x.style.display=''})});
function standalone(){return(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone}
function doInstall(){if(bip){bip.prompt();bip=null}else if(OS=='ios')modal(t('install'),'<p>'+t('install_ios')+'</p>');else modal(t('install'),'<p>'+t('install_other')+'</p>')}
/* پیشنهاد زبان بر اساس زبان مرورگر */
function langSug(){if(localStorage.getItem('lang')||sessionStorage.getItem('sa_ls'))return;var bl=String((navigator.languages&&navigator.languages[0])||navigator.language||'').slice(0,2).toLowerCase(),m={ps:'ps',uz:'uz',tk:'tk',en:'en'}[bl];if(!m||m==L||enabled().indexOf(m)<0)return;
 var b=document.createElement('div');b.className='lsug box';b.setAttribute('dir',LG[m].dir);b.innerHTML='<span>'+esc((TX[m]&&TX[m].lang_sug||TX.fa.lang_sug).replace('{l}',LG[m].name))+'</span><button class="btn sm2" data-l="'+m+'">'+esc(LG[m].name)+'</button><button class="icon-btn" aria-label="×">×</button>';document.body.appendChild(b);
 b.onclick=function(e){var x=e.target.closest('[data-l]');sessionStorage.setItem('sa_ls',1);b.parentNode.removeChild(b);if(x)setLang(x.getAttribute('data-l'))}}

M.innerHTML='<div class="sk sk-h"></div><div class="grid">'+'<div class="sk sk-c"></div>'.repeat(3)+'</div>';
function start(j){D=j;D.apps=D.apps||[];D.categories=D.categories||[];D.settings=D.settings||{};L=pickLang();applyLang();shell();route();window.onhashchange=route;if(!navigator.onLine)net(false);setTimeout(langSug,1500)}
/* حالت پیش‌نمایش (دمو): اطلاعات ذخیره‌نشده پنل مدیریت را نشان می‌دهد */
var pv=QP(location.search,'preview');
if(pv){try{var pj=JSON.parse(localStorage.getItem('sa_preview')||'null');if(pj){PREV=true;start(pj)}}catch(e){}}
if(!PREV)fetch('data/site.json?v='+Date.now()).then(function(r){return r.json()}).then(start).catch(function(){var l=localStorage.getItem('lang')||'fa';M.innerHTML='<p class="center pad">'+((TX[l]||TX.fa).load_err)+'</p>'});
if('serviceWorker' in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(function(){});
})();
