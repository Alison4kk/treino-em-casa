{
// ---------- Utilidades ----------
const D = window.DEFAULTS;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const key = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => key(new Date());
const addDays = (k, n) => { const d = parse(k); d.setDate(d.getDate() + n); return key(d); };
const monday = k => { const d = parse(k); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return key(d); };
const clone = o => JSON.parse(JSON.stringify(o));
const okColor = c => /^#[0-9a-f]{6}$/i.test(c || '') ? c : '#1d2430';
const DOW = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const DOWL = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const MON = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const COLORS = ['#f05a0e', '#2a7de1', '#0f9d8a', '#d4247a', '#7a52d1', '#1d2430'];
const XP_EX = 10, XP_WORK = 50, XP_WARM = 5, LVL = 150;
const LEVELS = ['Iniciante', 'Aquecendo', 'Em movimento', 'Constante', 'Firme', 'Forte', 'Dedicado', 'Incansável', 'Atleta da casa', 'Lenda do banco'];
const REST = 90;

const IC = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
  left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
  right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>'
};

// ---------- Estado ----------
// plans/sched = null quer dizer "usar o padrão". days[data] = registro do dia.
// Registro: { w?: id do treino escolhido (''=descanso), sets: {exId: séries feitas}, ok: [exIds concluídos],
//             warm: bool, at: hora da conclusão, cw: treino concluído, t: última alteração }
let S = { plans: null, sched: null, pt: 0, st: 0, days: {} };
const ui = { view: 'hoje', sel: today(), month: null };

const plans = () => S.plans || D.plans;
const sched = () => S.sched || D.sched;
const plan = id => plans().find(p => p.id === id) || null;
const rec = k => S.days[k];
const scheduledFor = k => plan(sched()[parse(k).getDay()]);
const workoutFor = k => { const r = rec(k); return r && 'w' in r ? plan(r.w) : scheduledFor(k); };
// Índice do par de bi-set do exercício i (bi: true liga o exercício ao seguinte), ou null.
const biWith = (w, i) => w.exercises[i]?.bi && w.exercises[i + 1] ? i + 1 : w.exercises[i - 1]?.bi ? i - 1 : null;
const img = (e, tag) => D.images[e.img]
  ? `<img src="img/${e.img}.webp" alt="${esc(D.images[e.img])}: posição inicial e final" loading="lazy">`
  : `<span class="noimg">${esc(tag || '')}</span>`;

// ---------- Pontos, sequência e conquistas ----------
function stats() {
  const t = today(), weeks = {};
  let xp = 0, total = 0, warm = 0, exs = 0;
  for (const k of Object.keys(S.days)) {
    const r = S.days[k], n = r.ok?.length || 0;
    xp += XP_EX * n + (r.at ? XP_WORK : 0) + (r.warm ? XP_WARM : 0);
    exs += n; if (r.warm) warm++;
    if (r.at) { total++; const w = (weeks[monday(k)] ||= { n: 0, ws: new Set() }); w.n++; w.ws.add(r.cw); }
  }
  const goal = Object.values(sched()).filter(id => plan(id)).length || 3;
  const cur = monday(t), thisWeek = weeks[cur]?.n || 0;
  let streak = 0, wk = thisWeek >= goal ? cur : addDays(cur, -7);
  while ((weeks[wk]?.n || 0) >= goal) { streak++; wk = addDays(wk, -7); }
  let best = 0, run = 0;
  const wks = Object.keys(weeks).sort();
  if (wks.length) for (let w = wks[0]; w <= cur; w = addDays(w, 7)) { run = (weeks[w]?.n || 0) >= goal ? run + 1 : 0; best = Math.max(best, run); }
  const ids = plans().map(p => p.id);
  const abc = ids.length > 1 && Object.values(weeks).some(w => ids.every(id => w.ws.has(id)));
  // Cada nível pede um pouco mais: 150 XP, depois 300, 450…
  let lv = 0, into = xp;
  while (into >= LVL * (lv + 1)) { into -= LVL * (lv + 1); lv++; }
  return { xp, total, warm, exs, goal, thisWeek, streak, best, abc, weeks, lv, into, span: LVL * (lv + 1), name: LEVELS[Math.min(lv, LEVELS.length - 1)] };
}
const BADGES = [
  ['1', 'Primeiro treino', 'Concluiu o primeiro treino', s => s.total >= 1],
  ['7', 'Semana completa', 'Bateu a meta de uma semana', s => s.best >= 1],
  ['ABC', 'Trinca completa', 'Fez todos os treinos na mesma semana', s => s.abc],
  ['10', 'Dez treinos', 'Concluiu 10 treinos', s => s.total >= 10],
  ['°C', 'Bem aquecido', 'Fez o aquecimento 10 vezes', s => s.warm >= 10],
  ['4', 'Mês firme', 'Bateu a meta 4 semanas seguidas', s => s.best >= 4],
  ['25', 'Vinte e cinco', 'Concluiu 25 treinos', s => s.total >= 25],
  ['50', 'Cinquentão', 'Concluiu 50 treinos', s => s.total >= 50],
  ['12', 'Trimestre de ferro', 'Bateu a meta 12 semanas seguidas', s => s.best >= 12]
];
const medal = (txt, on) => `<svg viewBox="0 0 42 42" aria-hidden="true"><path d="M11 1h8l5 13h-8z" fill="${on ? '#2a7de1' : '#9aa3b1'}"/><path d="M31 1h-8l-5 13h8z" fill="${on ? '#1b5fb5' : '#7d8694'}"/><circle cx="21" cy="27" r="14" fill="${on ? '#f05a0e' : '#b6bcc6'}"/><circle cx="21" cy="27" r="10.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6"/><text x="21" y="31.5" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="${txt.length > 2 ? 10 : 13}" fill="#fff">${esc(txt)}</text></svg>`;

