// Mapa de seções e seus metadados
const sectionMeta = {
  historia:         { label:'História',                period:'1º Período', pClass:'p1n', pTag:'1º Período', pColor:'#38bdf8', pBg:'rgba(56,189,248,.15)', icon:'🏛️' },
  epistemologia:    { label:'Epistemologia',            period:'1º Período', pClass:'p1n', pTag:'1º Período', pColor:'#38bdf8', pBg:'rgba(56,189,248,.15)', icon:'🔬' },
  processos:        { label:'Processos Psicológicos',   period:'1º Período', pClass:'p1n', pTag:'1º Período', pColor:'#38bdf8', pBg:'rgba(56,189,248,.15)', icon:'🧠' },
  pesquisa:         { label:'Pesquisa',                 period:'1º Período', pClass:'p1n', pTag:'1º Período', pColor:'#38bdf8', pBg:'rgba(56,189,248,.15)', icon:'🔭' },
  etica:            { label:'Ética',                    period:'1º Período', pClass:'p1n', pTag:'1º Período', pColor:'#38bdf8', pBg:'rgba(56,189,248,.15)', icon:'⚖️' },
  integrativo:      { label:'Integração Final',         period:'1º Período', pClass:'p1n', pTag:'1º Período', pColor:'#38bdf8', pBg:'rgba(56,189,248,.15)', icon:'🗺️' },
  quiz:             { label:'Quiz 1º Período',          period:'1º Período', pClass:'p1n', pTag:'1º Período', pColor:'#38bdf8', pBg:'rgba(56,189,248,.15)', icon:'❓' },
  neuroanatomia:    { label:'Neuroanatomia',            period:'2º Período', pClass:'p2n', pTag:'2º Período', pColor:'#a78bfa', pBg:'rgba(167,139,250,.15)', icon:'🧬' },
  desenvolvimento:  { label:'Desenvolvimento',          period:'2º Período', pClass:'p2n', pTag:'2º Período', pColor:'#a78bfa', pBg:'rgba(167,139,250,.15)', icon:'👶' },
  personalidade:    { label:'Personalidade',            period:'2º Período', pClass:'p2n', pTag:'2º Período', pColor:'#a78bfa', pBg:'rgba(167,139,250,.15)', icon:'👤' },
  quiz2:            { label:'Quiz 2º Período',          period:'2º Período', pClass:'p2n', pTag:'2º Período', pColor:'#a78bfa', pBg:'rgba(167,139,250,.15)', icon:'❓' },
  teorias:          { label:'Teorias Psicológicas',     period:'3º Período', pClass:'p3n', pTag:'3º Período', pColor:'#34d399', pBg:'rgba(52,211,153,.15)', icon:'📚' },
  desenvolvimento2: { label:'Psic. do Desenvolvimento', period:'3º Período', pClass:'p3n', pTag:'3º Período', pColor:'#34d399', pBg:'rgba(52,211,153,.15)', icon:'🌱' },
  metodos:          { label:'Métodos de Pesquisa',      period:'3º Período', pClass:'p3n', pTag:'3º Período', pColor:'#34d399', pBg:'rgba(52,211,153,.15)', icon:'📊' },
  psicopatologia:   { label:'Psicopatologia',           period:'3º Período', pClass:'p3n', pTag:'3º Período', pColor:'#34d399', pBg:'rgba(52,211,153,.15)', icon:'💊' },
  intervencoes:     { label:'Intervenções e Terapias',  period:'3º Período', pClass:'p3n', pTag:'3º Período', pColor:'#34d399', pBg:'rgba(52,211,153,.15)', icon:'🤝' },
  quiz3:            { label:'Quiz 3º Período',          period:'3º Período', pClass:'p3n', pTag:'3º Período', pColor:'#34d399', pBg:'rgba(52,211,153,.15)', icon:'❓' },
  socialgeral:      { label:'Psicologia Social',        period:'4º Período', pClass:'p4n', pTag:'4º Período', pColor:'#fb923c', pBg:'rgba(251,146,60,.15)', icon:'👥' },
  socialidentidade: { label:'Identidade Social',        period:'4º Período', pClass:'p4n', pTag:'4º Período', pColor:'#fb923c', pBg:'rgba(251,146,60,.15)', icon:'🪪' },
  sociallinguagem:  { label:'Linguagem e Representações',period:'4º Período',pClass:'p4n', pTag:'4º Período', pColor:'#fb923c', pBg:'rgba(251,146,60,.15)', icon:'💬' },
  socialinstituicoes:{ label:'Família, Escola e Trabalho',period:'4º Período',pClass:'p4n',pTag:'4º Período', pColor:'#fb923c', pBg:'rgba(251,146,60,.15)', icon:'🏫' },
  socialbrasil:     { label:'Psic. Social no Brasil',   period:'4º Período', pClass:'p4n', pTag:'4º Período', pColor:'#fb923c', pBg:'rgba(251,146,60,.15)', icon:'🇧🇷' },
  quiz4:            { label:'Quiz 4º Período',          period:'4º Período', pClass:'p4n', pTag:'4º Período', pColor:'#fb923c', pBg:'rgba(251,146,60,.15)', icon:'❓' },
  desenvolvimental: { label:'Desenvolvimento Humano',   period:'5º Período', pClass:'p5n', pTag:'5º Período', pColor:'#f472b6', pBg:'rgba(244,114,182,.15)', icon:'🌿' },
  educacao:         { label:'Psic. da Educação',        period:'5º Período', pClass:'p5n', pTag:'5º Período', pColor:'#f472b6', pBg:'rgba(244,114,182,.15)', icon:'🎓' },
  clinica:          { label:'Psicologia Clínica I',     period:'5º Período', pClass:'p5n', pTag:'5º Período', pColor:'#f472b6', pBg:'rgba(244,114,182,.15)', icon:'🛋️' },
  estagio:          { label:'Estágio Supervisionado I', period:'5º Período', pClass:'p5n', pTag:'5º Período', pColor:'#f472b6', pBg:'rgba(244,114,182,.15)', icon:'📋' },
  trabalho:         { label:'Psic. do Trabalho',        period:'5º Período', pClass:'p5n', pTag:'5º Período', pColor:'#f472b6', pBg:'rgba(244,114,182,.15)', icon:'💼' },
  quiz5:            { label:'Quiz 5º Período',          period:'5º Período', pClass:'p5n', pTag:'5º Período', pColor:'#f472b6', pBg:'rgba(244,114,182,.15)', icon:'❓' },
  clinica2:         { label:'Psicologia Clínica II',     period:'6º Período', pClass:'p6n', pTag:'6º Período', pColor:'#2dd4bf', pBg:'rgba(45,212,191,.15)', icon:'🧩' },
  hospitalar:       { label:'Psicologia Hospitalar',     period:'6º Período', pClass:'p6n', pTag:'6º Período', pColor:'#2dd4bf', pBg:'rgba(45,212,191,.15)', icon:'🏥' },
  infancia:         { label:'Psic. do Desenvolvimento da Infância', period:'6º Período', pClass:'p6n', pTag:'6º Período', pColor:'#2dd4bf', pBg:'rgba(45,212,191,.15)', icon:'🧸' },
  trabalho2:        { label:'Psicologia Organizacional II', period:'6º Período', pClass:'p6n', pTag:'6º Período', pColor:'#2dd4bf', pBg:'rgba(45,212,191,.15)', icon:'🏢' },
  estagio2:         { label:'Estágio Supervisionado II', period:'6º Período', pClass:'p6n', pTag:'6º Período', pColor:'#2dd4bf', pBg:'rgba(45,212,191,.15)', icon:'📝' },
  quiz6:            { label:'Quiz 6º Período',           period:'6º Período', pClass:'p6n', pTag:'6º Período', pColor:'#2dd4bf', pBg:'rgba(45,212,191,.15)', icon:'❓' },
  psicoterapia:     { label:'Teorias e Técnicas Psicoterápicas', period:'7º Período', pClass:'p7n', pTag:'7º Período', pColor:'#f59e0b', pBg:'rgba(245,158,11,.15)', icon:'🎯' },
  psicopatologia2:  { label:'Psicopatologia II',          period:'7º Período', pClass:'p7n', pTag:'7º Período', pColor:'#f59e0b', pBg:'rgba(245,158,11,.15)', icon:'🔍' },
  orgtrabalho2:     { label:'Psicologia Organizacional II', period:'7º Período', pClass:'p7n', pTag:'7º Período', pColor:'#f59e0b', pBg:'rgba(245,158,11,.15)', icon:'🏗️' },
  comunitaria:      { label:'Psicologia Comunitária',     period:'7º Período', pClass:'p7n', pTag:'7º Período', pColor:'#f59e0b', pBg:'rgba(245,158,11,.15)', icon:'🤲' },
  estagio3:         { label:'Estágio Supervisionado III', period:'7º Período', pClass:'p7n', pTag:'7º Período', pColor:'#f59e0b', pBg:'rgba(245,158,11,.15)', icon:'📌' },
  quiz7:            { label:'Quiz 7º Período',            period:'7º Período', pClass:'p7n', pTag:'7º Período', pColor:'#f59e0b', pBg:'rgba(245,158,11,.15)', icon:'❓' },
  clinica3:         { label:'Psicologia Clínica III',      period:'8º Período', pClass:'p8n', pTag:'8º Período', pColor:'#f87171', pBg:'rgba(248,113,113,.15)', icon:'🧠' },
  saudemental:      { label:'Psicologia da Saúde Mental',  period:'8º Período', pClass:'p8n', pTag:'8º Período', pColor:'#f87171', pBg:'rgba(248,113,113,.15)', icon:'🏥' },
  juridica:         { label:'Psicologia Jurídica/Forense', period:'8º Período', pClass:'p8n', pTag:'8º Período', pColor:'#f87171', pBg:'rgba(248,113,113,.15)', icon:'⚖️' },
  crise:            { label:'Intervenções em Crise',       period:'8º Período', pClass:'p8n', pTag:'8º Período', pColor:'#f87171', pBg:'rgba(248,113,113,.15)', icon:'🚨' },
  estagio4:         { label:'Estágio Supervisionado IV',   period:'8º Período', pClass:'p8n', pTag:'8º Período', pColor:'#f87171', pBg:'rgba(248,113,113,.15)', icon:'🎓' },
  quiz8:            { label:'Quiz 8º Período',             period:'8º Período', pClass:'p8n', pTag:'8º Período', pColor:'#f87171', pBg:'rgba(248,113,113,.15)', icon:'❓' },
  clinica4:         { label:'Psicologia Clínica IV',        period:'9º Período', pClass:'p9n', pTag:'9º Período', pColor:'#a3e635', pBg:'rgba(163,230,53,.15)', icon:'🔮' },
  psicoterapia2:    { label:'Tópicos Avançados em Psicoterapia', period:'9º Período', pClass:'p9n', pTag:'9º Período', pColor:'#a3e635', pBg:'rgba(163,230,53,.15)', icon:'🧩' },
  estagio5:         { label:'Estágio Supervisionado V',     period:'9º Período', pClass:'p9n', pTag:'9º Período', pColor:'#a3e635', pBg:'rgba(163,230,53,.15)', icon:'🏆' },
  etica2:           { label:'Ética e Legislação',           period:'9º Período', pClass:'p9n', pTag:'9º Período', pColor:'#a3e635', pBg:'rgba(163,230,53,.15)', icon:'📜' },
  pesquisa2:        { label:'Iniciação à Pesquisa / TCC I', period:'9º Período', pClass:'p9n', pTag:'9º Período', pColor:'#a3e635', pBg:'rgba(163,230,53,.15)', icon:'🔬' },
  quiz9:            { label:'Quiz 9º Período',              period:'9º Período', pClass:'p9n', pTag:'9º Período', pColor:'#a3e635', pBg:'rgba(163,230,53,.15)', icon:'❓' },
};

