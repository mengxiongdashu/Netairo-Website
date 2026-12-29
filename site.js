const $=id=>document.getElementById(id);
let lang='en';
const jaMap={'Solutions':'ソリューション','Products':'製品','Approach':'理念','About':'会社概要','Start a project':'プロジェクト開始','SOFTWARE FOR WHAT\'S NEXT':'未来のためのソフトウェア','Make technology<br>feel <em>effortless.</em>':'テクノロジーを、もっと簡単に。','Explore solutions':'ソリューションを見る','Discover products':'製品を見る'};
const translated=[...document.querySelectorAll('[data-zh]')].map(el=>({el,en:el.innerHTML,zh:el.dataset.zh,ja:el.dataset.ja||jaMap[el.innerHTML]||el.innerHTML}));
const placeholders=[...document.querySelectorAll('[data-placeholder-zh]')].map(el=>({el,en:el.placeholder,zh:el.dataset.placeholderZh,ja:'目標・ユーザー・要件を入力…'}));
const titles={en:'nextAiRO — Technology that simplifies',zh:'nextAiRO 星澜科技 — 让科技简化工作与生活',ja:'nextAiRO — テクノロジーを簡単に'};
function setLanguage(l){lang=l;document.documentElement.lang=l==='zh'?'zh-CN':l;translated.forEach(t=>t.el.innerHTML=t[l]||t.en);placeholders.forEach(t=>t.el.placeholder=t[l]||t.en);$('lang').textContent=l.toUpperCase();document.title=titles[l];localStorage.setItem('nextAiRO-lang',l);if(!$('brief-result').hidden)renderBrief();}
$('lang').addEventListener('click',()=>setLanguage(lang==='en'?'zh':lang==='zh'?'ja':'en'));
const q=new URLSearchParams(location.search).get('lang');
const auto=q||localStorage.getItem('nextAiRO-lang')||(navigator.language.startsWith('zh')?'zh':navigator.language.startsWith('ja')?'ja':'en');
setLanguage(['en','zh','ja'].includes(auto)?auto:'en');
$('menu').addEventListener('click',()=>{const open=$('navlinks').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open))});
document.querySelectorAll('#navlinks a').forEach(a=>a.addEventListener('click',()=>{$('navlinks').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}));
$('year').textContent=new Date().getFullYear();
function renderBrief(){const type=$('ptype').value?$('ptype').selectedOptions[0].textContent:{en:'To be decided',zh:'待确定',ja:'未定'}[lang];const h={en:'nextAiRO PROJECT BRIEF\nProject type: ',zh:'nextAiRO 项目简报\n项目类型：',ja:'nextAiRO プロジェクト概要\n種類：'}[lang];const g={en:'Goal & requirements:',zh:'项目目标与需求：',ja:'目標と要件：'}[lang];$('brief-text').textContent=h+type+'\n\n'+g+'\n'+$('idea').value.trim();$('brief-status').textContent='';}
$('brief-form').addEventListener('submit',e=>{e.preventDefault();renderBrief();$('brief-result').hidden=false;});
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('brief-text').textContent);$('brief-status').textContent={en:'Project brief copied.',zh:'已复制项目简报。',ja:'コピーしました。'}[lang]}catch{const r=document.createRange();r.selectNodeContents($('brief-text'));window.getSelection().removeAllRanges();window.getSelection().addRange(r);$('brief-status').textContent='Text selected.';}});
$('download').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([$('brief-text').textContent],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='nextAiRO-project-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});

const promoVideo=$('promo-video'),videoCover=$('video-cover'),videoFrame=$('video-frame');
if(promoVideo&&videoCover&&videoFrame){
videoCover.addEventListener('click',()=>{videoFrame.classList.add('playing');promoVideo.play().catch(()=>videoFrame.classList.remove('playing'));});
promoVideo.addEventListener('play',()=>videoFrame.classList.add('playing'));
promoVideo.addEventListener('ended',()=>{videoFrame.classList.remove('playing');promoVideo.load();});
}