// ---------- Alterações ----------
function updateDay(k, fn) {
  const before = stats(), wasDone = !!rec(k)?.at;
  const r = clone(rec(k) || {});
  r.sets ||= {};
  fn(r);
  const w = 'w' in r ? plan(r.w) : scheduledFor(k);
  for (const id in r.sets) if (!r.sets[id]) delete r.sets[id];
  r.ok = w ? w.exercises.filter(e => (r.sets[e.id] || 0) >= e.sets).map(e => e.id) : [];
  if (w && w.exercises.length && r.ok.length === w.exercises.length) { r.at ||= Date.now(); r.cw = w.id; }
  else { delete r.at; delete r.cw; }
  r.t = Date.now();
  S.days[k] = r;
  save(!!r.at !== wasDone);
  render();
  celebrate(before, stats(), k);
}
function celebrate(a, b, k) {
  if (b.total > a.total) toast(`${esc(plan(rec(k)?.cw)?.name || 'Treino')} concluído! +${XP_WORK} XP de bônus`, 'gold');
  if (b.lv > a.lv) toast(`Subiu para o nível ${b.lv + 1}: ${esc(b.name)}`, 'gold');
  BADGES.forEach(([, n, , ok]) => { if (ok(b) && !ok(a)) toast(`Nova conquista: ${esc(n)}`, 'gold'); });
}
function editPlans(fn, undoMsg) {
  const prev = { plans: S.plans, pt: S.pt };
  const ps = clone(plans());
  fn(ps);
  S.plans = ps; S.pt = Date.now();
  save(true);
  render();
  if (undoMsg) toast(esc(undoMsg), '', () => { S.plans = prev.plans; S.pt = Date.now(); save(true); render(); });
}
function setSched(m) { S.sched = m; S.st = Date.now(); save(true); render(); }

// ---------- Avisos e descanso ----------
function toast(html, cls = '', undo) {
  const el = document.createElement('div');
  el.className = 'toast ' + cls;
  el.innerHTML = `<span>${html}</span>` + (undo ? '<button type="button">Desfazer</button>' : '');
  if (undo) el.querySelector('button').onclick = () => { undo(); el.remove(); };
  $('toasts').append(el);
  setTimeout(() => el.remove(), undo ? 7000 : 4500);
}
let restEnd = 0, restTimer = 0;
function tickRest() {
  const s = Math.max(0, Math.ceil((restEnd - Date.now()) / 1000));
  $('rest-t').textContent = `${Math.floor(s / 60)}:${pad(s % 60)}`;
  if (!s) stopRest();
}
function startRest(sec) { restEnd = Date.now() + sec * 1000; $('rest').hidden = false; clearInterval(restTimer); restTimer = setInterval(tickRest, 250); tickRest(); }
function stopRest() { clearInterval(restTimer); $('rest').hidden = true; }

// ---------- Telas ----------
function dayLabel(k) {
  const d = parse(k), t = today();
  const rel = k === t ? 'Hoje' : k === addDays(t, -1) ? 'Ontem' : k === addDays(t, 1) ? 'Amanhã' : DOWL[d.getDay()][0].toUpperCase() + DOWL[d.getDay()].slice(1);
  return `${rel}, ${d.getDate()} de ${MON[d.getMonth()]}`;
}
function nextWorkout(k) {
  for (let i = 1; i <= 14; i++) { const n = addDays(k, i), w = workoutFor(n); if (w) return [n, w]; }
  return [];
}
function renderHoje() {
  const k = ui.sel, t = today(), w = workoutFor(k), r = rec(k) || {}, future = k > t;
  const chips = plans().map(p => `<button type="button" class="chip" data-act="setw" data-w="${esc(p.id)}" aria-pressed="${w?.id === p.id}">${esc(p.name)}</button>`).join('')
    + `<button type="button" class="chip" data-act="setw" data-w="" aria-pressed="${!w}">Descanso</button>`;
  const done = w ? w.exercises.filter(e => (r.sets?.[e.id] || 0) >= e.sets).length : 0, tot = w?.exercises.length || 0;
  const C = 2 * Math.PI * 52, frac = tot ? done / tot : 0;
  let h = `<div class="hero"><div>
    <p class="when">${w ? `<span class="tag" style="background:${okColor(w.color)}">${esc(w.id)}</span>` : ''}${dayLabel(k)}${k !== t ? ' · <button type="button" class="link" data-act="gotoday">voltar para hoje</button>' : ''}</p>
    <h2>${w ? esc(w.name) : 'Dia de descanso'}</h2>
    <p class="sub">${w ? esc(w.focus) : 'A recuperação acontece nos dias entre os treinos.'}</p>
    </div>
    ${w ? `<div class="ring" role="img" aria-label="${done} de ${tot} exercícios feitos"><svg viewBox="0 0 120 120"><circle class="bgc" cx="60" cy="60" r="52"/><circle class="fgc" cx="60" cy="60" r="52" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - frac)}"/></svg><div><span><b>${done}/${tot}</b><small>${r.at ? 'concluído' : 'exercícios'}</small></span></div></div>` : ''}
    <div class="pickday"><span>Treino do dia:</span>${chips}</div>
  </div>`;
  if (!w) {
    const [nk, nw] = nextWorkout(k);
    const pic = nw?.exercises.find(e => D.images[e.img]);
    h += `<div class="restday"><div><h3 style="font-size:30px">Próximo: ${nw ? esc(nw.name) : 'nenhum treino marcado'}</h3>
      ${nw ? `<p class="sub">${dayLabel(nk)} · ${nw.exercises.length} exercícios · ${esc(nw.focus)}</p>
      <p><button type="button" class="pri" data-act="setw" data-w="${esc(nw.id)}">Treinar ${esc(nw.name)} hoje</button></p>` : '<p class="sub">Escolha os dias da semana na aba Calendário.</p>'}
      <p>Durma bem e beba água. Dor muscular 1 a 2 dias depois do treino é esperada no começo e diminui em 2 a 3 semanas.</p></div>
      ${pic ? `<div class="art">${img(pic)}</div>` : ''}</div>`;
    $('v-hoje').innerHTML = h;
    return;
  }
  if (future) h += '<p class="notice">Este dia ainda não chegou. Dá para trocar o treino dele, e marcar as séries no dia.</p>';
  h += `<details class="warm"${r.warm ? '' : ' open'}><summary>
      <button type="button" class="check" role="checkbox" aria-checked="${!!r.warm}" aria-label="Aquecimento feito" data-act="warm" ${future ? 'disabled' : ''}>${IC.check}</button>
      <span class="grow">Aquecimento · 5 a 8 minutos</span><small>+${XP_WARM} XP</small></summary>
      <ol>${D.warmup.map(([a, b]) => `<li><b>${a}:</b> ${b}</li>`).join('')}</ol></details>`;
  h += '<div class="exs">' + w.exercises.map((e, i) => {
    const n = r.sets?.[e.id] || 0, ok = n >= e.sets, tag = w.id + (i + 1);
    const pair = biWith(w, i), bi = pair == null ? ''
      : `<p class="bi">Bi-set com ${esc(w.id + (pair + 1))} · ${pair > i ? 'emende no próximo, sem descanso' : 'agora descanse'}</p>`;
    return `<article class="ex${ok ? ' done' : ''}${pair == null ? '' : ' bix'}"><div class="pic">${img(e, tag)}</div><div class="body">
      <div class="head"><div class="t"><span class="code">${esc(tag)}</span><h3>${esc(e.name)}</h3></div>
      <button type="button" class="check big" role="checkbox" aria-checked="${ok}" aria-label="${esc(e.name)} feito" data-act="exdone" data-e="${esc(e.id)}" ${future ? 'disabled' : ''}>${IC.check}</button></div>
      <p class="dose" style="margin:0">${esc(e.sets)} × ${esc(e.reps)}${e.note ? ` <span>· ${esc(e.note)}</span>` : ''}</p>${bi}
      <div class="sets"><span>Séries</span>${Array.from({ length: e.sets }, (_, j) => `<button type="button" class="set" data-act="set" data-e="${esc(e.id)}" data-j="${j}" aria-pressed="${j < n}" aria-label="Série ${j + 1}" ${future ? 'disabled' : ''}>${j + 1}</button>`).join('')}</div>
      ${e.steps?.length || e.care ? `<details class="how"><summary>Como fazer</summary>${e.steps?.length ? `<ol>${e.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}${e.care ? `<p><b>Cuidado:</b> ${esc(e.care)}</p>` : ''}</details>` : ''}
    </div></article>`;
  }).join('') + '</div>';
  h += `<div class="finish">${r.at
    ? `<p style="margin:0"><b>Treino concluído.</b> +${XP_WORK} XP de bônus. Até o próximo!</p>`
    : `<button type="button" class="pri" data-act="all" ${future ? 'disabled' : ''}>Marcar treino inteiro como feito</button><span class="sub" style="margin:0">Cada exercício vale ${XP_EX} XP; o treino completo, mais ${XP_WORK}.</span>`}</div>`;
  $('v-hoje').innerHTML = h;
}