const allSections = Object.keys(sectionMeta);
let currentSectionIndex = 0;

// Grupos de período para progresso
const periodGroups = {
  p1: ['historia','epistemologia','processos','pesquisa','etica','integrativo','quiz'],
  p2: ['neuroanatomia','desenvolvimento','personalidade','quiz2'],
  p3: ['teorias','desenvolvimento2','metodos','psicopatologia','intervencoes','quiz3'],
  p4: ['socialgeral','socialidentidade','sociallinguagem','socialinstituicoes','socialbrasil','quiz4'],
  p5: ['desenvolvimental','educacao','clinica','estagio','trabalho','quiz5'],
  p6: ['clinica2','hospitalar','infancia','trabalho2','estagio2','quiz6'],
  p7: ['psicoterapia','psicopatologia2','orgtrabalho2','comunitaria','estagio3','quiz7'],
  p8: ['clinica3','saudemental','juridica','crise','estagio4','quiz8'],
  p9: ['clinica4','psicoterapia2','estagio5','etica2','pesquisa2','quiz9'],
};
const visitedSections = new Set();

function entrarSite() {
  const entrada = document.getElementById('telaEntrada');
  entrada.style.transition = 'opacity .5s ease, transform .5s ease';
  entrada.style.opacity = '0';
  entrada.style.transform = 'scale(1.04)';
  setTimeout(() => {
    entrada.style.display = 'none';
    document.getElementById('mainContent').style.display = 'flex';
    showSection('historia');
  }, 500);
}

