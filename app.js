"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const https=u=>{try{const x=new URL(u);return x.protocol==="https:"?x.href:""}catch(e){return""}};
let DATA={categories:[],stores:[],promos:[]},cat="all",STALE=false,UPDATED="";
const I18N={"ko": {"name": "쿠폰모아", "tag": "쇼핑몰 이벤트 한눈에", "title": "쿠폰모아 · 쇼핑몰 이벤트·쿠폰 한눈에", "heroH": "쇼핑몰 이벤트·쿠폰,\n여기서 한 번에 찾아가요", "heroP": "카테고리별로 모아 둔 쇼핑몰 이벤트 페이지를 누르면 바로 열려요.", "howApp": "앱이 있으면 앱으로", "howWeb": "없으면 웹사이트로", "searchPh": "쇼핑몰, 이벤트 검색", "search": "검색", "catLabel": "카테고리", "promoH": "진행 중인 프로모션", "storeH": "쇼핑몰 이벤트 페이지", "loading": "불러오는 중…", "disclaim": "쿠폰모아는 각 쇼핑몰과 제휴 관계가 아니에요. 이벤트와 혜택은 쇼핑몰 사정에 따라 바뀌거나 끝날 수 있으니, 열린 페이지에서 조건을 꼭 확인하세요.", "affNote": "일부 링크는 제휴 링크예요. 이 링크로 구매하면 쿠폰모아가 수수료를 받을 수 있지만, 구매 가격은 같아요.", "nStores": "{n}곳", "nPromos": "{n}개", "until": "{d}까지", "goEvent": "이벤트 보기", "goHome": "공식 사이트 열기", "aff": "제휴", "none": "찾는 쇼핑몰이 없어요.", "fail": "목록을 불러오지 못했어요. 잠시 후 다시 열어 주세요.", "stale": "인터넷 연결이 불안정해 최근에 저장된 목록을 보여 드려요.", "checked": "정보 확인: {d}", "koOnly": "쇼핑몰 페이지는 대부분 한국어예요.", "newsTag": "보도 기준", "newsNote": "\"보도 기준\" 표시는 쇼핑몰 공식 페이지 대신 언론 보도로 확인한 행사예요. 조건은 쇼핑몰에서 꼭 확인하세요.", "statsNote": "방문 통계는 쿠키 없이, 개인을 알 수 없는 방식으로만 셉니다."}, "ja": {"name": "クーポンモア", "tag": "韓国ショッピングモールのイベントを一目で", "title": "クーポンモア · 韓国ショッピングモールのイベント・クーポン", "heroH": "韓国のショッピングモールのイベント・クーポンを\nここからまとめてチェック", "heroP": "カテゴリー別に集めたショッピングモールのイベントページを、タップするとすぐに開きます。", "howApp": "アプリがあればアプリで", "howWeb": "なければウェブサイトで", "searchPh": "ショッピングモール・イベントを検索", "search": "検索", "catLabel": "カテゴリー", "promoH": "開催中のプロモーション", "storeH": "ショッピングモールのイベントページ", "loading": "読み込み中…", "disclaim": "クーポンモアは各ショッピングモールと提携していません。イベントや特典はモールの都合で変更・終了することがあるため、開いたページで条件を必ずご確認ください。", "affNote": "一部のリンクは提携リンクです。このリンクから購入するとクーポンモアが手数料を受け取ることがありますが、購入価格は変わりません。", "nStores": "{n}件", "nPromos": "{n}件", "until": "{d}まで", "goEvent": "イベントを見る", "goHome": "公式サイトを開く", "aff": "提携", "none": "該当するショッピングモールがありません。", "fail": "一覧を読み込めませんでした。しばらくしてからもう一度開いてください。", "stale": "接続が不安定なため、最近保存した一覧を表示しています。", "checked": "情報確認: {d}", "koOnly": "ショッピングモールのページはほとんど韓国語です。", "newsTag": "報道ベース", "newsNote": "「報道ベース」はモールの公式ページではなく報道で確認したイベントです。条件はモールで必ずご確認ください。", "statsNote": "アクセス統計はCookieを使わず、個人を特定しない方法でのみ集計します。"}, "en": {"name": "Coupon Moa", "tag": "Korean shopping deals at a glance", "title": "Coupon Moa · Korean shopping-mall events and coupons", "heroH": "Korean shopping-mall events and coupons,\nall in one place", "heroP": "Event pages of Korean shopping malls, sorted by category. Tap one to open it.", "howApp": "Opens the app if you have it", "howWeb": "Otherwise the website", "searchPh": "Search malls or events", "search": "Search", "catLabel": "Categories", "promoH": "Running promotions", "storeH": "Shopping-mall event pages", "loading": "Loading…", "disclaim": "Coupon Moa is not affiliated with these shopping malls. Events and offers can change or end at any time, so check the terms on the page that opens.", "affNote": "Some links are affiliate links: Coupon Moa may earn a commission if you buy through them, at no extra cost to you.", "nStores": "{n} malls", "nPromos": "{n}", "until": "Until {d}", "goEvent": "See events", "goHome": "Open official site", "aff": "Affiliate", "none": "No matching malls.", "fail": "Couldn't load the list. Please try again shortly.", "stale": "Your connection is unstable, so this is the last list saved on your device.", "checked": "Checked: {d}", "koOnly": "Most mall pages are in Korean.", "newsTag": "Per news", "newsNote": "\"Per news\" means the event was confirmed from news reports, not the mall's own page. Check the terms at the mall.", "statsNote": "Visits are counted without cookies and without identifying anyone."}, "zh": {"name": "优惠券集合", "tag": "韩国购物网站活动一览", "title": "优惠券集合 · 韩国购物网站活动与优惠券", "heroH": "韩国购物网站的活动和优惠券，\n在这里一次找齐", "heroP": "按类别整理的购物网站活动页面，点一下即可打开。", "howApp": "已安装应用就用应用打开", "howWeb": "否则打开网站", "searchPh": "搜索购物网站或活动", "search": "搜索", "catLabel": "类别", "promoH": "进行中的促销", "storeH": "购物网站活动页面", "loading": "加载中…", "disclaim": "本网站与各购物网站无合作关系。活动和优惠可能变更或提前结束，请在打开的页面上确认条件。", "affNote": "部分链接为合作链接：通过这些链接购买时本网站可能获得佣金，但您的购买价格不变。", "nStores": "{n}家", "nPromos": "{n}个", "until": "{d}截止", "goEvent": "查看活动", "goHome": "打开官网", "aff": "合作", "none": "没有找到相关购物网站。", "fail": "无法加载列表，请稍后再试。", "stale": "网络不稳定，正在显示最近保存的列表。", "checked": "信息确认: {d}", "koOnly": "购物网站页面大多为韩语。", "newsTag": "据报道", "newsNote": "“据报道”表示该活动是通过媒体报道而非购物网站官方页面确认的，请在购物网站确认条件。", "statsNote": "访问统计不使用Cookie，也不识别个人身份。"}};
let LANG="ko";
try{const saved=localStorage.getItem("coupon-moa-lang"),nav=(navigator.language||"ko").slice(0,2).toLowerCase();LANG=I18N[saved]?saved:I18N[nav]?nav:"ko"}catch(e){}
const t=(k,v={})=>String((I18N[LANG]||I18N.ko)[k]??I18N.ko[k]??k).replace(/\{(\w+)\}/g,(m,x)=>v[x]??"");
/* data fields in the screen language, falling back to Korean */
const L=(o,f)=>String((o&&o.i18n&&o.i18n[LANG]&&o.i18n[LANG][f])||(o&&o[f])||"");
function applyLang(){
  document.documentElement.lang=LANG;$("lang").value=LANG;document.title=t("title");
  for(const el of document.querySelectorAll("[data-i]"))el.textContent=t(el.dataset.i);
  for(const el of document.querySelectorAll("[data-ip]"))el.placeholder=t(el.dataset.ip);
  for(const el of document.querySelectorAll("[data-ia]"))el.setAttribute("aria-label",t(el.dataset.ia));
  if(DATA.stores.length)render();
}