function renderCal() {
  const t = today(), m = ui.month || ui.sel.slice(0, 7) + '-01';
  const first = parse(m), y = first.getFullYear(), mo = first.getMonth();
  const firstUse = Object.keys(S.days).filter(k => S.days[k].ok?.length || S.days[k].warm).sort()[0] || t;
  let start = monday(m), cells = '';
  for (let i = 0; i < 42; i++) {
    const k = addDays(start, i), d = parse(k);
    if (i % 7 === 0 && i && d.getMonth() !== mo && d > first) break;
    const r = rec(k), w = workoutFor(k), c = okColor((r?.at ? plan(r.cw) : w)?.color);
    let mk = '', lab = '';
    if (r?.at) { mk = `<span class="mk full" style="background:${c};border-color:${c}">${esc(r.cw)}</span>`; lab = `${plan(r.cw)?.name || 'treino'} feito`; }
    else if (r?.ok?.length && w) { mk = `<span class="mk part" style="color:${c}">${esc(w.id)}</span>`; lab = `${w.name} em andamento`; }
    else if (w && k < t && k >= firstUse) { mk = `<span class="mk miss">${esc(w.id)}</span>`; lab = `${w.name} não feito`; }
    else if (w) { mk = `<span class="mk" style="color:${c}">${esc(w.id)}</span>`; lab = `${w.name} planejado`; }
    cells += `<button type="button" class="day${d.getMonth() !== mo ? ' out' : ''}${k === t ? ' today' : ''}${k === ui.sel ? ' sel' : ''}" data-act="day" data-k="${k}" aria-label="${d.getDate()} de ${MON[d.getMonth()]}${lab ? ': ' + esc(lab) : ''}"><span class="n">${d.getDate()}</span>${mk}</button>`;
  }
  const s = stats(), sc = sched();
  const order = [1, 2, 3, 4, 5, 6, 0];
  $('v-calendario').innerHTML = `
    <div class="calhead"><h2>${MON[mo]} ${y}</h2>
      <button type="button" class="icon" data-act="mon" data-n="-1" aria-label="Mês anterior">${IC.left}</button>
      <button type="button" class="ghost" data-act="mon" data-n="0">Hoje</button>
      <button type="button" class="icon" data-act="mon" data-n="1" aria-label="Próximo mês">${IC.right}</button></div>
    <div class="cal">${order.map(i => `<span class="dow">${DOW[i]}</span>`).join('')}${cells}</div>
    <div class="legend"><span><i style="background:var(--or);border-color:var(--or)"></i>Feito</span><span><i style="border-style:solid"></i>Começado</span><span><i style="border-style:dashed"></i>Planejado</span><span><i style="border-style:dashed;border-color:var(--line)"></i>Não feito</span><span>Toque num dia para abrir o treino dele.</span></div>
    <div class="block"><h3>Esta semana: ${s.thisWeek} de ${s.goal}</h3>
      <div class="weekbar">${Array.from({ length: s.goal }, (_, i) => `<i class="${i < s.thisWeek ? 'on' : ''}"></i>`).join('')}</div>
      <p class="sub">Bater a meta toda semana mantém sua sequência (agora: ${s.streak} ${s.streak === 1 ? 'semana' : 'semanas'}).</p></div>
    <div class="block"><h3>Dias de treino</h3><p class="sub">Escolha qual treino cai em cada dia da semana. A meta semanal é o número de dias com treino.</p>
      <div class="week">${order.map(i => `<label>${DOW[i]}<select id="sc-${i}" data-act="sched" data-d="${i}"><option value="">Descanso</option>${plans().map(p => `<option value="${esc(p.id)}"${sc[i] === p.id ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label>`).join('')}</div>
      <p><button type="button" class="link" data-act="schedreset">Voltar para segunda, quarta e sexta</button></p></div>`;
}

function renderTreinos() {
  const ps = plans();
  $('v-treinos').innerHTML = `<h2>Seus treinos</h2>
    <p class="sub">Edite nomes, exercícios, séries e ilustrações. As mudanças valem para os próximos treinos; o histórico fica como está.</p>
    <div class="resetbar"><p>${S.plans ? 'Você personalizou seus treinos. Resetar troca tudo pelos treinos padrão do app; o histórico e os pontos continuam.' : 'Você está usando os treinos padrão do app.'}</p>
      <button type="button" class="ghost" data-act="reset"${S.plans ? '' : ' disabled'}>Resetar treinos</button></div>
    ${ps.map((p, pi) => `<div class="plan" style="--c:${okColor(p.color)}">
      <div class="ph"><span class="tag" style="background:${okColor(p.color)}">${esc(p.id)}</span>
        <input id="pn-${esc(p.id)}" aria-label="Nome do treino" data-act="pname" data-p="${pi}" value="${esc(p.name)}" maxlength="40">
        <div class="colors">${COLORS.map(c => `<button type="button" style="background:${c}" aria-label="Cor ${c}" aria-pressed="${p.color === c}" data-act="pcolor" data-p="${pi}" data-c="${c}"></button>`).join('')}</div>
        <button type="button" class="icon" data-act="pdel" data-p="${pi}" aria-label="Excluir ${esc(p.name)}">${IC.trash}</button></div>
      <input id="pf-${esc(p.id)}" class="focus" aria-label="Foco do treino" data-act="pfocus" data-p="${pi}" value="${esc(p.focus)}" placeholder="Foco principal" maxlength="120">
      <div>${p.exercises.map((e, i) => `<div class="erow"><div class="thumb">${img(e, p.id + (i + 1))}</div>
        <div><b>${esc(p.id)}${i + 1}. ${esc(e.name)}</b><small>${esc(e.sets)} × ${esc(e.reps)}${e.note ? ' · ' + esc(e.note) : ''}</small>${biWith(p, i) != null ? `<small class="bi">Bi-set com ${esc(p.id)}${biWith(p, i) + 1}</small>` : ''}</div>
        <div class="btns"><button type="button" class="icon" data-act="mv" data-p="${pi}" data-i="${i}" data-n="-1" aria-label="Subir" ${i ? '' : 'disabled'}>${IC.up}</button>
        <button type="button" class="icon" data-act="mv" data-p="${pi}" data-i="${i}" data-n="1" aria-label="Descer" ${i < p.exercises.length - 1 ? '' : 'disabled'}>${IC.down}</button>
        <button type="button" class="icon" data-act="exedit" data-p="${pi}" data-i="${i}" aria-label="Editar ${esc(e.name)}">${IC.edit}</button>
        <button type="button" class="icon" data-act="exdel" data-p="${pi}" data-i="${i}" aria-label="Excluir ${esc(e.name)}">${IC.trash}</button></div></div>`).join('')}</div>
      <div class="addrow"><button type="button" class="ghost" data-act="exadd" data-p="${pi}">+ Adicionar exercício</button></div></div>`).join('')}
    <div class="addrow block"><button type="button" class="pri" data-act="padd">+ Novo treino</button></div>
    <div class="block"><h3>Guia do treino</h3><div class="guide">
      <section><h4>Como usar</h4><p>Faça os treinos em dias alternados, por exemplo segunda (A), quarta (B) e sexta (C). O foco é peito, bíceps, tríceps e abdômen, com um exercício de perna por treino para manter. Cada treino leva cerca de 50 minutos.</p>
        <p><b>Equipamento:</b> halteres reguláveis (até 10 kg cada), a barra que une os halteres (até cerca de 20 kg) e o banco inclinável com apoio de rosca Scott e elásticos.</p></section>
      <section><h4>Séries, descanso e carga</h4><p>3 ou 4 séries por exercício, na faixa indicada. Termine cada série sentindo que conseguiria fazer só mais 1 ou 2 repetições com boa técnica.</p>
        <p>Descanso de 60 a 90 segundos entre séries; 2 minutos depois do exercício de perna.</p>
        <p><b>Bi-set:</b> os dois exercícios de braço de cada treino são feitos em dupla. Faça uma série do primeiro, emende uma do segundo sem descanso e só então descanse. O cronômetro já segue essa ordem.</p>
        <p><b>Nas primeiras 2 semanas:</b> faça só 2 séries por exercício e use uma carga confortável.</p></section>
      <section><h4>Progressão</h4><p>Quando fizer o topo da faixa em todas as séries com boa técnica, aumente a dificuldade no treino seguinte, nesta ordem:</p>
        <ol><li><b>Aumente a carga</b> em 1 a 2 kg por halter e volte ao início da faixa.</li><li><b>Já está nos 10 kg?</b> No peito isso chega rápido: desça em 3 a 4 segundos e pause 1 segundo embaixo, ou suba para 15 a 20 repetições.</li><li><b>Faça uma 4ª série</b> nos bi-sets de braço.</li><li><b>Combine com o elástico</b> do banco para deixar o final do movimento mais pesado.</li></ol></section>
      <section><h4>Cuidados gerais</h4><ul><li>Dor articular aguda ou que piora durante o exercício é sinal para parar; cansaço muscular e queimação são normais.</li><li>Confira se os pinos ou travas dos halteres e da barra estão bem presos antes de cada exercício.</li><li>Beba água e durma bem: a recuperação acontece nos dias entre os treinos.</li><li>Se você tem alguma lesão, problema de coluna, cardíaco ou de pressão, converse com um médico antes de começar.</li></ul></section>
      <section><h4>Créditos das ilustrações</h4><p class="sub">Crucifixo, crunch, flexão, roscas martelo e concentrada, mergulho, bicicleta, supino fechado, tríceps francês, tríceps acima da cabeça e prancha lateral: <a href="https://commons.wikimedia.org/wiki/Category:Weight_training_diagrams" target="_blank" rel="noopener">Everkinetic, via Wikimedia Commons</a>, licença <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.pt-br" target="_blank" rel="noopener">CC BY-SA 3.0</a>, adaptadas com as duas posições lado a lado. Dead bug: <a href="https://workoutlabs.com" target="_blank" rel="noopener">WorkoutLabs</a>. As demais foram geradas com o Gemini.</p></section>
    </div></div>`;
}

function histRows() {
  return Object.keys(S.days).sort().reverse().filter(k => S.days[k].ok?.length || S.days[k].at || S.days[k].warm).map(k => {
    const r = S.days[k], w = plan(r.cw) || ('w' in r ? plan(r.w) : scheduledFor(k));
    return { k, Data: dayLabel(k), Treino: w?.name || '—', Exercícios: `${r.ok?.length || 0}${w ? '/' + w.exercises.length : ''}`, Situação: r.at ? 'Concluído' : 'Parcial', XP: XP_EX * (r.ok?.length || 0) + (r.at ? XP_WORK : 0) + (r.warm ? XP_WARM : 0) };
  });
}
function renderProg() {
  const s = stats(), rows = histRows(), cur = monday(today());
  const wk = Array.from({ length: 12 }, (_, i) => addDays(cur, (i - 11) * 7));
  const mx = Math.max(s.goal, ...wk.map(w => s.weeks[w]?.n || 0));
  $('v-progresso').innerHTML = `<h2>Nível ${s.lv + 1} · ${esc(s.name)}</h2>
    <p class="sub">Faltam ${s.span - s.into} XP para o nível ${s.lv + 2}.</p>
    <div class="big"><div class="hl"><b>${s.xp}</b><small>XP no total</small></div>
      <div><b>${s.total}</b><small>treinos concluídos</small></div>
      <div><b>${s.streak}</b><small>${s.streak === 1 ? 'semana seguida' : 'semanas seguidas'} na meta (recorde ${s.best})</small></div>
      <div><b>${s.exs}</b><small>exercícios feitos</small></div></div>
    <div class="block"><h3>Treinos por semana</h3><p class="sub">Últimas 12 semanas. A linha marca a meta de ${s.goal}.</p>
      <div class="wks" style="--goal:${(s.goal / mx) * 100}%">${wk.map(w => { const n = s.weeks[w]?.n || 0; return `<div title="${n} treino(s)"><span><i class="${n >= s.goal ? 'on' : ''}" style="height:${(n / mx) * 100}%"></i></span><small>${parse(w).getDate()}/${parse(w).getMonth() + 1}</small></div>`; }).join('')}</div></div>
    <div class="block"><h3>Conquistas</h3><div class="badges">${BADGES.map(([t, n, d, ok]) => { const on = ok(s); return `<div class="badge${on ? '' : ' off'}">${medal(t, on)}<div><b>${n}</b><small>${d}</small></div></div>`; }).join('')}</div></div>
    <div class="block"><h3>Histórico</h3>${rows.length ? `<div class="scroll"><table class="hist" id="hist"><thead><tr><th>Data</th><th>Treino</th><th>Exercícios</th><th>XP</th></tr></thead><tbody>
      ${rows.map(r => `<tr><td><button type="button" class="link" data-act="day" data-k="${r.k}">${r.Data}</button></td><td>${esc(r.Treino)}${r.Situação === 'Parcial' ? ' <small class="sub">(parcial)</small>' : ''}</td><td>${r.Exercícios}</td><td>${r.XP}</td></tr>`).join('')}</tbody></table></div>`
      : '<p class="notice">Nenhum treino marcado ainda. Marque as séries na aba Hoje e eles aparecem aqui.</p>'}</div>`;
}

function render() {
  const s = stats(), a = document.activeElement;
  const sig = a?.dataset?.act ? `[data-act="${a.dataset.act}"]` + ['e', 'j', 'w', 'p', 'i', 'k', 'n', 'd', 'c'].map(x => a.dataset[x] != null ? `[data-${x}="${CSS.escape(a.dataset[x])}"]` : '').join('') : null;
  $('stats').innerHTML = `<div class="lvl"><span>Nível <b>${s.lv + 1}</b> · ${esc(s.name)}</span><div class="xpbar" role="img" aria-label="${s.into} de ${s.span} XP neste nível"><i style="width:${(s.into / s.span) * 100}%"></i></div><span><b>${s.xp}</b> XP</span></div>
    <span>Sequência <b>${s.streak}</b> ${s.streak === 1 ? 'semana' : 'semanas'}</span><span>Semana <b>${s.thisWeek}/${s.goal}</b></span>`;
  for (const v of VIEWS) $('v-' + v).hidden = v !== ui.view;
  document.querySelectorAll('.tabs a').forEach(x => x.dataset.v === ui.view ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  // Não redesenha o formulário da nuvem enquanto a pessoa digita nele.
  if (!(ui.view === 'dados' && a?.closest?.('#cloud-form'))) ({ hoje: renderHoje, calendario: renderCal, treinos: renderTreinos, progresso: renderProg, dados: renderDados })[ui.view]();
  if (sig) document.querySelector(`#v-${ui.view} ${sig}`)?.focus();
}