function toggleGroup(id) {
  document.getElementById(id).classList.toggle('collapsed');
}

function showSection(id) {
  // Esconde todas as seções
  document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = 'block';
  // Força re-trigger da animação
  el.classList.remove('section');
  void el.offsetWidth;
  el.classList.add('section');

  currentSectionIndex = allSections.indexOf(id);
  visitedSections.add(id);

  updateNavButtons(id);
  updateHeader(id);
  updateNavPips();
  updateProgress();
  scrollContentToTop();
}

function scrollContentToTop() {
  const c = document.querySelector('.content');
  if (c) c.scrollTop = 0;
}

function updateNavButtons(activeId) {
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => {
    const onclick = btn.getAttribute('onclick') || '';
    if (onclick.includes(`'${activeId}'`)) btn.classList.add('active');
  });
}

function updateHeader(id) {
  const meta = sectionMeta[id];
  if (!meta) return;
  const tag = document.getElementById('hdrPeriodTag');
  const sec = document.getElementById('hdrSection');
  const ctr = document.getElementById('hdrCounter');
  if (tag) {
    tag.textContent = meta.pTag;
    tag.style.background = meta.pBg;
    tag.style.color = meta.pColor;
  }
  if (sec) sec.textContent = meta.label;
  if (ctr) ctr.textContent = `${currentSectionIndex + 1} / ${allSections.length}`;

  // Atualiza nome no centro do footer
  const cname = document.getElementById('navCname');
  if (cname) cname.textContent = meta.label;
}

