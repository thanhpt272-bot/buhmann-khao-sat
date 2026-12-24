/* Chú cú 2D vẽ lại theo logo Dr. Buhmann: nét trắng trên nền cam, tọa độ đo từ logo gốc */
(()=>{
const sv=document.getElementById("cu"),C="var(--canh)",W="#fff";
const it=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* nửa trái; nửa phải là ảnh gương qua trục x=613 */
const mat=i=>`<g ${i?'transform="matrix(-1 0 0 1 1226 0)"':""}>
<path class="tai" fill="${W}" d="M225 242C270 256 322 258 374 251L400 312L306 326C274 304 245 274 225 242Z"/>
<ellipse cx="419" cy="502" rx="157" ry="180" transform="rotate(-20 419 502)" fill="${C}" stroke="${W}" stroke-width="47"/>
<g clip-path="url(#trongmat)"><g class="tu"><ellipse cx="420" cy="518" rx="34" ry="46" transform="rotate(-20 420 518)" fill="${W}"/></g>
<path class="mi" d="M220 100H620V530Q420 640 220 530Z" fill="${C}" stroke="${W}" stroke-width="36"/>
<path class="duoi" d="M220 900H620V560Q420 400 220 560Z" fill="${C}" stroke="${W}" stroke-width="36"/></g></g>`;
sv.innerHTML=`<defs><clipPath id="trongmat"><ellipse cx="419" cy="502" rx="134" ry="157" transform="rotate(-20 419 502)"/></clipPath></defs>
<g id="c-goc"><g data-v="bung"><path d="M325 660C285 715 272 775 272 830V1400H954V830C954 775 941 715 901 660Z" fill="${C}" stroke="${W}" stroke-width="47"/></g>
<g id="c-dau" data-v="dau"><path d="M345 292C440 207 530 179 613 179C696 179 786 207 881 292L800 640H426Z" fill="${C}"/>
<path d="M345 290C440 206 530 179 613 179C696 179 786 206 881 290" fill="none" stroke="${W}" stroke-width="42"/>
<g data-v="mat">${mat(0)}${mat(1)}</g>
<path id="c-mo" data-v="mo" fill="${W}" d="M597 470C607 505 612 528 613 548C614 528 619 505 629 470L672 610L650 638C645 675 631 704 613 728C595 704 581 675 576 638L554 610Z"/></g>
${[0,1].map(i=>`<g ${i?'transform="matrix(-1 0 0 1 1226 0)"':""}><g class="canh" data-v="canh"><path d="M250 1130C130 1060 60 930 78 790C150 800 262 880 300 1010Z" fill="${C}" stroke="${W}" stroke-width="42" stroke-linejoin="round"/><path d="M150 880C190 915 220 950 240 1000" fill="none" stroke="${W}" stroke-width="30" stroke-linecap="round"/></g></g>`).join("")}</g>
<g id="c-vat" data-v="vat"><circle r="105" fill="${C}" opacity="0"/><g id="c-hinh" fill="none" stroke="${W}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"></g></g>
<g id="c-hop" data-v="hop"><g id="c-ve"><rect x="-105" y="-150" width="210" height="150" rx="14" fill="${W}" stroke="${C}" stroke-width="10"/><path d="M-70 -108H70M-70 -72H30" stroke="${C}" stroke-width="16" stroke-linecap="round"/></g>
<path d="M-130 0H130V230H-130Z" fill="${W}" stroke="${C}" stroke-width="12"/><path d="M0 0V230" stroke="${C}" stroke-width="36"/>
<g id="c-nap"><path d="M0 -62C-30 -130 -110 -120 -84 -72C-70 -48 -30 -54 0 -62C30 -54 70 -48 84 -72C110 -120 30 -130 0 -62Z" fill="${C}" stroke="${W}" stroke-width="22"/><rect x="-150" y="-62" width="300" height="66" rx="10" fill="${W}" stroke="${C}" stroke-width="12"/><path d="M0 -56V-2" stroke="${C}" stroke-width="36"/></g></g>
<g id="c-phao"></g>`;
const q=s=>sv.querySelector(s),qa=s=>[...sv.querySelectorAll(s)],T=(e,v)=>e.setAttribute("transform",v);
const goc=q("#c-goc"),dau=q("#c-dau"),mo=q("#c-mo"),tu=qa(".tu"),mi=qa(".mi"),duoi=qa(".duoi"),canh=qa(".canh"),vatG=q("#c-vat"),hinh=q("#c-hinh"),hop=q("#c-hop"),nap=q("#c-nap"),ve=q("#c-ve"),phG=q("#c-phao");

/* đồ vật nét trắng cho từng lựa chọn, khung 24x24 */
const D={
sach:"M12 6C10 4 6 4 3 5V19C6 18 10 18 12 20C14 18 18 18 21 19V5C18 4 14 4 12 6ZM12 6V20",
but:"M4 20L5 15L16 4L20 8L9 19ZM14 6L18 10",
mu:"M2 9L12 4L22 9L12 14ZM6 11V16C9 19 15 19 18 16V11M22 9V15",
bang:"M5 3H19V15H5ZM8 7H16M8 10H13M10 15V21L12 19L14 21V15",
tim:"M12 20C4 14 3 10 4 7C6 3 11 4 12 8C13 4 18 3 20 7C21 10 20 14 12 20Z",
sao:"M12 3L14.7 9L21 9.7L16.3 14L17.6 20.5L12 17.2L6.4 20.5L7.7 14L3 9.7L9.3 9Z",
diacau:"M12 3A9 9 0 1 0 12 21A9 9 0 1 0 12 3ZM3 12H21M12 3C7 8 7 16 12 21C17 16 17 8 12 3",
loa:"M4 10V14H8L17 19V5L8 10ZM8 14L9 20H12L11 16M20 9C21 11 21 13 20 15",
maybay:"M21 3L3 11L9 14L12 21ZM9 14L21 3",
mau:"M12 3C6 3 3 7 3 12C3 17 7 21 11 21C14 21 12 17 14 16C16 15 21 17 21 11C21 6 17 3 12 3ZM7.5 11V11.1M11 7.3V7.4M16 8.5V8.6",
banhrang:"M12 8.5A3.5 3.5 0 1 0 12 15.5A3.5 3.5 0 1 0 12 8.5ZM12 2V5M12 19V22M2 12H5M19 12H22M5 5L7 7M17 17L19 19M19 5L17 7M7 17L5 19M12 5A7 7 0 1 0 12 19A7 7 0 1 0 12 5",
chuthap:"M3 9V15M6 6V18M18 6V18M21 9V15M6 12H18",
hoi:"M8 8C8 3 16 3 16 8C16 11 12 11 12 15M12 20V20.1",
nha:"M3 11L12 4L21 11M5 10V20H19V10M10 20V14H14V20",
xu:"M12 3A9 9 0 1 0 12 21A9 9 0 1 0 12 3ZM16 8C13 6 9 7 9 12C9 17 13 18 16 16M7 11H13M7 13.5H12",
cap:"M3 8H21V19H3ZM9 8V5H15V8M3 13H21",
khien:"M12 3L20 6V12C20 17 16 20 12 21C8 20 4 17 4 12V6ZM8.5 12L11 14.5L15.5 9.5",
hochieu:"M5 3H19V21H5ZM12 7A3.2 3.2 0 1 0 12 13.4A3.2 3.2 0 1 0 12 7ZM9 17H15",
vi:"M3 7H20V19H3ZM3 7L16 4V7M20 11H15V15H20",
qua:"M4 10H20V20H4ZM3 7H21V10H3ZM12 7V20M12 7C9 2 5 5 12 7C19 5 15 2 12 7",
lich:"M4 5H20V20H4ZM4 10H20M8 3V7M16 3V7M8 14H10M14 14H16",
dongho:"M12 3A9 9 0 1 0 12 21A9 9 0 1 0 12 3ZM12 7V12L16 14"};
window.HINH=D;
let dang=null,cho=null,pv=0,vv=0,hTT=0,hS=0,hN=0;
const vat=k=>{cho=D[k]?k:null};

/* pháo giấy */
const hat=[],mau=[W,"#ffd08a","#2b2622","#ff9ed6"];
for(let i=0;i<70;i++){const r=document.createElementNS("http://www.w3.org/2000/svg","rect");r.setAttribute("width",18);r.setAttribute("height",26);r.setAttribute("fill",mau[i%4]);r.style.display="none";phG.append(r);hat.push({r,s:0})}
let kp=0;
function phao(n){if(it)return;const to=n>50;for(let i=0;i<Math.min(n,70);i++){const h=hat[kp++%70],a=Math.random()*6.28,v=200+Math.random()*(to?900:380);Object.assign(h,{s:1,x:to?613:1110,y:to?500:300,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(to?600:300),g:Math.random()*360,w:Math.random()*600-300})}}

/* động tác: u chạy 0 đến 1 */
const sin=Math.sin,P=Math.PI,em=u=>u*u*(3-2*u);
const DIEN={
gat:[.9,(u,p)=>{p.dy+=34*Math.abs(sin(u*P*2))}],
lac:[.7,(u,p)=>{p.dx+=38*sin(u*P*5)*(1-u)}],
nghieng:[1.1,(u,p)=>{p.r+=17*sin(u*P)}],
vay:[1.5,(u,p)=>{const k=Math.min(1,sin(u*P)*2);p.c2=k;p.v2=sin(u*P*7)*k;p.r-=5*k}],
vo:[1.3,(u,p)=>{const k=Math.min(1,sin(u*P)*2);p.c1=p.c2=k;p.v1=p.v2=sin(u*P*8)*k;p.y-=50*sin(u*P);p.vui=k}],
nhay:[.85,(u,p)=>{const k=Math.abs(sin(u*P*2))*(1-u*.4);p.y-=95*k;p.sy+=.05*k-.07*(1-Math.min(1,k*4))*sin(u*P)}],
cui:[1.2,(u,p)=>{const k=Math.min(1,sin(u*P)*1.6);p.dy+=62*k;p.nh=k}],
xoay:[1.1,(u,p)=>{p.r+=360*em(u);p.y-=60*sin(u*P)}],
nhaymat:[.8,(u,p)=>{p.n2=Math.min(1,sin(u*P)*2);p.r+=8*sin(u*P)}],
cuoi:[1.1,(u,p)=>{p.vui=Math.min(1,sin(u*P)*2.2);p.y-=14*Math.abs(sin(u*P*5));p.r+=3*sin(u*P*8)}],
ngoay:[.9,(u,p)=>{p.tai=sin(u*P*6)*(1-u);p.r+=4*sin(u*P)}],
ngo:[1.8,(u,p)=>{p.dy-=26*sin(u*P);p.r-=10*sin(u*P*2);p.tai=.5*sin(u*P*4)}],
vui:[2.2,(u,p)=>{const k=Math.min(1,sin(u*P)*2);p.vui=k;p.c1=p.c2=k;p.v1=p.v2=sin(u*P*12)*k;p.y-=60*Math.abs(sin(u*P*3))}],
mo:[.7,(u,p)=>{p.mo=Math.abs(sin(u*P*3))}]};
let dien=null,dT=0;
const chay=k=>{if(DIEN[k]){dien=DIEN[k];dT=0}};
window.Cu={vat,dien:chay,phao,nhinXuong:()=>{tro.x=.25;tro.y=1;tro.t=now-2.6},hop:n=>{hTT=n;if(n<2)hN=0}};

/* con trỏ */
const tro={x:0,y:0,t:-9},nhin={x:0,y:0};let now=0,tren=null;
const dat=e=>{const b=sv.getBoundingClientRect(),k=v=>Math.max(-1,Math.min(1,v));tro.x=k((e.clientX-b.left-b.width/2)/(innerWidth*.35));tro.y=k((e.clientY-b.top-b.height*.55)/(innerHeight*.4));tro.t=now};
addEventListener("pointermove",dat,{passive:true});addEventListener("pointerdown",dat,{passive:true});
const vung=e=>{const g=e.target.closest("[data-v]");return g&&g.dataset.v};
const BAM={mat:["nhaymat","Mình nháy mắt nè!"],dau:["xoay","Cú xoay đầu giỏi lắm!"],mo:["mo","Cúc cu, cúc cu!"],canh:["vo","Vỗ cánh nào!"],bung:["cuoi","Hi hi, nhột quá!"],vat:["gat","Món này hợp với bạn đó!"]};
const LUOT={mat:"nhaymat",dau:"nghieng",mo:"mo",bung:"cuoi",vat:"gat"};
sv.addEventListener("pointerover",e=>{if(e.pointerType!="mouse")return;const v=vung(e);if(v===tren)return;tren=v;if(v&&LUOT[v]&&!dien)chay(LUOT[v])});
sv.addEventListener("pointerleave",()=>tren=null);
sv.addEventListener("click",e=>{const v=vung(e);if(!v)return;if(v=="hop")return window.moQua&&window.moQua();chay(BAM[v][0]);noi(BAM[v][1]);if(v=="vat"){vv+=5;phao(10)}if(v=="bung")chay("cuoi")});

/* khung hình */
const tai=qa(".tai");let vaoY=900,vaoV=0,ranhT=5;
let truoc=0,chop=1.4,cT=-1,doi=false;
const lx=(a,b,k,d)=>a+(b-a)*(1-Math.exp(-k*d));
function khung(ms){
 requestAnimationFrame(khung);if(document.hidden)return;
 const d=Math.min(.05,(ms-truoc)/1000||.016);truoc=ms;now+=d;const t=now;
 const p={y:0,sy:1,dx:0,dy:0,r:0,c1:0,c2:0,v1:0,v2:0,nh:0,n2:0,vui:0,mo:0,tai:0},ranh=t-tro.t>4;
 nhin.x=lx(nhin.x,hTT?.9:ranh?.8*sin(t*.6)*sin(t*.27):tro.x,9,d);nhin.y=lx(nhin.y,hTT?.7:ranh?.15*sin(t*.5):tro.y,9,d);
 if(!it){p.sy+=.008*sin(t*2.2);p.r+=1.2*sin(t*.9)}
 if(dien){dT+=d/dien[0];if(dT>=1||it&&dT>.01)dien=null;else dien[1](dT,p)}
 /* lúc rảnh cú tự ngó nghiêng, ngoáy tai; khi mở trang cú nhô lên bằng lò xo */
 if(!dien&&!hTT&&!it&&(ranhT-=d)<0){chay(["ngoay","ngo","nghieng","vay"][Math.random()*4|0]);ranhT=4+Math.random()*4}
 if(it)vaoY=0;else{vaoV+=(-vaoY*70-vaoV*9)*d;vaoY+=vaoV*d}p.y+=vaoY;
 tai.forEach(e=>T(e,`rotate(${p.tai*16+(dien?0:2*sin(t*1.3))} 385 285)`));
 T(goc,`translate(0 ${p.y+1000}) scale(1 ${p.sy}) translate(0 -1000)`);
 T(dau,`translate(${p.dx+nhin.x*16} ${p.dy+nhin.y*10}) rotate(${p.r+nhin.x*3} 613 470)`);
 T(mo,`translate(0 ${-600*.12*p.mo}) scale(1 ${1+.12*p.mo})`);
 /* chớp mắt, thỉnh thoảng chớp đôi */
 let n=0;if(cT>=0){cT+=d/.22;n=sin(Math.min(1,cT)*P);if(cT>=1){cT=-1;if(doi){doi=false;chop=.09}else{chop=1.6+Math.random()*2.8;doi=Math.random()<.3}}}else if((chop-=d)<0)cT=0;
 [0,1].forEach(i=>{const s=i?-1:1,k=Math.max(p.vui>.05?0:n,p.nh,i?p.n2:0);
  T(tu[i],`translate(${nhin.x*52*s} ${nhin.y*50})`);
  T(mi[i],`translate(0 ${-330*(1-k)})`);T(duoi[i],`translate(0 ${280*(1-p.vui)})`)});
 [[p.c1,p.v1],[p.c2,p.v2]].forEach(([k,v],i)=>{T(canh[i],`translate(0 ${460*(1-k)}) rotate(${v*13} 270 1080)`)});
 /* đồ vật bật ra bằng lò xo */
 if(cho!==dang&&pv<.06){dang=cho;hinh.innerHTML=dang?`<path d="${D[dang]}"/>`:"";pv=vv=0}
 if(dang&&cho===dang){vv+=((1-pv)*190-vv*13)*d;pv+=vv*d}else pv=lx(pv,0,26,d);
 vatG.style.display=pv>.02?"":"none";
 T(vatG,`translate(1115 ${270+(it?0:12*sin(t*2.3))}) rotate(${it?0:7*sin(t*1.7)}) scale(${Math.max(.01,pv)})`);T(hinh,"scale(8.4) translate(-12 -12)");
 /* hộp quà */
 hS=lx(hS,hTT?1:0,9,d);hN=lx(hN,hTT==2?1:0,5,d);hop.style.display=hS>.02?"":"none";
 T(hop,`translate(1050 ${765+300*(1-hS)}) rotate(${hTT==1&&!it?5*sin(t*15)*Math.max(0,sin(t*2.2)):0} 0 230)`);
 T(nap,`translate(${70*hN} ${-40*hN}) rotate(${58*hN} 150 0)`);T(ve,`translate(${-20*hN} ${150-190*hN}) rotate(${-6*hN})`);
 hat.forEach(h=>{if(h.s<=0)return;h.vy+=1500*d;h.vx*=1-.8*d;h.x+=h.vx*d;h.y+=h.vy*d;h.g+=h.w*d;h.s=h.y>1150?0:h.s-d*.35;h.r.style.display=h.s>0?"":"none";T(h.r,`translate(${h.x} ${h.y}) rotate(${h.g}) scale(${Math.min(1,Math.max(0,h.s*3))} ${Math.cos(h.g/40)})`)});
}
requestAnimationFrame(khung);
})();