// ---------- Editor de exercício ----------
let edit = null, pickImg = '';
function drawPick() {
  $('f-img').innerHTML = `<button type="button" data-img="" aria-pressed="${!pickImg}">Sem imagem</button>` +
    Object.entries(D.images).map(([id, n]) => `<button type="button" data-img="${id}" aria-pressed="${pickImg === id}" title="${n}"><img src="img/${id}.webp" alt="${n}"></button>`).join('');
}
function openEx(pi, i) {
  const e = i == null ? { name: '', sets: 3, reps: '10–12', note: '', img: '', steps: [], care: '' } : plans()[pi].exercises[i];
  edit = { pi, i };
  $('dlg-title').textContent = i == null ? 'Novo exercício' : 'Editar exercício';
  $('f-name').value = e.name; $('f-sets').value = e.sets; $('f-reps').value = e.reps; $('f-note').value = e.note || '';
  $('f-steps').value = (e.steps || []).join('\n'); $('f-care').value = e.care || ''; $('f-bi').checked = !!e.bi;
  pickImg = e.img || ''; drawPick();
  $('dlg').showModal();
}
$('f-img').addEventListener('click', ev => { const b = ev.target.closest('[data-img]'); if (b) { pickImg = b.dataset.img; drawPick(); } });
$('f-cancel').addEventListener('click', () => $('dlg').close());
$('ex-form').addEventListener('submit', ev => {
  ev.preventDefault();
  const { pi, i } = edit;
  const e = {
    id: i == null ? 'x' + Date.now().toString(36) : plans()[pi].exercises[i].id,
    name: $('f-name').value.trim() || 'Exercício', sets: Math.min(10, Math.max(1, parseInt($('f-sets').value, 10) || 3)),
    reps: $('f-reps').value.trim(), note: $('f-note').value.trim(), img: pickImg,
    steps: $('f-steps').value.split('\n').map(s => s.trim()).filter(Boolean), care: $('f-care').value.trim()
  };
  if ($('f-bi').checked) e.bi = true;
  editPlans(ps => { if (i == null) ps[pi].exercises.push(e); else ps[pi].exercises[i] = e; });
  $('dlg').close();
});