function updateNavPips() {
  const container = document.getElementById('navPips');
  if (!container) return;
  container.innerHTML = '';
  // Mostra apenas 7 pips ao redor da posição atual
  const total = allSections.length;
  const half = 3;
  let start = Math.max(0, currentSectionIndex - half);
  let end = Math.min(total - 1, start + 6);
  start = Math.max(0, end - 6);
  for (let i = start; i <= end; i++) {
    const pip = document.createElement('div');
    pip.className = 'nav-pip' + (i === currentSectionIndex ? ' active' : '');
    container.appendChild(pip);
  }
}

function updateProgress() {
  Object.entries(periodGroups).forEach(([key, sections], idx) => {
    const visited = sections.filter(s => visitedSections.has(s)).length;
    const pct = Math.round((visited / sections.length) * 100);
    const num = idx + 1;
    const barId = num === 1 ? 'progressBar' : `progressBar${num}`;
    const pctId = `pct${num}`;
    const bar = document.getElementById(barId);
    const pctEl = document.getElementById(pctId);
    if (bar) bar.style.width = pct + '%';
    if (pctEl) pctEl.textContent = pct + '%';
  });
}

function nextSection() {
  if (currentSectionIndex < allSections.length - 1) {
    showSection(allSections[currentSectionIndex + 1]);
  } else {
    showSection(allSections[0]);
  }
}

function prevSection() {
  if (currentSectionIndex > 0) {
    showSection(allSections[currentSectionIndex - 1]);
  }
}

// QUIZ 1
function calculateScore() {
  let score = 0;
  const q1 = document.querySelector('input[name="q1"]:checked');
  const q2 = document.querySelector('input[name="q2"]:checked');
  if (q1) score += parseInt(q1.value);
  if (q2) score += parseInt(q2.value);
  const el = document.getElementById('result');
  if (el) {
    el.innerHTML = `<i class="fas fa-star"></i> Você acertou ${score} de 2`;
    el.style.display = 'inline-flex';
  }
  document.getElementById('progressBar').style.width = (score / 2) * 100 + '%';
  document.getElementById('pct1').textContent = Math.round((score / 2) * 100) + '%';
}

// QUIZ 2
function resultado() {
  let score = 0;
  ['p2q1','p2q2','p2q3'].forEach(n => {
    const el = document.querySelector(`input[name="${n}"]:checked`);
    if (el) score += parseInt(el.value);
  });
  const el = document.getElementById('res');
  if (el) { el.innerHTML = `<i class="fas fa-star"></i> Você acertou ${score} de 3`; el.style.display = 'inline-flex'; }
  document.getElementById('progressBar2').style.width = (score / 3) * 100 + '%';
  document.getElementById('pct2').textContent = Math.round((score / 3) * 100) + '%';
}

