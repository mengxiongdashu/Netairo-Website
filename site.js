const $=id=>document.getElementById(id);
let zh=false;
const translated=[...document.querySelectorAll('[data-zh]')].map(el=>({el,en:el.innerHTML,zh:el.dataset.zh}));
const placeholders=[...document.querySelectorAll('[data-placeholder-zh]')].map(el=>({el,en:el.placeholder,zh:el.dataset.placeholderZh}));
function setLanguage(flag){zh=flag;document.documentElement.lang=zh?'zh-CN':'en';translated.forEach(({el,en,zh:cn})=>el.innerHTML=zh?cn:en);placeholders.forEach(({el,en,zh:cn})=>el.placeholder=zh?cn:en);$('lang').textContent=zh?'EN':'中文';$('lang').setAttribute('aria-label',zh?'Switch to English':'Switch to Chinese');document.title=zh?'Netairo 星澜科技 — 让科技简化工作与生活':'Netairo — Technology that simplifies';if(!$('brief-result').hidden)renderBrief();}
$('lang').addEventListener('click',()=>setLanguage(!zh));
$('menu').addEventListener('click',()=>{const open=$('navlinks').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open))});
document.querySelectorAll('#navlinks a').forEach(a=>a.addEventListener('click',()=>{$('navlinks').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}));
$('year').textContent=new Date().getFullYear();
function renderBrief(){const type=$('ptype').value?$('ptype').selectedOptions[0].textContent:(zh?'待确定':'To be decided');$('brief-text').textContent=(zh?'NETAIRO 项目简报\n项目类型：':'NETAIRO PROJECT BRIEF\nProject type: ')+type+'\n\n'+(zh?'项目目标与需求：':'Goal & requirements:')+'\n'+$('idea').value.trim();$('brief-status').textContent='';}
$('brief-form').addEventListener('submit',e=>{e.preventDefault();renderBrief();$('brief-result').hidden=false;});
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('brief-text').textContent);$('brief-status').textContent=zh?'已复制项目简报。':'Project brief copied.'}catch{const r=document.createRange();r.selectNodeContents($('brief-text'));window.getSelection().removeAllRanges();window.getSelection().addRange(r);$('brief-status').textContent=zh?'已选中文本，请手动复制。':'Text selected. Copy it manually.';}});
$('download').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([$('brief-text').textContent],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='netairo-project-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('brief-status').textContent=zh?'已生成下载。':'Download prepared.'});