// ---------- Ações ----------
const go = v => { if (location.hash !== '#' + v) location.hash = v; else { ui.view = v; render(); } };
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-act]');
  if (!b || b.tagName === 'SELECT' || b.tagName === 'INPUT') return;
  const d = b.dataset, k = ui.sel;
  switch (d.act) {
    case 'set': {
      const w = workoutFor(k), ei = w?.exercises.findIndex(x => x.id === d.e) ?? -1, e = w?.exercises[ei]; if (!e) return;
      const j = +d.j; let up = false;
      updateDay(k, r => { const n = r.sets[e.id] || 0; up = j >= n; r.sets[e.id] = up ? j + 1 : j; });
      // No primeiro exercício de um bi-set não tem descanso: emenda direto no segundo.
      const goNext = biWith(w, ei) > ei && (rec(k)?.sets[w.exercises[ei + 1].id] || 0) < w.exercises[ei + 1].sets;
      if (up && !goNext && !rec(k)?.at && (rec(k)?.sets[e.id] || 0) <= e.sets) startRest(REST);
      if (rec(k)?.at) stopRest();
      break;
    }
    case 'exdone': {
      const e = workoutFor(k)?.exercises.find(x => x.id === d.e); if (!e) return;
      updateDay(k, r => { r.sets[e.id] = (r.sets[e.id] || 0) >= e.sets ? 0 : e.sets; });
      break;
    }
    case 'all': { const w = workoutFor(k); updateDay(k, r => w.exercises.forEach(e => { r.sets[e.id] = e.sets; })); stopRest(); break; }
    case 'warm': ev.preventDefault(); updateDay(k, r => { r.warm = !r.warm; }); break;
    case 'setw': updateDay(k, r => { if ((sched()[parse(k).getDay()] || '') === d.w) delete r.w; else r.w = d.w; }); break;
    case 'gotoday': ui.sel = today(); ui.month = null; render(); break;
    case 'day': ui.sel = d.k; ui.month = d.k.slice(0, 7) + '-01'; go('hoje'); scrollTo(0, 0); break;
    case 'mon': {
      if (d.n === '0') { ui.month = today().slice(0, 7) + '-01'; ui.sel = today(); }
      else { const m = parse(ui.month || ui.sel.slice(0, 7) + '-01'); m.setMonth(m.getMonth() + +d.n); ui.month = key(m); }
      render(); break;
    }
    case 'schedreset': setSched(null); break;
    case 'pcolor': editPlans(ps => { ps[+d.p].color = d.c; }); break;
    case 'pdel': { const p = plans()[+d.p]; editPlans(ps => ps.splice(+d.p, 1), `${p.name} excluído.`); break; }
    case 'padd': editPlans(ps => {
      const used = new Set(ps.map(p => p.id));
      const id = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].find(c => !used.has(c)) || 'T' + ps.length;
      ps.push({ id, name: 'Treino ' + id, color: COLORS[ps.length % COLORS.length], focus: '', exercises: [] });
    }); break;
    case 'reset': {
      const prev = S.plans; S.plans = null; S.pt = Date.now(); save(true); render();
      toast('Treinos resetados para o padrão.', '', () => { S.plans = prev; S.pt = Date.now(); save(true); render(); });
      break;
    }
    case 'mv': editPlans(ps => { const ex = ps[+d.p].exercises, i = +d.i, j = i + +d.n; [ex[i], ex[j]] = [ex[j], ex[i]]; }); break;
    case 'exdel': { const e = plans()[+d.p].exercises[+d.i]; editPlans(ps => ps[+d.p].exercises.splice(+d.i, 1), `${e.name} excluído.`); break; }
    case 'exedit': openEx(+d.p, +d.i); break;
    case 'exadd': openEx(+d.p, null); break;
  }
});
document.addEventListener('change', ev => {
  const d = ev.target.dataset || {};
  if (d.act === 'pname') editPlans(ps => { ps[+d.p].name = ev.target.value.trim() || 'Treino ' + ps[+d.p].id; });
  if (d.act === 'pfocus') editPlans(ps => { ps[+d.p].focus = ev.target.value.trim(); });
  if (d.act === 'sched') { const m = { ...sched() }; if (ev.target.value) m[d.d] = ev.target.value; else delete m[d.d]; setSched(m); }
});
$('rest-add').addEventListener('click', () => { restEnd += 30000; tickRest(); });
$('rest-skip').addEventListener('click', stopRest);
addEventListener('hashchange', () => { ui.view = route(); render(); });
const VIEWS = ['hoje', 'calendario', 'treinos', 'progresso', 'dados'];
function route() { const v = location.hash.slice(1); return VIEWS.includes(v) ? v : 'hoje'; }

