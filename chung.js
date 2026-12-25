/* mã chung cho mọi trang; phần nào không có trên trang thì bỏ qua */
const G=document.documentElement.dataset.goc||"",$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],so=n=>Math.round(n).toLocaleString("de-DE")+" €",giam=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* menu điện thoại */
{const b=$("#nut-menu"),m=$("#menu");b.onclick=()=>b.setAttribute("aria-expanded",m.classList.toggle("mo-ra"));addEventListener("keydown",e=>{if(e.key=="Escape"&&m.classList.contains("mo-ra")){b.click();b.focus()}})}
/* đếm số tiền */
function dem(o,m){const a=+o.dataset.so||m,t0=performance.now();o.dataset.so=m;cancelAnimationFrame(o._k);if(giam||a==m){o.textContent=so(m);return}(function k(){const u=Math.min(1,(performance.now()-t0)/420),e=1-(1-u)**3;o.textContent=so(u<1?Math.round((a+(m-a)*e)/10)*10:m);if(u<1)o._k=requestAnimationFrame(k)})()}
/* ô cộng nhanh ở trang chủ */
if($("#tong")){const tinh=()=>{const t=+$("[name=t]:checked").value;dem($("#tong"),t+36*330);$("#thanh").firstChild.style.flexGrow=t;$("#cach").textContent=(t?so(t)+" tiếng Đức + ":"")+"36 tháng × 330 €"};$$("[name=t]").forEach(r=>r.onchange=tinh);tinh()}
/* tuyến 5 ga */
if($("#ga")){const ga=[...document.querySelectorAll("#ga li")],nut=[...document.querySelectorAll(".chon button")],ketqua=document.querySelector("#ketqua");
const LOI=["<b>Mình bắt đầu từ ga đầu tiên nhé.</b> Bạn học đến A2 tại Việt Nam, sau đó sang trường học 6 tháng tiếng Đức rồi vào 3 năm học nghề. Hỏi sớm sẽ dễ chọn kỳ khai giảng hơn.",
"<b>Có A2 là bạn lên tàu được rồi!</b> Bạn đăng ký khóa tiếng Đức 6 tháng tại trường, học xong thì vào 3 năm học nghề.",
"<b>Bạn chỉ còn thiếu một chút thôi.</b> Khóa 3 tháng tại trường giúp bạn bù kỹ năng còn thiếu, sau đó vào 3 năm học nghề.",
"<b>Bạn có thể vào thẳng chương trình nghề.</b> Đủ 4 kỹ năng B1 thì có thể không cần học khóa tiếng. Học 3 năm là có bằng Betriebswirt/-in."];
let dang=nut[1];
function to(g){ga.forEach((l,i)=>{l.classList.toggle("qua",i<g);l.classList.toggle("day",i==g);i==g?l.setAttribute("aria-current","step"):l.removeAttribute("aria-current")});mo(g)}
function ve(b){dang=b;const g=+b.dataset.g;nut.forEach(x=>x.setAttribute("aria-pressed",x==b));to(g);
 ketqua.innerHTML=LOI[b.dataset.t];window.gaDang=[g,b.dataset.t=="2"?1.3:0];window.diTau&&diTau(...gaDang)}
nut.forEach(b=>b.onclick=()=>{ve(b);const v={2:"1200",3:"0"}[b.dataset.t]||"2400",r=$(`[name=t][value="${v}"]`);if(r){r.checked=true;r.onchange()}});
const CT=[["w-tu-van","Học đến A2 tại Việt Nam",["Chọn ngành và kỳ học: tháng 2 hoặc tháng 9","Điều kiện nhập học: tốt nghiệp THPT","Có A2 là đăng ký được khóa tại trường","Cùng gia đình xem trước chi phí"],"chuan-bi/","Lập kế hoạch chuẩn bị"],
["t-trien-lam","Khóa tiếng Đức tại trường",["Có A2: khóa 6 tháng, 2.400 €","B1 thiếu kỹ năng: khóa 3 tháng, 1.200 €","Trường mở nhiều khóa trong năm","Có trung tâm thi TELC ngay tại trường"],"tieng-duc/","Xem khóa tiếng Đức"],
["w-quan-tri","Năm 1 và năm 2",["Học thứ 2 đến thứ 6, từ 8:00 đến 14:15","Được hỗ trợ thêm tiếng Đức","Trường hỗ trợ tìm minijob theo quy định","Năm 2 thực tập ở doanh nghiệp trường giới thiệu"],"nganh-hoc/","Xem các ngành"],
["w-marketing","Năm 3",["Thực tập 6 tháng tại doanh nghiệp trường giới thiệu","Học chuyên sâu Quản trị hoặc Marketing","Viết luận văn và thi tốt nghiệp","Có bằng để đi làm hoặc học tiếp"],"chi-phi/","Tính chi phí từng năm"],
["w-cu-nhan","Học tiếp lên cử nhân",["3 học kỳ tại PFH Göttingen, đối tác của trường","Cần tiếng Đức B2","Không bắt buộc, có thể đi làm trước","Sau cử nhân có thể học thạc sĩ"],"hoi-dap/","Xem câu hỏi thường gặp"]];
const LG=[0,0,0,"<b>Ga cuối của chương trình nghề.</b> Sau năm thứ ba bạn có bằng Betriebswirt/-in.","<b>Chặng tùy chọn.</b> Dành cho bạn muốn có thêm bằng cử nhân."],hop=document.querySelector("#chitiet");
let gaMo=-1;
const nho=matchMedia("(max-width:860px)"),cuoiGa=document.querySelector("#ketqua");
/* điện thoại: chi tiết mở ngay dưới thẻ vừa bấm, giữ thẻ đứng yên trên màn hình */
function dat(){const l=ga[Math.max(0,gaMo)],y=l.getBoundingClientRect().top;nho.matches?l.after(hop):cuoiGa.after(hop);const d=l.getBoundingClientRect().top-y;if(d&&scrollY>0)scrollBy({top:d,behavior:"instant"})}
nho.addEventListener("change",dat);
function mo(g){if(g==gaMo)return;const c=CT[g],l=gaMo>=0;gaMo=g;hop.innerHTML=`<img src="${G}anh/${c[0]}.webp" alt="" loading="lazy"><div><h3>${c[1]}</h3><ul>${c[2].map(x=>`<li>${x}</li>`).join("")}</ul><a href="${G+c[3]}">${c[4]}</a></div>`;if(l){hop.classList.remove("doi-ga");void hop.offsetWidth;hop.classList.add("doi-ga")}dat()}
/* bấm thẻ ga hoặc mô hình: ga 1 đến 3 trùng với trình độ, ga 4 và 5 chỉ để xem trước */
window.chonGa=g=>{if(g<3){const t=+dang.dataset.g==g?dang:nut[[0,1,3][g]];t.click();return}
 to(g);nut.forEach(x=>x.setAttribute("aria-pressed",false));ketqua.innerHTML=LG[g];window.gaDang=[g,0];window.diTau&&diTau(g,0)};
ga.forEach((l,i)=>l.querySelector("button").onclick=()=>chonGa(i));
ve(dang)}
/* vòng ảnh trường học */
if($("#vong")){const v=document.querySelector("#vong"),f=[...v.children],n=f.length;let c=0,x0=null;
const xep=()=>{f.forEach((e,i)=>{let d=(i-c+n)%n;if(d>n/2)d-=n;const a=Math.abs(d);e.style.transform=`translateX(${d*46}%) translateZ(${-a*210}px) rotateY(${d?-Math.sign(d)*38:0}deg)`;e.style.zIndex=9-a;e.style.opacity=a>2?0:1;e.style.filter=d?`brightness(${1-.28*a})`:"";e.setAttribute("aria-hidden",d!=0)});document.querySelector("#thu").textContent=`${c+1} / ${n}`},di=k=>{c=(c+k+n)%n;xep()};
document.querySelector("#lui").onclick=()=>di(-1);document.querySelector("#toi").onclick=()=>di(1);
v.onpointerdown=e=>x0=e.clientX;v.onpointerup=e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>36)di(d<0?1:-1);else{const b=v.getBoundingClientRect(),u=(e.clientX-b.left)/b.width;if(u<.24)di(-1);else if(u>.76)di(1)}};v.onpointercancel=()=>x0=null;xep()}
/* lộ trình chuẩn bị: tính ngược từ kỳ khai giảng */
if($("#kehoach")){const F=$("#kehoach"),ra=$("#kq-kehoach"),nay=new Date(),N=nay.getFullYear()*12+nay.getMonth(),ten=m=>`Tháng ${m%12+1}/${Math.floor(m/12)}`,HOC={0:6,1:3,2:0,3:0,4:0},kys=[];
for(let y=nay.getFullYear();y<nay.getFullYear()+4;y++)for(const t of[1,8])if(y*12+t>N+1)kys.push(y*12+t);
F.ky.innerHTML=kys.map(k=>`<option value="${k}">${ten(k)}</option>`).join("");
const batDau=(k,l,t)=>k-t-(l<2?8+HOC[l]:8),som=(l,t)=>kys.find(k=>batDau(k,l,t)>=N);let tuChon=false;
const chay=e=>{const l=+F.td.value;if(e&&e.target.name=="td")F.tieng.value=l==4?"0":l==3?"3":"6";const t=+F.tieng.value,s=som(l,t);if(e&&e.target.name=="ky")tuChon=true;if(!tuChon&&s)F.ky.value=s;const k=+F.ky.value,d=k-t,b=batDau(k,l,t),B=[];
 if(HOC[l])B.push([d-8-HOC[l],d-8,l?"Học tiếp đến A2":"Học tiếng Đức từ đầu đến A2",`Dự kiến khoảng ${HOC[l]} tháng nếu học đều. Thời gian thật tùy lớp và sức học của bạn.`]);
 B.push([l<2?d-9:d-8,0,"Chọn ngành và tính chi phí cùng gia đình","So sánh các ngành, lập bảng chi phí từng năm, hỏi rõ điều kiện."],[d-8,0,l<2?"Thi chứng chỉ A2 và gom giấy tờ":"Gom và dịch giấy tờ","Bằng tốt nghiệp THPT, học bạ, chứng chỉ tiếng Đức, hộ chiếu."],[d-7,d-6,"Đăng ký nhập học","Gửi đơn, nhận và ký hợp đồng học, sau đó trường xác nhận nhập học."],[d-6,d-2,"Nộp hồ sơ visa và chờ kết quả","Nộp càng sớm càng tốt vì thời gian xét do cơ quan Đức quyết định."],[d-2,d-1,"Tìm chỗ ở, mua bảo hiểm, đặt vé","Chỉ đặt vé không hoàn khi đã có visa."],[d,0,"Bay sang Hannover","Đăng ký cư trú và mở tài khoản trong những tuần đầu."]);
 if(t)B.push([d,k,`Khóa tiếng Đức ${t} tháng tại trường`,`Học phí ${so(t*400)}. Bạn vừa học vừa làm quen với thành phố.`]);B.push([k,0,"Khai giảng chương trình nghề","Bắt đầu 3 năm học tại Dr. Buhmann Schule."]);
 const kip=b>=N;ra.innerHTML=`<p class="kl ${kip?"":"tre"}">${kip?`Kỳ ${ten(k).toLowerCase()} <b>còn kịp</b>. Bạn nên bắt đầu chậm nhất ${ten(b).toLowerCase()}.`:`Kỳ ${ten(k).toLowerCase()} <b>khá gấp</b> với trình độ hiện tại.${s?` Kỳ phù hợp hơn là <button type="button" data-ky="${s}">${ten(s).toLowerCase()}</button>.`:""}`}</p><ol class="moc-tg">${B.map(x=>`<li class="${x[0]<N&&(x[1]||x[0])<N?"da-qua":""}"><time>${ten(x[0])}${x[1]>x[0]?` đến ${ten(x[1]).toLowerCase()}`:""}</time><b>${x[2]}</b><span>${x[3]}</span></li>`).join("")}</ol>`;
 const n=ra.querySelector("[data-ky]");if(n)n.onclick=()=>{F.ky.value=n.dataset.ky;tuChon=true;chay()}};
F.onchange=chay;F.onsubmit=e=>e.preventDefault();chay()}
/* bảng chi phí hằng năm */
if($("#chiphi")){const F=$("#chiphi"),O=[["nha","Thuê nhà"],["an","Ăn uống"],["bh","Bảo hiểm y tế"],["di","Đi lại"],["khac","Khoản khác"]];
const chay=()=>{const v=n=>Math.max(0,Math.min(99999,parseFloat(F[n].value)||0)),t=+F.tieng.value,[hp,hoc]=F.nganh.value.split("|").map(Number),M=t+hoc,n=Math.ceil(M/12),thang=O.reduce((a,[k])=>a+v(k),0),tg=v("tg"),Y=[...Array(n)].map((_,i)=>{const a=i*12,b=Math.min(M,a+12),nghe=Math.max(0,b-Math.max(a,t));return{th:b-a,hoc:nghe*hp+(i==0?t*400:0),phi:i==0?470:0,dau:i==0?v("ve"):0,o:O.map(([k])=>v(k)*(b-a))}});
 Y.forEach(y=>{y.song=y.o.reduce((a,b)=>a+b,0);y.lan=y.phi+y.dau;y.tong=y.hoc+y.song+y.lan});const T=Y.reduce((a,y)=>a+y.tong,0),mx=Math.max(...Y.map(y=>y.tong)),vnd=x=>x*tg>=1e9?(x*tg/1e9).toLocaleString("vi-VN",{maximumFractionDigits:2})+" tỷ đ":Math.round(x*tg/1e6).toLocaleString("vi-VN")+" triệu đ",nam=(y,i)=>`Năm ${i+1}${y.th<12?` <small>${y.th} tháng</small>`:""}`,h=(t,f,c="")=>`<tr class="${c}"><th scope="row">${t}</th>${Y.map(y=>`<td>${f(y)}</td>`).join("")}<td>${f(Y.reduce((a,y)=>({hoc:a.hoc+y.hoc,phi:a.phi+y.phi,dau:a.dau+y.dau,song:a.song+y.song,tong:a.tong+y.tong,o:a.o.map((q,i)=>q+y.o[i])})))}</td></tr>`;
 dem($("#cp-nam1"),Y[0].tong);dem($("#cp-tong"),T);$("#cp-vnd1").textContent=`khoảng ${vnd(Y[0].tong)}`;$("#cp-vnd").textContent=`khoảng ${vnd(T)}`;$("#cp-thang").textContent=so(thang);
 $("#cp-cot").innerHTML=Y.map((y,i)=>`<li><b>${nam(y,i)}</b><div style="width:${y.tong/mx*100}%">${[["hoc","Học phí"],["song","Sinh hoạt"],["lan","Trả một lần"]].map(([k,l])=>y[k]?`<i class="${k}" style="flex:${y[k]} 0 0" title="${l}: ${so(y[k])}"></i>`:"").join("")}</div><span>${so(y.tong)}</span></li>`).join("");
 $("#cp-bang").innerHTML=`<caption>Chi phí theo từng năm, đơn vị euro</caption><thead><tr><th scope="col">Khoản</th>${Y.map((y,i)=>`<th scope="col">${nam(y,i)}</th>`).join("")}<th scope="col">Cả lộ trình</th></tr></thead><tbody>${h(t?"Tiếng Đức và học nghề":"Học phí nghề",y=>so(y.hoc))}${h("Ghi danh, sách, thi",y=>so(y.phi))}${h("Visa, vé máy bay",y=>so(y.dau))}${O.map(([k,l],i)=>h(l,y=>so(y.o[i]))).join("")}${h("Tổng",y=>so(y.tong),"tong-hang")}${h("Quy ra tiền Việt",y=>vnd(y.tong),"viet")}</tbody>`};
F.oninput=chay;F.onsubmit=e=>e.preventDefault();$("#cp-lai").onclick=()=>{F.reset();chay()};chay()}
/* danh sách giấy tờ: dấu tích chỉ lưu trên máy của khách */
if($("#giayto")){const o=$$("#giayto input"),K="buhmann-giay-to";let l=[];try{l=JSON.parse(localStorage.getItem(K))||[]}catch(e){}o.forEach(x=>x.checked=l.includes(x.value));const ve=()=>{const c=o.filter(x=>x.checked);$("#gt-so").textContent=`${c.length} / ${o.length}`;$("#gt-thanh").style.transform=`scaleX(${c.length/o.length})`;try{localStorage.setItem(K,JSON.stringify(c.map(x=>x.value)))}catch(e){}};$("#giayto").onchange=ve;ve()}
/* khảo sát nằm trong trang: tải khi sắp cuộn tới, cao theo nội dung */
if($("#ks")){const k=document.querySelector("#ks"),h=document.querySelector("#khao-sat"),n=new URLSearchParams(location.search).get("nguon")||(document.documentElement.dataset.trang||"landing"),tai=()=>{if(!k.src)k.src=G+"qr/?nhung=1&nguon="+encodeURIComponent(n)};
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){tai();o.disconnect()}},{rootMargin:"900px"}).observe(h);document.querySelectorAll('[href="#khao-sat"]').forEach(a=>a.addEventListener("click",tai));
addEventListener("message",e=>{if(e.source!==k.contentWindow||!e.data||!e.data.khaoSat)return;if(+e.data.cao>0)k.style.setProperty("--cao",Math.min(6000,+e.data.cao)+"px");if(e.data.cuon&&k.getBoundingClientRect().top<70)scrollTo({top:k.getBoundingClientRect().top+scrollY-90,behavior:"smooth"})})}
/* báo mẫu giao diện đang dùng cho khảo sát bên trong khung */
if($("#ks")){const k=$("#ks"),bao=()=>k.src&&k.contentWindow.postMessage({giaoDien:document.documentElement.dataset.giaoDien||"mac-dinh"},"*");k.addEventListener("load",bao);document.addEventListener("giaodien",bao)}
/* lời của chú cú */
window.noi=function(t){const l=document.querySelector("#loi");l.textContent=t;l.classList.remove("nay");void l.offsetWidth;l.classList.add("nay")}
/* thẻ nghiêng theo con trỏ */
if(!giam&&matchMedia("(hover:hover)").matches)document.querySelectorAll(".nghieng").forEach(e=>{e.onpointermove=v=>{const b=e.getBoundingClientRect();e.style.setProperty("--ry",((v.clientX-b.left)/b.width-.5)*11+"deg");e.style.setProperty("--rx",(.5-(v.clientY-b.top)/b.height)*9+"deg")};e.onpointerleave=()=>{e.style.removeProperty("--rx");e.style.removeProperty("--ry")}});
/* vé và các bước mở ra khi cuộn tới */
if(!giam){let l=[...document.querySelectorAll(".ve,.buoc,.the-trang")].filter(p=>p.getBoundingClientRect().top>innerHeight);l.forEach(p=>[...p.children].forEach((e,i)=>{e.style.setProperty("--tre",i*.09+"s");e.classList.add("cho")}));const xem=()=>{l=l.filter(p=>{if(p.getBoundingClientRect().top>innerHeight*.9)return true;[...p.children].forEach(e=>e.classList.remove("cho"));return false});if(!l.length){removeEventListener("scroll",xem);removeEventListener("resize",xem)}};addEventListener("scroll",xem,{passive:true});addEventListener("resize",xem)}
/* nút dưới đáy điện thoại: hiện khi đã qua phần mở đầu, ẩn khi tới khảo sát */
{const d=$("#dt"),v=[$("[data-mo-dau]"),$("#khao-sat")].filter(Boolean),t=new Set(v),q=new IntersectionObserver(e=>{e.forEach(x=>x.isIntersecting?t.add(x.target):t.delete(x.target));d.classList.toggle("hien",!t.size)});v.forEach(x=>q.observe(x))}