// QUIZ 3
function resultado3() {
  let score = 0;
  ['p3q1','p3q2','p3q3'].forEach(n => {
    const el = document.querySelector(`input[name="${n}"]:checked`);
    if (el) score += parseInt(el.value);
  });
  const el = document.getElementById('res3');
  if (el) { el.innerHTML = `<i class="fas fa-star"></i> Você acertou ${score} de 3`; el.style.display = 'inline-flex'; }
  document.getElementById('progressBar3').style.width = (score / 3) * 100 + '%';
  document.getElementById('pct3').textContent = Math.round((score / 3) * 100) + '%';
}

// QUIZ 4
function resultado4() {
  let score = 0;
  ['p4q1','p4q2','p4q3'].forEach(n => {
    const el = document.querySelector(`input[name="${n}"]:checked`);
    if (el) score += parseInt(el.value);
  });
  const el = document.getElementById('res4');
  if (el) { el.innerHTML = `<i class="fas fa-star"></i> Você acertou ${score} de 3`; el.style.display = 'inline-flex'; }
  document.getElementById('progressBar4').style.width = (score / 3) * 100 + '%';
  document.getElementById('pct4').textContent = Math.round((score / 3) * 100) + '%';
}

// QUIZ 9
function resultado9() {
  let score = 0;
  ['p9q1','p9q2','p9q3'].forEach(n => {
    const el = document.querySelector(`input[name="${n}"]:checked`);
    if (el) score += parseInt(el.value);
  });
  const el = document.getElementById('res9');
  if (el) { el.innerHTML = `<i class="fas fa-star"></i> Você acertou ${score} de 3`; el.style.display = 'inline-flex'; }
  document.getElementById('progressBar9').style.width = (score / 3) * 100 + '%';
  document.getElementById('pct9').textContent = Math.round((score / 3) * 100) + '%';
}

// QUIZ 8
function resultado8() {
  let score = 0;
  ['p8q1','p8q2','p8q3'].forEach(n => {
    const el = document.querySelector(`input[name="${n}"]:checked`);
    if (el) score += parseInt(el.value);
  });
  const el = document.getElementById('res8');
  if (el) { el.innerHTML = `<i class="fas fa-star"></i> Você acertou ${score} de 3`; el.style.display = 'inline-flex'; }
  document.getElementById('progressBar8').style.width = (score / 3) * 100 + '%';
  document.getElementById('pct8').textContent = Math.round((score / 3) * 100) + '%';
}

// QUIZ 7
function resultado7() {
  let score = 0;
  ['p7q1','p7q2','p7q3'].forEach(n => {
    const el = document.querySelector(`input[name="${n}"]:checked`);
    if (el) score += parseInt(el.value);
  });
  const el = document.getElementById('res7');
  if (el) { el.innerHTML = `<i class="fas fa-star"></i> Você acertou ${score} de 3`; el.style.display = 'inline-flex'; }
  document.getElementById('progressBar7').style.width = (score / 3) * 100 + '%';
  document.getElementById('pct7').textContent = Math.round((score / 3) * 100) + '%';
}

// QUIZ 6
function resultado6() {
  let score = 0;
  ['p6q1','p6q2','p6q3'].forEach(n => {
    const el = document.querySelector(`input[name="${n}"]:checked`);
    if (el) score += parseInt(el.value);
  });
  const el = document.getElementById('res6');
  if (el) { el.innerHTML = `<i class="fas fa-star"></i> Você acertou ${score} de 3`; el.style.display = 'inline-flex'; }
  document.getElementById('progressBar6').style.width = (score / 3) * 100 + '%';
  document.getElementById('pct6').textContent = Math.round((score / 3) * 100) + '%';
}

// QUIZ 5
function resultado5() {
  let score = 0;
  ['p5q1','p5q2','p5q3'].forEach(n => {
    const el = document.querySelector(`input[name="${n}"]:checked`);
    if (el) score += parseInt(el.value);
  });
  const el = document.getElementById('res5');
  if (el) { el.innerHTML = `<i class="fas fa-star"></i> Você acertou ${score} de 3`; el.style.display = 'inline-flex'; }
  document.getElementById('progressBar5').style.width = (score / 3) * 100 + '%';
  document.getElementById('pct5').textContent = Math.round((score / 3) * 100) + '%';
}