// ---------- Tela "Dados": nuvem (JSONBin) e backup ----------
function renderDados() {
  const on = cloudOn(), size = JSON.stringify(record()).length, kb = (size / 1024).toFixed(1);
  const pct = Math.min(100, (size / 102400) * 100);
  $('v-dados').innerHTML = `<h2>Seus dados</h2>
    <p class="sub">Tudo fica salvo neste navegador. Conectando ao JSONBin, que é gratuito, os dados vão também para a nuvem e aparecem iguais no celular e no computador.</p>
    <div class="block"><h3>Nuvem (JSONBin)</h3><p class="sync" id="sync2" style="margin:6px 0 14px"></p>
    ${on ? `<dl class="facts">
        <div><dt>ID do bin</dt><dd><code>${esc(cfg.bin)}</code> <button type="button" class="link" data-act="copybin">Copiar</button></dd></div>
        <div><dt>Tipo de chave</dt><dd>${cfg.hdr === 'X-Master-Key' ? 'Master Key' : 'Access Key'}</dd></div>
        <div><dt>Requisições feitas por este aparelho</dt><dd>${cfg.reqs || 0} <small class="sub">(o plano grátis dá 10.000 no total, somando todos os aparelhos, uma única vez)</small></dd></div>
        <div><dt>Tamanho dos dados</dt><dd>${kb} KB de 100 KB<div class="meter"><i class="${pct > 80 ? 'warn' : ''}" style="width:${pct}%"></i></div>${pct > 80 ? '<small class="sub">Está perto do limite do plano grátis. Baixe um backup.</small>' : ''}</dd></div></dl>
      <p class="sub">Para usar em outro aparelho: abra o app nele, vá em Dados e cole a mesma chave e este ID do bin.</p>
      <div class="addrow"><button type="button" class="pri" data-act="syncnow">Sincronizar agora</button>
        <button type="button" class="ghost" data-act="disconnect">Desconectar este aparelho</button></div>`
    : `<ol class="steps">
        <li>Entre em <a href="https://jsonbin.io" target="_blank" rel="noopener">jsonbin.io</a> com sua conta do Google ou do GitHub.</li>
        <li>Em <b>API Keys</b>, crie uma <b>Access Key</b> com as permissões <b>Read</b>, <b>Update</b> e <b>Create</b>.</li>
        <li>Cole a chave abaixo. No primeiro aparelho deixe o ID do bin em branco: o app cria um bin privado e mostra o ID. Nos outros aparelhos, cole a mesma chave e esse ID.</li></ol>
      <form id="cloud-form" class="cform" autocomplete="off">
        <label>Chave<input id="sync-key" type="password" required spellcheck="false" placeholder="$2a$10$…"></label>
        <label>Tipo de chave<select id="sync-hdr"><option value="X-Access-Key">Access Key (recomendado)</option><option value="X-Master-Key">Master Key</option></select></label>
        <label>ID do bin <small>(em branco para criar um novo)</small><input id="sync-bin" spellcheck="false" pattern="[A-Za-z0-9]{10,40}" placeholder="65f1c2…"></label>
        <div><button type="submit" class="pri" id="sync-go">Conectar</button></div>
      </form>
      <p class="sub">A chave fica guardada só neste navegador e não vai para o código do site. Não conecte em computador compartilhado.</p>`}
    </div>
    <div class="block"><h3>Backup</h3>
      <p class="sub">Baixe um arquivo com seus treinos e todo o histórico. Importar junta o arquivo com o que já está aqui: em cada dia, fica a versão mais recente.</p>
      <div class="addrow"><button type="button" class="pri" data-act="export">Baixar backup</button>
        <button type="button" class="ghost" data-act="import">Importar backup</button></div></div>`;
  setSync();
}

