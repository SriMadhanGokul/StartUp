(function(){
const b=document.body, act=b.dataset.active, admin=b.dataset.admin!==undefined;
const cust=[
 ['','Overview'],['home','Dashboard'],['globe','My Websites'],['grid','Templates'],
 ['','Website'],['pen','Edit Website'],['files','Pages'],['image','Media Library'],['bag','Products'],['folder','Collections'],['book','Blog'],['inbox','Enquiries','4'],
 ['','Grow'],['search','SEO Settings'],['link','Domains'],['rocket','Publishing'],['chart','Analytics'],
 ['','Account'],['card','Billing'],['settings','Settings']];
const adm=[
 ['','Platform'],['home','Dashboard'],['users','Users'],['globe','Websites'],['rocket','Publishing'],['link','Domains'],
 ['','Content'],['grid','Templates'],['tag','Categories'],['files','Page Templates'],['blocks','Section Library'],['puzzle','Components'],['image','Media'],
 ['','Business'],['crown','Subscriptions'],['card','Payments'],['cpu','AI Usage & Cost'],['ticket','Support Tickets','12'],['settings','Platform Settings']];
let h=`<aside class="side"><div class="logo"><div class="mk"><i data-i="layers"></i></div>Lumora${admin?'<span class="pill p" style="margin-left:4px;height:20px">Admin</span>':''}</div>`;
if(!admin) h+=`<div class="ws"><div class="th">I</div><div class="f1"><div class="b sm">Ivy &amp; Gold Jewellery</div><div class="xs mut">ivyandgold.com</div></div><i data-i="chevd" data-s="14" data-c="#9A97AE"></i></div>`;
else h+=`<div style="height:12px"></div>`;
h+='<nav class="nav">';
(admin?adm:cust).forEach(([i,t,c])=>{h+= i? `<a class="${t===act?'on':''}"><i data-i="${i}" data-s="16"></i>${t}${c?`<span class="cnt">${c}</span>`:''}</a>` : `<div class="nav-sec">${t}</div>`});
h+='</nav>';
if(!admin) h+=`<div style="margin-top:auto;border-radius:12px;background:var(--p05);border:1px solid var(--p2);padding:11px 12px"><div class="row sb"><span class="b sm">Business plan</span><span class="xs" style="color:var(--p6);font-weight:600">Upgrade</span></div><div class="xs mut" style="margin:4px 0 7px">3.2 GB of 10 GB storage used</div><div style="height:5px;border-radius:9px;background:var(--p2)"><div style="width:32%;height:100%;border-radius:9px;background:var(--p)"></div></div></div>`;
h+='</aside>';
b.querySelector('.shell').insertAdjacentHTML('afterbegin',h);
const t=b.querySelector('.top');
if(t&&!t.dataset.custom) t.insertAdjacentHTML('beforeend',`<div class="inp ph search" style="margin-left:auto;width:300px"><i data-i="search" data-s="15"></i>Search anything…<span class="xs" style="margin-left:auto;border:1px solid var(--line2);border-radius:5px;padding:1px 5px">Ctrl K</span></div>${admin?'':'<span class="btn aibtn"><i data-i="sparkles"></i>Ask AI</span>'}<span class="btn icon ghost" style="position:relative"><i data-i="bell" data-s="17"></i><span style="position:absolute;top:7px;right:8px;width:7px;height:7px;border-radius:50%;background:#EF4444;border:1.5px solid #fff"></span></span><div class="avatar">${admin?'SA':'PS'}</div>`);
})();