/* where a tap goes: the affiliate link once there is one, else the official page */
const targetOf=o=>https(o.aff)||https(o.web||o.url);
const isAndroid=/Android/i.test(navigator.userAgent);

/* Open the shopping app if it is installed, else the website.
   Android: an intent with the app's package and a web fallback (Chrome and most in-app browsers).
   iPhone/iPad: the https link itself; iOS opens the app through its universal link when installed.
   Desktop: the website. */
function openLink(url,pkg){
  if(!url)return;
  if(isAndroid&&pkg&&/^[\w.]+$/.test(pkg)){
    const u=new URL(url);
    location.href=`intent://${u.host}${u.pathname}${u.search}#Intent;scheme=https;package=${pkg};S.browser_fallback_url=${encodeURIComponent(url)};end`;
    return;
  }
  const w=window.open(url,"_blank","noopener");
  if(!w)location.href=url;
}

/* count taps per mall or promotion (only the id and the day; nothing about the person) */
const CLICK="https://www.coupon-moa.workers.dev/c";
function count(id){try{if(navigator.sendBeacon)navigator.sendBeacon(CLICK+"?s="+encodeURIComponent(id))}catch(e){}}
const store=id=>DATA.stores.find(s=>s.id===id);
const logo=s=>`<span class="lg" style="--c:${/^#[0-9a-f]{3,8}$/i.test(s?.color||"")?s.color:"#6b665c"}" aria-hidden="true">${esc(Array.from(L(s,"name")||"?")[0])}</span>`;
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const live=p=>(!p.start||p.start.slice(0,10)<=today())&&(!p.end||p.end>=today());
const md=s=>s?Number(s.slice(5,7))+"/"+Number(s.slice(8,10)):"";

