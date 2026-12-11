/* تشخیص خودکار نام، نسخه و آیکن از روی فایل APK و EXE */
(function(G){
function rd(f,o,n){return f.slice(o,o+n).arrayBuffer().then(function(b){return new DataView(b)})}
function u16s(dv,o,max){var s='';for(var i=0;i<max;i++){var c=dv.getUint16(o+i*2,true);if(!c)break;s+=String.fromCharCode(c)}return s}
function exe(f){var pe,secs=[],rsrc;
 return rd(f,0,64).then(function(d){if(d.getUint16(0,true)!=0x5A4D)throw new Error('فایل EXE معتبر نیست');pe=d.getUint32(60,true);return rd(f,pe,264)}).then(function(d){
  if(d.getUint32(0,true)!=0x4550)throw new Error('فایل EXE معتبر نیست');var ns=d.getUint16(6,true),os=d.getUint16(20,true),mag=d.getUint16(24,true);
  var ddo=24+(mag==0x20b?112:96),rva=d.getUint32(ddo+16,true);var st=pe+24+os;
  return rd(f,st,ns*40).then(function(s){for(var i=0;i<ns;i++){var b=i*40;secs.push({va:s.getUint32(b+12,true),vs:s.getUint32(b+8,true),raw:s.getUint32(b+20,true),rs:s.getUint32(b+16,true)})}
   var sec=secs.find(function(x){return rva>=x.va&&rva<x.va+Math.max(x.vs,x.rs)});if(!sec)return null;rsrc={off:sec.raw+(rva-sec.va),sec:sec};
   return rd(f,rsrc.off,Math.min(sec.rs,8*1048576))})}).then(function(R){if(!R)return{};
  var base=rsrc.off;function off(rva){return rsrc.sec.raw+(rva-rsrc.sec.va)}
  function dir(o){var n=R.getUint16(o+12,true)+R.getUint16(o+14,true),a=[];for(var i=0;i<n;i++){var e=o+16+i*8,id=R.getUint32(e,true),p=R.getUint32(e+4,true);a.push({id:id&0x7fffffff,named:!!(id&0x80000000),sub:!!(p&0x80000000),p:p&0x7fffffff})}return a}
  function leaves(t){var out=[];var L1=dir(0).find(function(x){return!x.named&&x.id==t});if(!L1)return out;dir(L1.p).forEach(function(n){dir(n.p).forEach(function(l){out.push({id:n.id,d:l.p,de:{rva:R.getUint32(l.p,true),size:R.getUint32(l.p+4,true)}})})});return out}
  var res={},v=leaves(16)[0];
  var pv=Promise.resolve();
  if(v)pv=rd(f,off(v.de.rva),v.de.size).then(function(V){var b=new Uint8Array(V.buffer);
   for(var i=0;i+52<b.length;i+=4){if(V.getUint32(i,true)==0xFEEF04BD){var ms=V.getUint32(i+8,true),ls=V.getUint32(i+12,true);res.fileVersion=[ms>>>16,ms&65535,ls>>>16,ls&65535].join('.');break}}
   ['ProductName','FileDescription','ProductVersion','FileVersion','CompanyName','InternalName','OriginalFilename'].forEach(function(k){
    var key=new Uint8Array((k.length+1)*2);for(var j=0;j<k.length;j++)key[j*2]=k.charCodeAt(j);
    outer:for(var i=0;i<b.length-key.length;i+=2){for(var j=0;j<key.length;j++)if(b[i+j]!==key[j])continue outer;var p=i+key.length;while(p%4)p++;var s=u16s(V,p,260).trim();if(s){res[k]=s;break}}})});
  return pv.then(function(){
   var gi=leaves(14)[0];if(!gi)return res;var icons=leaves(3);
   return rd(f,off(gi.de.rva),gi.de.size).then(function(g){var n=g.getUint16(4,true),best=null;for(var i=0;i<n;i++){var e=6+i*14,w=g.getUint8(e)||256,bc=g.getUint16(e+6,true),id=g.getUint16(e+12,true);var sc=w*100+bc;if(!best||sc>best.sc)best={sc:sc,id:id,w:w,h:g.getUint8(e+1)||256,cc:g.getUint8(e+2),bc:bc,pl:g.getUint16(e+4,true)}}
    var ic=best&&icons.find(function(x){return x.id==best.id});if(!ic)return res;
    return rd(f,off(ic.de.rva),ic.de.size).then(function(I){var data=new Uint8Array(I.buffer);
     if(data[0]==0x89&&data[1]==0x50){res.icon=new Blob([data],{type:'image/png'});res.iconExt='png'}
     else{var h=new Uint8Array(22),hv=new DataView(h.buffer);hv.setUint16(2,1,true);hv.setUint16(4,1,true);h[6]=best.w&255;h[7]=best.h&255;h[8]=best.cc;hv.setUint16(10,best.pl,true);hv.setUint16(12,best.bc,true);hv.setUint32(14,data.length,true);hv.setUint32(18,22,true);res.icon=new Blob([h,data],{type:'image/x-icon'});res.iconExt='ico'}
     return res})})})}).then(function(r){
  var vv=(r.ProductVersion||'').match(/\d+(\.\d+)+/)||(r.FileVersion||'').match(/\d+(\.\d+)+/);if(vv)r.ProductVersion=vv[0];var name=r.ProductName||r.FileDescription||f.name.replace(/\.exe$/i,'');var ver=(r.ProductVersion||r.FileVersion||r.fileVersion||'').replace(/,\s*/g,'.').replace(/^(\d+\.\d+\.\d+)\.0$/,'$1');
  return{platform:'windows',name:name,version:ver,company:r.CompanyName||'',icon:r.icon,iconExt:r.iconExt,size:f.size,file:f}})}
function loadAIP(){if(G.AppInfoParser)return Promise.resolve();return new Promise(function(ok,no){var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/app-info-parser@1.1.6/dist/app-info-parser.min.js';s.onload=ok;s.onerror=function(){no(new Error('کتابخانه خواندن APK بار نشد؛ انترنت را بررسی کنید'))};document.head.appendChild(s)})}
function b64blob(u){if(!u||u.indexOf('data:')!=0)return null;var p=u.split(','),m=p[0].match(/:(.*?);/)[1],bin=atob(p[1]),a=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:m})}
function apk(f){return loadAIP().then(function(){return new G.AppInfoParser(f).parse()}).then(function(i){var lab=i.application&&i.application.label;if(Array.isArray(lab))lab=lab[0];
 var ic=b64blob(i.icon);return{platform:'android',name:lab||f.name.replace(/\.apk$/i,''),version:i.versionName||'',versionCode:i.versionCode,pkg:i.package||'',minSdk:i.usesSdk&&i.usesSdk.minSdkVersion,icon:ic,iconExt:ic&&/png/.test(ic.type)?'png':'webp',size:f.size,file:f}})}
G.detectFile=function(f){var n=f.name.toLowerCase();if(/\.(apk)$/.test(n))return apk(f);if(/\.(exe)$/.test(n))return exe(f);
 if(/\.(msi|zip|rar|7z|dmg|ipa|xapk|apks|aab)$/.test(n))return Promise.resolve({platform:/\.msi$/.test(n)?'windows':/\.(dmg)$/.test(n)?'mac':/\.ipa$/.test(n)?'ios':/\.(xapk|apks|aab)$/.test(n)?'android':'windows',name:f.name.replace(/\.[^.]+$/,'').replace(/[_\-]+/g,' '),version:(f.name.match(/\d+(\.\d+)+/)||[''])[0],size:f.size,file:f});
 return Promise.reject(new Error('این نوع فایل شناخته نشد (APK یا EXE انتخاب کنید)'))};
G.minSdkName=function(n){var m={21:'5.0',22:'5.1',23:'6',24:'7',25:'7.1',26:'8',27:'8.1',28:'9',29:'10',30:'11',31:'12',32:'12L',33:'13',34:'14',35:'15',36:'16'};return m[n]?'اندروید '+m[n]+' به بالا':''};
})(window);