// ---------- Salvar: navegador + JSONBin ----------
const LS = 'treino-em-casa-v1', LS_CLOUD = 'treino-em-casa-nuvem';
const API = 'https://api.jsonbin.io/v3/b';
const PUSH_EVERY = 5 * 60 * 1000; // no máximo um envio a cada 5 minutos enquanto você treina
let cfg = {}, dirty = false, busy = false, pushT = 0, lastPull = 0, state = '';

function loadLocal() {
  try { const j = JSON.parse(localStorage.getItem(LS) || 'null'); if (j) S = { plans: j.plans || null, sched: j.sched || null, pt: j.pt || 0, st: j.st || 0, days: j.days || {} }; } catch { }
  try { cfg = JSON.parse(localStorage.getItem(LS_CLOUD) || '{}') || {}; } catch { cfg = {}; }
  dirty = !!cfg.dirty;
}
function saveLocal() { try { localStorage.setItem(LS, JSON.stringify(S)); } catch { } }
function saveCfg() { try { localStorage.setItem(LS_CLOUD, JSON.stringify({ ...cfg, dirty })); } catch { } }
const cloudOn = () => !!(cfg.key && cfg.bin);
const record = () => ({ app: 'treino-em-casa', v: 1, plans: S.plans, sched: S.sched, pt: S.pt, st: S.st, days: S.days });

