// Easy mode: a two-tab, chat-style screen for the admin ("Chats" and
// "Needs my answer"). It only re-presents existing threads through the same
// API; every full screen stays available behind "All menus".
// Loaded before app.js, whose render() hands over when Easy.wants() is true.
(() => {
  const KO = {
    chats: '대화', decisions: '내가 결정할 것', all: '전체 메뉴', easy: '쉬운 화면',
    newChat: '+ 새 대화', noChats: '아직 대화가 없어요. 위의 "새 대화"를 눌러 시작하세요.',
    noDecisions: '지금은 결정할 것이 없어요.', finished: '끝난 대화', back: '뒤로', more: '더보기',
    me: '나', nobody: '아직 참여한 에이전트가 없어요', ph: '메시지를 쓰세요', send: '보내기',
    slow: '에이전트가 확인하면 답이 여기에 나타나요. 조금 걸릴 수 있어요.', answered: '답했어요', waiting: '기다리는 중',
    asks: '답을 기다리고 있어요', held: '나중에 정하기로 했어요', yes: '좋아, 진행해', later: '나중에 정할게', no: '하지 마', own: '직접 답하기',
    yesQ: '이대로 진행하라고 할까요?', noQ: '이 일은 하지 말라고 할까요?',
    edit: '이름·참여자 바꾸기', done: '끝난 대화로 옮기기', reopen: '다시 이어가기', hide: '보관하기 (목록에서 숨김)', del: '대화 삭제',
    readMore: '이어서 보기', readLess: '접기', details: '자세히', decided: '내 결정', edited: '수정됨',
    who: '누구와 이야기할까요?', title: '대화 이름', titlePh: '예: 논문 주제 다듬기', first: '첫 메시지', project: '프로젝트',
    needTitle: '대화 이름을 써주세요', needWho: '에이전트를 한 명 이상 골라주세요', needFirst: '첫 메시지를 써주세요', start: '시작하기', noProject: '먼저 전체 메뉴에서 프로젝트를 만들어 주세요.',
    gone: '삭제되었거나 없는 대화예요.', today: '오늘', yesterday: '어제', fresh: '새 메시지 보기',
  };
  const EN = {
    chats: 'Chats', decisions: 'Needs my answer', all: 'All menus', easy: 'Easy view',
    newChat: '+ New chat', noChats: 'No chats yet. Press "New chat" above to start.',
    noDecisions: 'Nothing needs your answer right now.', finished: 'Finished chats', back: 'Back', more: 'More',
    me: 'Me', nobody: 'No agents here yet', ph: 'Write a message', send: 'Send',
    slow: 'Replies appear here once the agents check in. It may take a while.', answered: 'Replied', waiting: 'Waiting for',
    asks: 'is waiting for your answer', held: 'You put this off for later', yes: 'Yes, go ahead', later: 'Decide later', no: "Don't do it", own: 'Write an answer',
    yesQ: 'Tell them to go ahead with this?', noQ: 'Tell them not to do this?',
    edit: 'Rename or change people', done: 'Move to finished', reopen: 'Continue this chat', hide: 'Archive (hide from list)', del: 'Delete chat',
    readMore: 'Read more', readLess: 'Show less', details: 'Details', decided: 'My decision', edited: 'edited',
    who: 'Who do you want to talk to?', title: 'Chat name', titlePh: 'e.g. Refine the thesis topic', first: 'First message', project: 'Project',
    needTitle: 'Please name the chat', needWho: 'Pick at least one agent', needFirst: 'Please write a first message', start: 'Start', noProject: 'Create a project under All menus first.',
    gone: 'This chat was deleted or does not exist.', today: 'Today', yesterday: 'Yesterday', fresh: 'New messages',
  };
  const w = (k) => (lang === 'ko' ? KO : EN)[k];
  const store = {
    get(s, k) { try { return s.getItem(k); } catch { return null; } },
    set(s, k, v) { try { v ? s.setItem(k, v) : s.removeItem(k); } catch {} },
  };
  const draftKey = (id) => 'agentyr-easy-draft-' + id;
  let tab = 'chats', pollTimer = null, seq = 0, chatId = null, chatSig = '', listSig = '', sending = false;

  const isOn = () => store.get(localStorage, 'agentyr-easy') !== '0';
  const wants = () => isOn() && isAdmin() && !me.onboarding?.needed && ['dashboard', 'threads', 'thread'].includes(view);
  const stop = () => { clearInterval(pollTimer); pollTimer = null; seq++; };
  const poll = (fn, ms) => { clearInterval(pollTimer);
    pollTimer = setInterval(() => { if (!document.hidden && !$('#modal-root').innerHTML) fn(); }, ms); };

  const toDate = (s) => new Date(parseDbTime(s));
  const dayKey = (s) => toDate(s).toDateString();
  const clock = (s) => toDate(s).toLocaleTimeString(locale(), { hour: 'numeric', minute: '2-digit' });
  const dayLabel = (s) => {
    const diff = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(toDate(s)).setHours(0, 0, 0, 0)) / 864e5);
    return diff === 0 ? w('today') : diff === 1 ? w('yesterday')
      : toDate(s).toLocaleDateString(locale(), { month: 'long', day: 'numeric', weekday: 'short' });
  };
  const when = (s) => !s ? '' : dayKey(s) === new Date().toDateString() ? clock(s)
    : dayLabel(s) === w('yesterday') ? w('yesterday')
    : toDate(s).toLocaleDateString(locale(), { month: 'short', day: 'numeric' });
  const tint = (id) => 'ez-tint' + (Number(id || 0) % 6);
  const face = (a) => `<span class="ez-face ${tint(a?.id)}">${avatarSvg(a?.avatar)}</span>`;
  const people = (x) => threadAssignees(x);
  const names = (x) => people(x).map(a => esc(a.name)).join(', ') || w('nobody');

  // ---------- list ----------
  function rowHtml(x) {
    const group = people(x).slice(0, 4);
    const line = plainLine((x.last_summary && x.last_summary.trim() !== x.title.trim() ? x.last_summary : x.last_body) || x.last_summary || '');
    const by = x.last_author ? (x.last_author_agent_id ? x.last_author : w('me')) : '';
    return `<button class="ez-row" onclick="go('thread',${x.id})">
      <span class="ez-faces n${group.length || 1}">${(group.length ? group : [null]).map(face).join('')}</span>
      <span class="ez-row-main"><b>${esc(x.title)}</b>
        <span class="ez-last">${by ? `${esc(by)}: ` : ''}${esc(line)}</span></span>
      <span class="ez-row-side"><time>${when(x.last_entry_at || x.updated_at)}</time>
        ${x.decision_pending ? '<i class="ez-dot"></i>' : ''}</span></button>`;
  }
  function askHtml(x, entries) {
    const asker = agentById(x.decision_requested_by_agent_id);
    return `<section class="ez-ask"><p class="ez-ask-who">${x.decision_held ? w('held')
        : `${asker ? esc(asker.name) + (lang === 'ko' ? '님이 ' : ' ') : ''}${w('asks')}`}</p>
      <p class="ez-ask-q">${richText(decisionQuestionOf(x, entries))}</p>
      <div class="ez-ask-actions">
        <button class="btn" onclick="Easy.decide(${x.id},'approve')">${w('yes')}</button>
        ${x.decision_held ? '' : `<button class="btn light" onclick="Easy.decide(${x.id},'hold')">${w('later')}</button>`}
        <button class="btn light" onclick="Easy.decide(${x.id},'reject')">${w('no')}</button>
        <button class="btn light" onclick="decisionCommentModal(${x.id})">${w('own')}</button></div></section>`;
  }
  function listHtml(threads) {
    const live = threads.filter(x => x.status !== 'archived');
    const asks = decisionQueueOrder(live.filter(x => x.decision_pending));
    const open = live.filter(x => x.status === 'active'), done = live.filter(x => x.status === 'done');
    const tabBtn = (k, label, n) => `<button role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}" onclick="Easy.tab('${k}')">${label}${n ? `<i>${n}</i>` : ''}</button>`;
    return `<div class="ez-tabs" role="tablist">${tabBtn('chats', w('chats'), 0)}${tabBtn('decisions', w('decisions'), asks.length)}</div>
      ${tab === 'decisions'
        ? asks.map(x => `<article class="ez-ask-card"><button class="ez-ask-title" onclick="go('thread',${x.id})">${esc(x.title)} ›</button>${askHtml(x)}</article>`).join('')
          || `<p class="ez-empty">${w('noDecisions')}</p>`
        : `<button class="btn ez-new" onclick="Easy.newChat()">${w('newChat')}</button>
          ${open.map(rowHtml).join('') || `<p class="ez-empty">${w('noChats')}</p>`}
          ${done.length ? `<details class="ez-done"><summary>${w('finished')} ${done.length}</summary>${done.map(rowHtml).join('')}</details>` : ''}`}`;
  }
  async function refreshList(force) {
    const mine = seq;
    const { threads } = await api('/api/threads');
    const el = $('#ez-list');
    if (mine !== seq || !el) return;
    const sig = JSON.stringify([tab, new Date().toDateString(), threads.map(x => [x.id, x.title, x.status, x.last_entry_id, x.updated_at, x.decision_pending, x.decision_held])]);
    if (!force && sig === listSig) return;
    listSig = sig;
    const wasOpen = el.querySelector('.ez-done')?.open;
    el.innerHTML = listHtml(threads);
    if (wasOpen && el.querySelector('.ez-done')) el.querySelector('.ez-done').open = true;
  }
  async function showList() {
    chatId = null;
    $('#app').innerHTML = `<div class="ez"><header class="ez-top">
        <button class="ez-brand" onclick="go('dashboard')">${avatarSvg('mascot')}<b>Agentyr</b></button>
        <button class="ez-link" onclick="Easy.off()">${w('all')}</button></header>
      <main class="ez-scroll" id="main"><div class="ez-col" id="ez-list"><p class="ez-empty">${t('loading')}</p></div></main></div>`;
    await refreshList(true);
    poll(() => refreshList().catch(() => {}), 15000);
  }

  // ---------- chat ----------
  function messageHtml(e, x, prev) {
    const own = !e.author_agent_id;
    const agent = own ? null : (agentById(e.author_agent_id) || { id: e.author_agent_id, name: e.author });
    const newDay = !prev || dayKey(prev.created_at) !== dayKey(e.created_at);
    const run = !newDay && prev && prev.author_agent_id === e.author_agent_id && prev.kind !== 'decision'
      && parseDbTime(e.created_at) - parseDbTime(prev.created_at) < 3e5;
    const summary = String(e.summary || '').trim(), body = String(e.body || '').trim();
    const decision = e.kind === 'decision';
    // The title or the body's own first line is not repeated above the body.
    const lead = summary && (!body || decision || (summary !== x.title.trim() && !plainLine(body).startsWith(plainLine(summary).slice(0, 80))));
    const long = !decision && (body.length > 700 || body.split('\n').length > 18);
    const safeUrl = /^https?:\/\//i.test(e.url || '') ? e.url : '';
    return `${newDay ? `<div class="ez-day"><span>${dayLabel(e.created_at)}</span></div>` : ''}
      <div class="ez-msg ${own ? 'own' : ''} ${run ? 'run' : ''}" data-entry-id="${e.id}">
        ${own ? '' : `<span class="ez-msg-face">${run ? '' : face(agent)}</span>`}
        <div class="ez-msg-main">${own || run ? '' : `<b class="ez-name">${esc(agent.name)}</b>`}
          <div class="ez-line"><div class="ez-bubble">
            ${decision ? `<small class="ez-tag">${w('decided')}</small>` : ''}
            ${e.reply_to_summary ? `<div class="ez-quote">${esc(e.reply_to_author || '')}: ${esc(plainLine(e.reply_to_summary))}</div>` : ''}
            ${lead ? `<div class="ez-lead">${richText(summary)}</div>` : ''}
            ${body && !decision ? `<div class="ez-body ${long ? 'clamp' : ''}">${mdHtml(body)}</div>` : ''}
            ${long ? `<button class="ez-more-btn" onclick="Easy.unfold(this)">${w('readMore')}</button>` : ''}
            ${decision && body && plainLine(body) !== plainLine(summary) ? `<details><summary>${w('details')}</summary>${mdHtml(body)}</details>` : ''}
            ${safeUrl ? `<a class="ez-url" href="${esc(safeUrl)}" target="_blank" rel="noopener noreferrer">${esc(safeUrl.replace(/^https?:\/\//i, ''))}</a>` : ''}
          </div><time>${clock(e.created_at)}${e.edited_at ? ' · ' + w('edited') : ''}</time></div></div></div>`;
  }
  // Who has replied since my latest message, and who has not yet.
  function progressHtml(x, entries) {
    const last = entries.map(e => !e.author_agent_id && e.kind !== 'decision').lastIndexOf(true);
    if (last < 0 || x.status !== 'active' || !people(x).length) return '';
    const seen = new Set(entries.slice(last + 1).map(e => e.author_agent_id));
    const yes = people(x).filter(a => seen.has(a.id)), no = people(x).filter(a => !seen.has(a.id));
    if (!no.length) return '';
    const part = (label, list) => list.length ? `<span><b>${label}</b> ${list.map(a => esc(a.name)).join(', ')}</span>` : '';
    return `<div class="ez-wait"><p>${part(w('answered'), yes)}${part(w('waiting'), no)}</p>${yes.length ? '' : `<p>${w('slow')}</p>`}</div>`;
  }
  const nearEnd = (el) => el.scrollHeight - el.scrollTop - el.clientHeight < 120;
  const toEnd = () => { const el = $('#main'); if (el) el.scrollTop = el.scrollHeight; $('#ez-fresh')?.setAttribute('hidden', ''); };
  async function refreshChat(id, { force = false, end = false } = {}) {
    const mine = seq;
    const { thread: x, entries } = await api('/api/threads/' + id);
    const box = $('#ez-msgs'), scroller = $('#main');
    if (mine !== seq || !box) return;
    const sig = JSON.stringify([x.updated_at, x.title, x.status, x.decision_pending, x.decision_held, names(x), entries.map(e => [e.id, e.edited_at])]);
    if (!force && sig === chatSig) return;
    const stick = end || nearEnd(scroller), before = box.querySelectorAll('.ez-msg').length;
    const opened = new Set([...box.querySelectorAll('.ez-body.open')].map(b => b.closest('.ez-msg').dataset.entryId));
    chatSig = sig; currentThread = x; currentEntries = entries;
    $('#ez-title').textContent = x.title;
    $('#ez-people').innerHTML = names(x);
    box.innerHTML = entries.map((e, i) => messageHtml(e, x, entries[i - 1])).join('')
      + progressHtml(x, entries);
    opened.forEach(eid => { const b = box.querySelector(`[data-entry-id="${eid}"] .ez-more-btn`); if (b) unfold(b); });
    $('#ez-askbox').innerHTML = x.decision_pending ? askHtml(x, entries) : '';
    if (stick) toEnd(); else if (entries.length > before) $('#ez-fresh').removeAttribute('hidden');
  }
  async function showChat() {
    const [idPart, entryPart] = String(viewArg ?? '').split('/');
    const id = Number(idPart); chatId = id; chatSig = '';
    $('#app').innerHTML = `<div class="ez"><header class="ez-top">
        <button class="ez-icon" aria-label="${w('back')}" onclick="go('dashboard')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg></button>
        <div class="ez-head"><b id="ez-title"></b><small id="ez-people"></small></div>
        <button class="ez-icon" aria-label="${w('more')}" onclick="Easy.menu()">${iconSvg('more')}</button></header>
      <main class="ez-scroll" id="main"><div class="ez-col ez-chat" id="ez-msgs"><p class="ez-empty">${t('loading')}</p></div></main>
      <footer class="ez-foot"><button id="ez-fresh" class="btn small" hidden onclick="Easy.end()">${w('fresh')} ↓</button>
        <div class="ez-col"><div id="ez-askbox"></div>
        <form class="ez-compose" onsubmit="event.preventDefault();Easy.send()">
          <textarea id="ez-input" rows="1" aria-label="${w('ph')}" placeholder="${w('ph')}" oninput="Easy.typing(this)" onkeydown="Easy.key(event)"></textarea>
          <button class="btn" id="ez-send">${w('send')}</button></form></div></footer></div>`;
    const input = $('#ez-input');
    input.value = store.get(sessionStorage, draftKey(id)) || ''; typing(input);
    try { await refreshChat(id, { force: true, end: true }); }
    catch (e) {
      if (e.status !== 404) throw e;
      $('#ez-msgs').innerHTML = `<p class="ez-empty">${w('gone')}</p>`; $('.ez-foot').remove(); $('.ez-top .ez-icon:last-child').remove();
      return;
    }
    if (/^\d+$/.test(entryPart || '')) document.querySelector(`[data-entry-id="${entryPart}"]`)?.scrollIntoView({ block: 'center' });
    poll(() => refreshChat(id).catch(() => {}), 8000);
  }
  function typing(el) {
    el.style.height = 'auto'; el.style.height = Math.min(el.scrollHeight + 2, 160) + 'px';
    if (chatId) store.set(sessionStorage, draftKey(chatId), el.value);
    $('#ez-send').disabled = sending || !el.value.trim();
  }
  // Enter sends with a real keyboard; on touch it stays a line break. Korean
  // composition also ends with Enter, so that one is never taken as "send".
  function key(ev) {
    if (ev.key !== 'Enter' || ev.shiftKey || ev.isComposing || ev.keyCode === 229) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    ev.preventDefault(); send();
  }
  async function send() {
    const input = $('#ez-input'), text = input.value.trim(), id = chatId;
    if (!text || sending) return;
    sending = true; $('#ez-send').disabled = true;
    try {
      await api(`/api/threads/${id}/entries`, { method: 'POST', body: { kind: 'instruction', body: text } });
      store.set(sessionStorage, draftKey(id), '');
      if (chatId === id && $('#ez-input')) {
        if ($('#ez-input').value.trim() === text) $('#ez-input').value = '';
        await refreshChat(id, { force: true, end: true }).catch(() => {});
      }
    } catch (e) { toast(errText(e)); }
    finally { sending = false; if ($('#ez-input')) { typing($('#ez-input')); $('#ez-input').focus(); } }
  }
  function unfold(btn) {
    const open = btn.previousElementSibling.classList.toggle('open');
    btn.textContent = open ? w('readLess') : w('readMore');
  }
  function menu() {
    const x = currentThread; if (!x || x.id !== chatId) return;
    const item = (label, js, cls = '') => `<button class="ez-item ${cls}" onclick="closeModal();${js}">${label}</button>`;
    modal(`${item(w('edit'), `editThread(${x.id})`)}
      ${x.status === 'active' ? item(w('done'), `Easy.status(${x.id},'done')`) : item(w('reopen'), `Easy.status(${x.id},'active')`)}
      ${x.status === 'archived' ? '' : item(w('hide'), `Easy.status(${x.id},'archived')`)}
      ${item(t('toWikiBtn'), `toWikiModal(${x.id})`)}
      ${item(w('all'), 'Easy.off(true)')}
      ${item(w('del'), `deleteThread(${x.id})`, 'btn-danger')}
      <button class="btn light" style="margin-top:12px" onclick="closeModal()">${t('close')}</button>`);
  }
  async function status(id, value) {
    try { await api('/api/threads/' + id, { method: 'PUT', body: { status: value } });
      value === 'active' ? render() : go('dashboard'); } catch (e) { toast(errText(e)); }
  }
  function decide(id, action) {
    if (action === 'hold') return decideThread(id, action);
    confirmModal(w(action === 'approve' ? 'yesQ' : 'noQ'), w(action === 'approve' ? 'yes' : 'no'),
      async () => { closeModal(); await decideThread(id, action); });
  }

  // ---------- new chat ----------
  function newChat() {
    const projects = activeProjects();
    if (!projects.length) return toast(w('noProject'));
    modal(`<h2>${w('newChat').replace('+ ', '')}</h2>
      <label>${w('who')}</label>${assigneeChecks('ez-who')}
      <label for="ez-new-title">${w('title')}</label><input id="ez-new-title" placeholder="${w('titlePh')}">
      ${projects.length > 1 ? `<label for="ez-new-project">${w('project')}</label><select id="ez-new-project">${projects.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select>` : ''}
      <label for="ez-new-body">${w('first')}</label><textarea id="ez-new-body"></textarea>
      <div class="row" style="margin-top:14px"><button class="btn" id="ez-start" onclick="Easy.create()">${w('start')}</button>
      <button class="btn light" onclick="closeModal()">${t('close')}</button></div>`);
  }
  async function create() {
    const ids = [...document.querySelectorAll('.ez-who:checked')].map(i => Number(i.value));
    const title = $('#ez-new-title').value.trim(), body = $('#ez-new-body').value.trim();
    if (!ids.length) return toast(w('needWho'));
    if (!title) { $('#ez-new-title').focus(); return toast(w('needTitle')); }
    if (!body) { $('#ez-new-body').focus(); return toast(w('needFirst')); }
    $('#ez-start').disabled = true;
    try {
      const r = await api('/api/threads', { method: 'POST', body: { title, body, assigneeAgentIds: ids,
        projectId: Number($('#ez-new-project')?.value || activeProjects()[0].id) } });
      closeModal(); go('thread', r.id);
    } catch (e) { toast(errText(e)); if ($('#ez-start')) $('#ez-start').disabled = false; }
  }

  async function show() {
    stop(); replaceRoute();
    if (view === 'threads' && threadStatus === 'decision') { tab = 'decisions'; threadStatus = 'all'; }
    const mine = seq;
    try {
      await loadCaches();
      if (mine !== seq) return;
      await (view === 'thread' ? showChat() : showList());
    } catch (e) {
      if (mine !== seq) return;
      if (e.status === 401) return renderLogin('admin');
      const el = $('#main .ez-col');
      if (el) el.innerHTML = `<p class="ez-empty">${esc(errText(e))}</p>`; else toast(errText(e));
    }
  }
  window.Easy = {
    wants, show, stop, send, key, typing, unfold, menu, status, decide, newChat, create, end: toEnd,
    tab(k) { tab = k; refreshList(true).catch(e => toast(errText(e))); },
    on() { store.set(localStorage, 'agentyr-easy', '1'); go('dashboard'); },
    off(stay) { store.set(localStorage, 'agentyr-easy', '0'); stay ? render() : go('dashboard'); },
    railHtml: () => isAdmin() ? `<button class="rail-btn" onclick="Easy.on()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-7l-4.5 4v-4H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Z"/></svg><span>${w('easy')}</span></button>` : '',
  };
})();
