const $=id=>document.getElementById(id);
let lang='en';
const LANGS=['en','zh','ja','ko','es','fr','de','pt'];
const jaMap={'Solutions':'ソリューション','Products':'製品','Approach':'理念','About':'会社概要','Start a project':'プロジェクト開始'};
const norm=s=>s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const D={ko:{},es:{},fr:{},de:{},pt:{}};
const ROWS=[
"Solutions|솔루션|Soluciones|Solutions|Lösungen|Soluções",
"Products|제품|Productos|Produits|Produkte|Produtos",
"Approach|접근 방식|Enfoque|Approche|Ansatz|Abordagem",
"Features|기능|Funciones|Fonctionnalités|Funktionen|Recursos",
"Demo|데모|Demo|Démo|Demo|Demonstração",
"Pricing|가격|Precios|Tarifs|Preise|Preços",
"About|소개|Acerca de|À propos|Über uns|Sobre",
"Start a project|프로젝트 시작|Iniciar un proyecto|Démarrer un projet|Projekt starten|Iniciar um projeto",
"SOFTWARE FOR WHAT'S NEXT|미래를 위한 소프트웨어|SOFTWARE PARA LO QUE VIENE|LOGICIELS POUR DEMAIN|SOFTWARE FÜR MORGEN|SOFTWARE PARA O FUTURO",
"Make technology feel effortless.|기술을 더 쉽게.|Haz que la tecnología se sienta sencilla.|La technologie, en toute simplicité.|Technologie, die sich leicht anfühlt.|Tecnologia que parece simples.",
"nextAiRO builds thoughtful AI tools, practical software and connected workflows to make the digital world simpler.|nextAiRO는 AI 도구와 실용 소프트웨어, 연결된 워크플로로 디지털 세상을 더 단순하게 만듭니다.|nextAiRO crea herramientas de IA, software práctico y flujos conectados para simplificar el mundo digital.|nextAiRO crée des outils d'IA, des logiciels pratiques et des flux connectés pour simplifier le monde numérique.|nextAiRO baut KI-Tools, praktische Software und vernetzte Workflows für eine einfachere digitale Welt.|A nextAiRO cria ferramentas de IA, software prático e fluxos conectados para simplificar o mundo digital.",
"Explore solutions|솔루션 보기|Explorar soluciones|Explorer les solutions|Lösungen entdecken|Explorar soluções",
"Discover products|제품 보기|Descubrir productos|Découvrir les produits|Produkte entdecken|Descobrir produtos",
"From a better tool to a better way of working.|더 나은 도구에서 더 나은 업무 방식으로.|De una mejor herramienta a una mejor forma de trabajar.|D'un meilleur outil à une meilleure façon de travailler.|Vom besseren Tool zur besseren Arbeitsweise.|De uma ferramenta melhor a uma forma melhor de trabalhar.",
"Intelligence|지능|Inteligencia|Intelligence|Intelligenz|Inteligência",
"Understand · Create|이해 · 창조|Comprender · Crear|Comprendre · Créer|Verstehen · Erschaffen|Entender · Criar",
"Workflows|워크플로|Flujos de trabajo|Flux de travail|Workflows|Fluxos de trabalho",
"Connect · Automate|연결 · 자동화|Conectar · Automatizar|Connecter · Automatiser|Verbinden · Automatisieren|Conectar · Automatizar",
"Software|소프트웨어|Software|Logiciels|Software|Software",
"Build · Refine|구축 · 개선|Crear · Mejorar|Construire · Affiner|Bauen · Verfeinern|Criar · Refinar",
"Artificial intelligence|인공지능|Inteligencia artificial|Intelligence artificielle|Künstliche Intelligenz|Inteligência artificial",
"Software engineering|소프트웨어 엔지니어링|Ingeniería de software|Ingénierie logicielle|Softwareentwicklung|Engenharia de software",
"Digital workflows|디지털 워크플로|Flujos digitales|Flux numériques|Digitale Workflows|Fluxos digitais",
"Developer tools|개발자 도구|Herramientas para desarrolladores|Outils pour développeurs|Entwicklertools|Ferramentas para desenvolvedores",
"BRAND FILM|브랜드 필름|VIDEO DE MARCA|FILM DE MARQUE|MARKENFILM|FILME DA MARCA",
"See nextAiRO in 20 seconds.|20초 만에 nextAiRO 보기.|Conoce nextAiRO en 20 segundos.|Découvrez nextAiRO en 20 secondes.|nextAiRO in 20 Sekunden.|Conheça a nextAiRO em 20 segundos.",
"AI tools, practical software and connected workflows — turning scattered information into action.|AI 도구와 소프트웨어, 워크플로로 흩어진 정보를 행동으로 바꿉니다.|Herramientas de IA y flujos conectados que convierten información dispersa en acción.|Des outils d'IA et des flux connectés qui transforment l'information éparse en action.|KI-Tools und vernetzte Workflows verwandeln verstreute Informationen in Handeln.|Ferramentas de IA e fluxos conectados transformam informação dispersa em ação.",
"Watch the film|영상 보기|Ver el video|Regarder le film|Film ansehen|Assistir ao filme",
"20 seconds · English narration|20초 · 영어 내레이션|20 segundos · Narración en inglés|20 secondes · Voix en anglais|20 Sekunden · Englische Stimme|20 segundos · Narração em inglês",
"AI tools|AI 도구|Herramientas de IA|Outils d'IA|KI-Tools|Ferramentas de IA",
"Connected workflows|연결된 워크플로|Flujos conectados|Flux connectés|Vernetzte Workflows|Fluxos conectados",
"Multilingual by design|다국어 설계|Multilingüe por diseño|Multilingue par conception|Mehrsprachig von Grund auf|Multilíngue por design",
"WHAT WE FOCUS ON|우리의 집중 분야|NUESTRO ENFOQUE|NOTRE FOCUS|UNSER FOKUS|NOSSO FOCO",
"Built around real needs.|실제 필요를 중심으로.|Creado para necesidades reales.|Conçu pour des besoins réels.|Gebaut für echte Bedürfnisse.|Feito para necessidades reais.",
"AI applications|AI 애플리케이션|Aplicaciones de IA|Applications d'IA|KI-Anwendungen|Aplicações de IA",
"Software & SaaS|소프트웨어 & SaaS|Software y SaaS|Logiciels et SaaS|Software & SaaS|Software e SaaS",
"Business automation|업무 자동화|Automatización empresarial|Automatisation d'entreprise|Geschäftsautomatisierung|Automação empresarial",
"Custom development|맞춤 개발|Desarrollo a medida|Développement sur mesure|Individuelle Entwicklung|Desenvolvimento sob medida",
"THE nextAiRO ECOSYSTEM|nextAiRO 생태계|EL ECOSISTEMA nextAiRO|L'ÉCOSYSTÈME nextAiRO|DAS nextAiRO-ÖKOSYSTEM|O ECOSSISTEMA nextAiRO",
"One brand. Many possibilities.|하나의 브랜드, 무한한 가능성.|Una marca. Muchas posibilidades.|Une marque. Mille possibilités.|Eine Marke. Viele Möglichkeiten.|Uma marca. Muitas possibilidades.",
"FIRST PRODUCT CONCEPT|첫 제품 콘셉트|PRIMER CONCEPTO|PREMIER CONCEPT|ERSTES PRODUKTKONZEPT|PRIMEIRO CONCEITO",
"Smart organization & tagging|스마트 정리와 태그|Organización y etiquetas inteligentes|Organisation et étiquettes intelligentes|Smarte Organisation & Tags|Organização e tags inteligentes",
"Search and content summaries|검색과 콘텐츠 요약|Búsqueda y resúmenes|Recherche et résumés|Suche und Zusammenfassungen|Busca e resumos",
"Privacy-conscious data export|개인정보를 지키는 데이터 내보내기|Exportación respetuosa con la privacidad|Export respectueux de la vie privée|Datenschutzfreundlicher Export|Exportação com privacidade",
"Explore a project|프로젝트 문의|Explorar un proyecto|Explorer un projet|Projekt erkunden|Explorar um projeto",
"Concept preview|콘셉트 미리보기|Vista previa del concepto|Aperçu du concept|Konzeptvorschau|Prévia do conceito",
"Search your library…|라이브러리 검색…|Busca en tu biblioteca…|Rechercher dans votre bibliothèque…|Bibliothek durchsuchen…|Buscar na sua biblioteca…",
"YOUR COLLECTIONS|내 컬렉션|TUS COLECCIONES|VOS COLLECTIONS|IHRE SAMMLUNGEN|SUAS COLEÇÕES",
"Design & inspiration|디자인과 영감|Diseño e inspiración|Design et inspiration|Design & Inspiration|Design e inspiração",
"Developer resources|개발자 자료|Recursos para desarrolladores|Ressources développeurs|Entwicklerressourcen|Recursos para desenvolvedores",
"Planned|계획 중|Planificado|Prévu|Geplant|Planejado",
"FEATURES IN DETAIL|기능 상세|FUNCIONES EN DETALLE|FONCTIONNALITÉS EN DÉTAIL|FUNKTIONEN IM DETAIL|RECURSOS EM DETALHE",
"Built for global teams.|글로벌 팀을 위해.|Hecho para equipos globales.|Conçu pour les équipes mondiales.|Gebaut für globale Teams.|Feito para equipes globais.",
"Multilingual UI|다국어 인터페이스|Interfaz multilingüe|Interface multilingue|Mehrsprachige Oberfläche|Interface multilíngue",
"8 languages — English by default, switch anytime from the dropdown.|8개 언어, 기본 영어, 드롭다운에서 언제든 전환.|8 idiomas, inglés por defecto, cambia desde el menú.|8 langues, anglais par défaut, changez via le menu.|8 Sprachen, Englisch als Standard, jederzeit umschaltbar.|8 idiomas, inglês padrão, troque pelo menu.",
"AI knowledge search|AI 지식 검색|Búsqueda de conocimiento con IA|Recherche de connaissances par IA|KI-Wissenssuche|Busca de conhecimento com IA",
"Automation workflows|자동화 워크플로|Flujos de automatización|Flux d'automatisation|Automatisierungs-Workflows|Fluxos de automação",
"Privacy & export|개인정보와 내보내기|Privacidad y exportación|Confidentialité et export|Datenschutz & Export|Privacidade e exportação",
"PRODUCT DEMO|제품 데모|DEMO DEL PRODUCTO|DÉMO PRODUIT|PRODUKTDEMO|DEMONSTRAÇÃO",
"Save. Understand. Act — in one place.|저장하고, 이해하고, 실행하세요 — 한곳에서.|Guarda. Comprende. Actúa, en un solo lugar.|Enregistrez. Comprenez. Agissez, au même endroit.|Speichern. Verstehen. Handeln — an einem Ort.|Salve. Entenda. Aja — em um só lugar.",
"USE CASES|활용 사례|CASOS DE USO|CAS D'USAGE|ANWENDUNGSFÄLLE|CASOS DE USO",
"Who uses nextAiRO, and for what|누가, 무엇에 쓰나요|Quién usa nextAiRO y para qué|Qui utilise nextAiRO, et pour quoi|Wer nutzt nextAiRO — und wofür|Quem usa a nextAiRO e para quê",
"Researchers & analysts|연구자와 분석가|Investigadores y analistas|Chercheurs et analystes|Forscher & Analysten|Pesquisadores e analistas",
"Product & ops teams|제품·운영 팀|Equipos de producto y operaciones|Équipes produit et opérations|Produkt- & Ops-Teams|Equipes de produto e operações",
"Developers|개발자|Desarrolladores|Développeurs|Entwickler|Desenvolvedores",
"Global & multilingual workers|글로벌·다국어 근무자|Profesionales globales y multilingües|Professionnels mondiaux et multilingues|Globale & mehrsprachige Teams|Profissionais globais e multilíngues",
"HOW IT WORKS|작동 방식|CÓMO FUNCIONA|COMMENT ÇA MARCHE|SO FUNKTIONIERT ES|COMO FUNCIONA",
"Four steps, from saved to done|저장에서 완료까지 네 단계|Cuatro pasos, de guardar a terminar|Quatre étapes, de l'enregistrement à l'action|Vier Schritte, vom Speichern bis erledigt|Quatro passos, do salvo ao feito",
"Capture|저장|Capturar|Capturer|Erfassen|Capturar",
"Understand|이해|Comprender|Comprendre|Verstehen|Entender",
"Find|찾기|Encontrar|Trouver|Finden|Encontrar",
"Act|실행|Actuar|Agir|Handeln|Agir",
"COMPARISON|비교|COMPARACIÓN|COMPARAISON|VERGLEICH|COMPARAÇÃO",
"How it compares to plain bookmarks|일반 북마크와 비교|Comparación con marcadores simples|Comparaison avec les favoris classiques|Vergleich mit normalen Lesezeichen|Comparação com favoritos comuns",
"Capability|기능|Capacidad|Capacité|Funktion|Capacidade",
"Browser bookmarks|브라우저 북마크|Marcadores del navegador|Favoris du navigateur|Browser-Lesezeichen|Favoritos do navegador",
"Read-later apps|나중에 읽기 앱|Apps de lectura posterior|Applications de lecture différée|Später-lesen-Apps|Apps de leitura posterior",
"Partial|일부|Parcial|Partiel|Teilweise|Parcial",
"PRICING|가격|PRECIOS|TARIFS|PREISE|PREÇOS",
"Simple, transparent.|단순하고 투명하게.|Simple y transparente.|Simple et transparent.|Einfach und transparent.|Simples e transparente.",
"Personal tools & basic library|개인 도구와 기본 라이브러리|Herramientas personales y biblioteca básica|Outils personnels et bibliothèque de base|Persönliche Tools & Basisbibliothek|Ferramentas pessoais e biblioteca básica",
"Contact us|문의하기|Contáctanos|Contactez-nous|Kontakt|Fale conosco",
"Custom development & integrations|맞춤 개발과 연동|Desarrollo a medida e integraciones|Développement sur mesure et intégrations|Individuelle Entwicklung & Integrationen|Desenvolvimento sob medida e integrações",
"Frequently asked questions|자주 묻는 질문|Preguntas frecuentes|Questions fréquentes|Häufige Fragen|Perguntas frequentes",
"What is nextAiRO, and what do you do?|nextAiRO는 무엇인가요?|¿Qué es nextAiRO y qué hacen?|Qu'est-ce que nextAiRO ?|Was ist nextAiRO?|O que é a nextAiRO?",
"Which languages are supported? Does it switch automatically?|어떤 언어를 지원하나요?|¿Qué idiomas se admiten?|Quelles langues sont prises en charge ?|Welche Sprachen werden unterstützt?|Quais idiomas são suportados?",
"Is my data private? Is anything uploaded?|데이터는 안전한가요?|¿Mis datos son privados?|Mes données sont-elles privées ?|Sind meine Daten privat?|Meus dados são privados?",
"How do we work together, from first contact to delivery?|협업은 어떻게 진행되나요?|¿Cómo trabajamos juntos?|Comment travailler ensemble ?|Wie arbeiten wir zusammen?|Como trabalhamos juntos?",
"HOW WE THINK|우리의 생각|CÓMO PENSAMOS|NOTRE PHILOSOPHIE|UNSER DENKEN|COMO PENSAMOS",
"Simplicity by design.|설계로 만드는 단순함.|Simplicidad por diseño.|La simplicité par le design.|Einfachheit durch Design.|Simplicidade por design.",
"Understand the problem|문제를 이해하기|Comprender el problema|Comprendre le problème|Das Problem verstehen|Entender o problema",
"Build and refine|구축하고 다듬기|Crear y mejorar|Construire et affiner|Bauen und verfeinern|Criar e refinar",
"Keep it simple|단순하게 유지하기|Mantenerlo simple|Rester simple|Einfach halten|Manter simples",
"ABOUT nextAiRO|nextAiRO 소개|SOBRE nextAiRO|À PROPOS DE nextAiRO|ÜBER nextAiRO|SOBRE A nextAiRO",
"A more human digital experience.|더 인간적인 디지털 경험.|Una experiencia digital más humana.|Une expérience numérique plus humaine.|Ein menschlicheres digitales Erlebnis.|Uma experiência digital mais humana.",
"LET'S BUILD SOMETHING|함께 만들어요|CREEMOS ALGO|CRÉONS QUELQUE CHOSE|LASSEN SIE UNS ETWAS BAUEN|VAMOS CRIAR ALGO",
"Good ideas deserve good tools.|좋은 아이디어에는 좋은 도구가 필요합니다.|Las buenas ideas merecen buenas herramientas.|Les bonnes idées méritent de bons outils.|Gute Ideen verdienen gute Tools.|Boas ideias merecem boas ferramentas.",
"Project type|프로젝트 유형|Tipo de proyecto|Type de projet|Projekttyp|Tipo de projeto",
"Select a project type|프로젝트 유형 선택|Selecciona un tipo|Choisissez un type|Projekttyp wählen|Selecione um tipo",
"AI application|AI 애플리케이션|Aplicación de IA|Application d'IA|KI-Anwendung|Aplicação de IA",
"Website or SaaS|웹사이트 또는 SaaS|Sitio web o SaaS|Site web ou SaaS|Website oder SaaS|Site ou SaaS",
"Browser extension|브라우저 확장|Extensión del navegador|Extension de navigateur|Browser-Erweiterung|Extensão do navegador",
"What would you like to build?|무엇을 만들고 싶으세요?|¿Qué quieres crear?|Que souhaitez-vous créer ?|Was möchten Sie bauen?|O que você quer criar?",
"Create project brief|프로젝트 개요 만들기|Crear resumen del proyecto|Créer le brief du projet|Projektbrief erstellen|Criar resumo do projeto",
"Copy|복사|Copiar|Copier|Kopieren|Copiar",
"Download|다운로드|Descargar|Télécharger|Herunterladen|Baixar",
"Technology that simplifies work and life.|일과 삶을 단순하게 만드는 기술.|Tecnología que simplifica el trabajo y la vida.|La technologie qui simplifie le travail et la vie.|Technologie, die Arbeit und Leben vereinfacht.|Tecnologia que simplifica o trabalho e a vida.",
"Explore|탐색|Explorar|Explorer|Entdecken|Explorar",
"Contact|연락처|Contacto|Contact|Kontakt|Contato",
"General|일반 문의|General|Général|Allgemein|Geral",
"Support|지원|Soporte|Assistance|Support|Suporte",
"Business|비즈니스|Negocios|Affaires|Geschäftlich|Negócios",
"Back to top ↑|맨 위로 ↑|Volver arriba ↑|Haut de page ↑|Nach oben ↑|Voltar ao topo ↑"
];
ROWS.forEach(r=>{const p=r.split('|');['ko','es','fr','de','pt'].forEach((l,i)=>D[l][p[0]]=p[i+1]);});