// urgent: envia logo (treino concluído, edição de treino); senão espera juntar mais mudanças.
function save(urgent) {
  saveLocal();
  if (!cloudOn()) return setSync();
  dirty = true; saveCfg();
  clearTimeout(pushT);
  pushT = setTimeout(push, urgent ? 1500 : Math.max(20000, PUSH_EVERY - (Date.now() - (cfg.lastPush || 0))));
  setSync();
}
// Junta o que veio de fora (nuvem ou backup) com o daqui: em cada item, vale o mais recente.
// Devolve true se o daqui tem algo mais novo que precisa subir.
function merge(R) {
  if (!R || R.app !== 'treino-em-casa') return true;
  if ((R.pt || 0) > (S.pt || 0)) { S.plans = Array.isArray(R.plans) ? R.plans : null; S.pt = R.pt; }
  if ((R.st || 0) > (S.st || 0)) { S.sched = R.sched && typeof R.sched === 'object' ? R.sched : null; S.st = R.st; }
  for (const [k, r] of Object.entries(R.days || {}))
    if (/^\d{4}-\d\d-\d\d$/.test(k) && r && typeof r === 'object' && (r.t || 0) > (S.days[k]?.t || 0)) S.days[k] = r;
  return (S.pt || 0) > (R.pt || 0) || (S.st || 0) > (R.st || 0) || Object.entries(S.days).some(([k, r]) => (r.t || 0) > (R.days?.[k]?.t || 0));
}
async function call(method, path, body, extra = {}, keepalive = false) {
  const headers = { [cfg.hdr === 'X-Master-Key' ? 'X-Master-Key' : 'X-Access-Key']: cfg.key, ...extra };
  if (body) headers['Content-Type'] = 'application/json';
  cfg.reqs = (cfg.reqs || 0) + 1; saveCfg();
  const res = await fetch(API + path, { method, headers, body: body ? JSON.stringify(body) : undefined, keepalive });
  let j = null; try { j = await res.json(); } catch { }
  if (!res.ok) throw new Error(j?.message || `erro ${res.status}`);
  return j;
}
async function put(keepalive) {
  const body = record();
  await call('PUT', '/' + encodeURIComponent(cfg.bin), body, {}, keepalive && JSON.stringify(body).length < 60000);
  dirty = false; cfg.lastPush = Date.now(); cfg.last = Date.now(); cfg.err = ''; saveCfg();
}
// Lê a nuvem, junta com o daqui e envia de volta se houver novidade deste aparelho.
async function sync() {
  if (!cloudOn() || busy) return;
  busy = true; state = 'busy'; setSync();
  try {
    const R = await call('GET', '/' + encodeURIComponent(cfg.bin) + '/latest', null, { 'X-Bin-Meta': 'false' });
    const need = merge(R);
    lastPull = Date.now(); saveLocal();
    if (need || dirty) await put(); else { cfg.last = Date.now(); cfg.err = ''; saveCfg(); }
    if (!$('dlg').open) render();
  } catch (e) { cfg.err = e.message; saveCfg(); }
  busy = false; state = ''; setSync();
}
async function push(keepalive) {
  clearTimeout(pushT);
  if (!cloudOn() || !dirty) return;
  if (busy) { pushT = setTimeout(push, 3000); return; }
  // Se faz tempo que não lê a nuvem, lê antes para não apagar mudanças feitas em outro aparelho.
  if (Date.now() - lastPull > 10 * 60 * 1000 && !keepalive) return sync();
  busy = true; state = 'busy'; setSync();
  try { await put(keepalive); } catch (e) { cfg.err = e.message; saveCfg(); }
  busy = false; state = ''; setSync();
}
async function connect(key, hdr, bin) {
  cfg = { key, hdr, bin, reqs: cfg.reqs || 0 };
  busy = true; state = 'busy'; setSync();
  try {
    if (!bin) {
      const j = await call('POST', '', record(), { 'X-Bin-Private': 'true', 'X-Bin-Name': 'treino-em-casa' });
      if (!j?.metadata?.id) throw new Error('o JSONBin não devolveu o ID do bin');
      cfg.bin = j.metadata.id; cfg.last = cfg.lastPush = lastPull = Date.now(); dirty = false;
      toast('Bin criado. Guarde o ID dele para conectar seus outros aparelhos.', 'gold');
    }
    saveCfg(); busy = false; state = '';
    if (bin) await sync();
    render();
  } catch (e) {
    busy = false; state = '';
    cfg = { reqs: cfg.reqs }; saveCfg(); render();
    toast(`Não deu para conectar: ${esc(e.message)}. Confira a chave, o tipo e as permissões.`);
  }
}
function setSync() {
  const t = cfg.last ? new Date(cfg.last).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '';
  const msg = !cloudOn() ? 'Salvo só neste navegador. Para ver em outros aparelhos, conecte a nuvem na aba Dados.'
    : state === 'busy' ? 'Sincronizando com a nuvem…'
    : cfg.err ? `Não deu para sincronizar (${cfg.err}). Está tudo guardado neste aparelho; tento de novo na próxima mudança.`
    : dirty ? 'Mudanças guardadas neste aparelho; envio para a nuvem em alguns minutos ou quando você sair do app.'
    : `Sincronizado com a nuvem${t ? ' às ' + t : ''}.`;
  for (const id of ['sync', 'sync2']) { const el = $(id); if (el) el.textContent = msg; }
}

// ---------- Ações da tela Dados ----------
document.addEventListener('submit', ev => {
  if (ev.target.id !== 'cloud-form') return;
  ev.preventDefault();
  const key = $('sync-key').value.trim(), bin = $('sync-bin').value.trim();
  if (key) connect(key, $('sync-hdr').value, bin);
});
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-act]'); if (!b) return;
  switch (b.dataset.act) {
    case 'syncnow': sync(); break;
    case 'disconnect': cfg = { reqs: cfg.reqs }; dirty = false; saveCfg(); render(); toast('Este aparelho saiu da nuvem. Os dados continuam aqui e no JSONBin.'); break;
    case 'copybin': navigator.clipboard?.writeText(cfg.bin).then(() => toast('ID do bin copiado.'), () => toast('Não deu para copiar; selecione o ID e copie.')); break;
    case 'export': {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(record(), null, 1)], { type: 'application/json' }));
      a.download = `treino-em-casa-${today()}.json`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      break;
    }
    case 'import': $('imp').click(); break;
  }
});
$('imp').addEventListener('change', async () => {
  const f = $('imp').files[0]; $('imp').value = '';
  if (!f) return;
  try {
    const R = JSON.parse(await f.text());
    if (R?.app !== 'treino-em-casa') throw new Error();
    merge(R); save(true); render(); toast('Backup importado.');
  } catch { toast('Esse arquivo não é um backup deste app.'); }
});
// Lê a nuvem ao voltar para o app; envia o que falta ao sair dele.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { if (dirty) push(true); }
  else if (Date.now() - lastPull > 2 * 60 * 1000) sync();
});

// ---------- Início ----------
loadLocal();
ui.view = route();
render();
if (cloudOn()) sync(); else setSync();
}