function render(){
  const q=$("q").value.trim().toLowerCase();
  $("cats").innerHTML=DATA.categories.map(c=>`<button type="button" data-cat="${esc(c.id)}" aria-pressed="${cat===c.id}">${esc(L(c,"name"))}</button>`).join("");
  const catName=s=>L(DATA.categories.find(c=>c.id===s.cat),"name");
  const inCat=s=>cat==="all"||s?.cat===cat;
  const hit=(...xs)=>!q||xs.join(" ").toLowerCase().includes(q);

  const promos=DATA.promos.filter(p=>live(p)&&targetOf(p)&&inCat(store(p.store))&&hit(p.title,L(p,"title"),p.memo,L(p,"memo"),store(p.store)?.name,L(store(p.store),"name")));
  promos.sort((a,b)=>String(a.end||"9").localeCompare(String(b.end||"9")));
  $("promoSec").hidden=!promos.length;$("promoN").textContent=promos.length?t("nPromos",{n:promos.length}):"";
  $("promos").innerHTML=promos.map(p=>{const s=store(p.store);return `<button type="button" class="pr" data-promo="${esc(p.id)}">${logo(s)}<span><b>${esc(L(s,"name"))}${https(p.aff)?`<span class="tag">${esc(t("aff"))}</span>`:""}${p.basis==="news"?`<span class="tag">${esc(t("newsTag"))}</span>`:""}</b><strong>${esc(L(p,"title"))}</strong>${p.end?`<em>${esc(t("until",{d:md(p.end)}))}</em>`:""}</span></button>`}).join("");

  const stores=DATA.stores.filter(s=>targetOf(s)&&inCat(s)&&hit(s.name,L(s,"name"),s.note,L(s,"note"),catName(s)));
  $("storeN").textContent=t("nStores",{n:stores.length});
  $("stores").innerHTML=stores.length?stores.map(s=>`<button type="button" class="st" data-store="${esc(s.id)}">${logo(s)}<span><strong>${esc(L(s,"name"))}</strong>${https(s.aff)?`<span class="tag">${esc(t("aff"))}</span>`:""}<br><small>${esc(L(s,"note")||catName(s))}</small></span><span class="go">${esc(s.page==="event"?t("goEvent"):t("goHome"))} ↗</span></button>`).join(""):`<p class="empty">${esc(t("none"))}</p>`;
  $("updated").textContent=[STALE?t("stale"):"",UPDATED?t("checked",{d:UPDATED}):"",LANG!=="ko"?t("koOnly"):""].filter(Boolean).join(" ");
  $("affNote").hidden=![...DATA.stores,...DATA.promos].some(o=>https(o.aff));
  $("newsNote").hidden=!promos.some(p=>p.basis==="news");
}

$("lang").addEventListener("change",()=>{LANG=$("lang").value;try{localStorage.setItem("coupon-moa-lang",LANG)}catch(e){}applyLang()});
applyLang();
$("cats").addEventListener("click",e=>{const b=e.target.closest("[data-cat]");if(!b)return;cat=b.dataset.cat;render()});
$("q").addEventListener("input",render);
$("stores").addEventListener("click",e=>{const b=e.target.closest("[data-store]");if(!b)return;const s=store(b.dataset.store);if(s){count("store:"+s.id);openLink(targetOf(s),s.android)}});
$("promos").addEventListener("click",e=>{const b=e.target.closest("[data-promo]");if(!b)return;const p=DATA.promos.find(x=>x.id===b.dataset.promo);if(p){count("promo:"+p.id);openLink(targetOf(p),p.android||store(p.store)?.android)}});

function toast(m){$("toast").textContent=m;$("toast").classList.add("on");setTimeout(()=>$("toast").classList.remove("on"),3500)}

/* If data.json is unreachable or broken, show the last list that loaded fine on this phone. */
const KEEP="coupon-moa-last-good";
const okData=d=>d&&Array.isArray(d.stores)&&d.stores.length>0&&Array.isArray(d.categories);
function use(d,stale){
  DATA={categories:d.categories||[],stores:d.stores||[],promos:d.promos||[]};
  STALE=!!stale;UPDATED=d.updated||"";
  render();
}
fetch("data.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{
  if(!okData(d))throw 0;
  try{localStorage.setItem(KEEP,JSON.stringify(d))}catch(e){}
  use(d,false);
}).catch(()=>{
  let d=null;try{d=JSON.parse(localStorage.getItem(KEEP)||"null")}catch(e){}
  if(okData(d))use(d,true);
  else $("stores").innerHTML=`<p class="empty">${esc(t("fail"))}</p>`;
});

if("serviceWorker" in navigator&&location.protocol==="https:"){navigator.serviceWorker.register("sw.js").catch(()=>{})}