const translated=[...document.querySelectorAll('[data-zh]:not(option)')].map(el=>({el,en:el.innerHTML,key:norm(el.innerHTML),zh:el.dataset.zh,ja:el.dataset.ja||jaMap[norm(el.innerHTML)]||el.innerHTML}));
const ph={en:'Describe your goal, users and key requirements…',zh:'描述你的目标、用户和关键需求…',ja:'目標・ユーザー・要件を入力…',ko:'목표, 사용자, 핵심 요구사항을 입력하세요…',es:'Describe tu objetivo, usuarios y requisitos…',fr:'Décrivez votre objectif, vos utilisateurs et vos besoins…',de:'Ziel, Nutzer und Anforderungen beschreiben…',pt:'Descreva seu objetivo, usuários e requisitos…'};
const placeholders=[...document.querySelectorAll('[data-placeholder-zh]')].map(el=>({el}));
const titles={en:'nextAiRO — Technology that simplifies',zh:'nextAiRO 星澜科技 — 让科技简化工作与生活',ja:'nextAiRO — テクノロジーを簡単に',ko:'nextAiRO — 기술을 더 쉽게',es:'nextAiRO — Tecnología que simplifica',fr:'nextAiRO — La technologie en toute simplicité',de:'nextAiRO — Technologie, die vereinfacht',pt:'nextAiRO — Tecnologia que simplifica'};
function setLanguage(l){lang=LANGS.includes(l)?l:'en';document.documentElement.lang=lang==='zh'?'zh-CN':lang;
translated.forEach(t=>{t.el.innerHTML=lang==='en'?t.en:lang==='zh'?t.zh:lang==='ja'?t.ja:(D[lang][t.key]||t.en);});
placeholders.forEach(t=>t.el.placeholder=ph[lang]||ph.en);
syncLangMenu(lang);document.title=titles[lang];localStorage.setItem('nextAiRO-lang',lang);
if(!$('brief-result').hidden)renderBrief();}
const LANG_META={en:['gb','English'],zh:['cn','中文'],ja:['jp','日本語'],ko:['kr','한국어'],es:['es','Español'],fr:['fr','Français'],de:['de','Deutsch'],pt:['pt','Português']};
function syncLangMenu(l){const m=LANG_META[l]||LANG_META.en;const f=$('lang-flag');f.src='https://flagcdn.com/w40/'+m[0]+'.png';f.srcset='https://flagcdn.com/w80/'+m[0]+'.png 2x';$('lang-label').textContent=m[1];document.querySelectorAll('.lang-option').forEach(o=>{const on=o.dataset.lang===l;o.classList.toggle('active',on);o.setAttribute('aria-selected',String(on));});}
function closeLangMenu(){$('lang-list').hidden=true;$('lang-btn').setAttribute('aria-expanded','false');$('lang-menu').classList.remove('open');}
$('lang-btn').addEventListener('click',e=>{e.stopPropagation();const open=$('lang-list').hidden;$('lang-list').hidden=!open;$('lang-btn').setAttribute('aria-expanded',String(open));$('lang-menu').classList.toggle('open',open);});
document.querySelectorAll('.lang-option').forEach(o=>o.addEventListener('click',()=>{setLanguage(o.dataset.lang);closeLangMenu();$('lang-btn').focus();}));
document.addEventListener('click',e=>{if(!$('lang-menu').contains(e.target))closeLangMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLangMenu();});
const q=new URLSearchParams(location.search).get('lang');
setLanguage(q||localStorage.getItem('nextAiRO-lang')||'en');
$('menu').addEventListener('click',()=>{const open=$('navlinks').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open))});
document.querySelectorAll('#navlinks a').forEach(a=>a.addEventListener('click',()=>{$('navlinks').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}));
$('year').textContent=new Date().getFullYear();
function renderBrief(){const type=$('ptype').value?$('ptype').selectedOptions[0].textContent:'To be decided';$('brief-text').textContent='nextAiRO PROJECT BRIEF\nProject type: '+type+'\n\nGoal & requirements:\n'+$('idea').value.trim();$('brief-status').textContent='';}
$('brief-form').addEventListener('submit',e=>{e.preventDefault();renderBrief();$('brief-result').hidden=false;});
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('brief-text').textContent);$('brief-status').textContent='Copied.';}catch{const r=document.createRange();r.selectNodeContents($('brief-text'));window.getSelection().removeAllRanges();window.getSelection().addRange(r);$('brief-status').textContent='Text selected.';}});
$('download').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([$('brief-text').textContent],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='nextAiRO-project-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});

const promoVideo=$('promo-video'),videoCover=$('video-cover'),videoFrame=$('video-frame');
if(promoVideo&&videoCover&&videoFrame){
videoCover.addEventListener('click',()=>{videoFrame.classList.add('playing');promoVideo.play().catch(()=>videoFrame.classList.remove('playing'));});
promoVideo.addEventListener('play',()=>videoFrame.classList.add('playing'));
promoVideo.addEventListener('ended',()=>{videoFrame.classList.remove('playing');promoVideo.load();});
}

videoFrame.classList.add('playing');promoVideo.play().catch(()=>{promoVideo.muted=true;promoVideo.play();});document.addEventListener('click',()=>{promoVideo.muted=false;},{once:true});
