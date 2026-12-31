// Easy mode: a chat-style screen for the admin ("My report", "Chats" and
// "Meetings"). The report is the newest entry starting with "[리포트]" in the
// active thread whose title starts the same way, plus decisions waiting. It only re-presents existing threads and meetings
// through the same API; every full screen stays available behind "All menus".
// Loaded before app.js, whose render() hands over when Easy.wants() is true.
(() => {
  const KO = {
    chats: '대화', decisions: '내 리포트', toDecide: '지금 결정할 것', noReport: '아직 리포트가 없어요. 도착하면 여기에 나타나요.', oldReports: '지난 리포트', replyReport: '리포트에 답하기', all: '전체 메뉴', easy: '쉬운 화면',
    newChat: '+ 새 대화', noChats: '아직 대화가 없어요. 위의 "새 대화"를 눌러 시작하세요.',
    finished: '끝난 대화', back: '뒤로', more: '더보기',
    gemAdd: '제미나이 연결하기', gemTitle: '제미나이 연결하기', gem1: '구글에서 열쇠(API 키) 만들기', gem2: '만든 열쇠를 여기에 붙여넣기', gemGo: '연결하기', gemWait: '확인하고 있어요. 1분쯤 걸릴 수 있어요.', gemOk: '제미나이를 연결했어요. 첫 결과가 곧 올라와요.', gemSafe: '열쇠는 이 사이트 안에만 저장되고 다시 보이지 않아요. 채팅창에는 붙여넣지 마세요.', gemBad: '제미나이에 문제가 있어요',
    gemErr: { key: '열쇠가 맞지 않아요. 다시 복사해 주세요.', quota: '무료 사용량을 넘었거나, 구글 검색을 쓰려면 결제 등록이 필요해요.', denied: '구글이 이 열쇠로는 허락하지 않았어요.', network: '구글에 연결하지 못했어요. 잠시 뒤에 다시 해주세요.', sources: '출처가 있는 것을 찾지 못했어요. 다음에 다시 찾을게요.', chat: '"찾기" 대화가 없어요.', search: '열쇠는 맞아요. 그런데 이 열쇠로는 구글 검색을 쓸 수 없대요.', api: '구글 쪽에서 오류가 났어요.' },
    brought: '오늘 가져왔어요', noFind: '아직 안 가져왔어요', openFind: '자세히 보기', finds: '새로 찾은 것', oldFinds: '확인한 것', seen: '확인', seenDone: '확인 완료', allSeen: '모두 확인했어요. 다음 것이 오면 여기에 나타나요.', nextPlease: '확인했어요. 다음에는 새로운 것을 하나 찾아 주세요.', askedNext: '에게 다음 것을 부탁했어요', calledTo: '에게 알렸어요', me: '나', nobody: '아직 참여한 에이전트가 없어요', ph: '메시지를 쓰세요', send: '보내기',
    slow: '에이전트가 확인하면 답이 여기에 나타나요. 조금 걸릴 수 있어요.', answered: '답했어요', waiting: '기다리는 중',
    asks: '답을 기다리고 있어요', held: '나중에 정하기로 했어요', yes: '좋아, 진행해', later: '나중에 정할게', no: '하지 마', own: '직접 답하기',
    yesQ: '이대로 진행하라고 할까요?', noQ: '이 일은 하지 말라고 할까요?',
    edit: '이름·참여자 바꾸기', done: '끝난 대화로 옮기기', reopen: '다시 이어가기', hide: '보관하기 (목록에서 숨김)', del: '대화 삭제',
    readMore: '이어서 보기', readLess: '접기', details: '자세히', decided: '내 결정', edited: '수정됨',
    who: '누구와 이야기할까요?', title: '대화 이름', titlePh: '예: 논문 주제 다듬기', first: '첫 메시지', project: '프로젝트',
    needTitle: '대화 이름을 써주세요', needWho: '에이전트를 한 명 이상 골라주세요', needFirst: '첫 메시지를 써주세요', start: '시작하기', noProject: '먼저 전체 메뉴에서 프로젝트를 만들어 주세요.',
    gone: '삭제되었거나 없는 대화예요.',
    meets: '회의', newMeet: '+ 새 회의', noMeets: '아직 회의가 없어요. 위의 "새 회의"를 눌러 시작하세요.', endedMeets: '끝난 회의',
    live: '진행 중', scheduled: '예정', ended: '끝남', online: '접속 중', nobodyOn: '지금 접속한 에이전트가 없어요', topic: '회의 주제',
    comeIn: '각 에이전트 앱에서 "Agentyr 회의실에 들어와"라고 말하면 빨리 와요.', noTalk: '아직 나눈 이야기가 없어요. 첫마디를 써보세요.', over: '끝난 회의예요. 대화는 회의록으로 남아 있어요.',
    peopleOf: '참석자 보기', here: '접속 중', away: '나감', notYet: '아직 안 들어옴', decisionsOf: '결정 모아보기', noDecided: '아직 정한 것이 없어요.', write: '결정 적기', what: '무엇을 정했나요?', why: '설명 (안 써도 돼요)', linkTo: '관련된 대화 (안 골라도 돼요)', none: '없음', save: '저장',
    minutes: '회의록 보기', endMeet: '회의 끝내기', oldRoom: '예전 회의실 화면', meetTitle: '회의 이름', meetTitlePh: '예: 워크숍 대상 정하기', meetTopic: '무엇을 정하고 싶나요?', meetTopicPh: '예: 세 가지 중 하나를 고르고, 이유와 반대 의견을 말해줘.', whoMeet: '누가 참석하나요?', timeOf: '시간 정하기 (안 정하면 지금 시작)', needMeetTitle: '회의 이름을 써주세요', needTopic: '무엇을 정할지 써주세요', needWhat: '정한 내용을 써주세요', today: '오늘', yesterday: '어제', fresh: '새 메시지 보기',
  };
  const EN = {
    chats: 'Chats', decisions: 'My report', toDecide: 'To decide now', noReport: 'No report yet. It will appear here.', oldReports: 'Earlier reports', replyReport: 'Reply to the report', all: 'All menus', easy: 'Easy view',
    newChat: '+ New chat', noChats: 'No chats yet. Press "New chat" above to start.',
    finished: 'Finished chats', back: 'Back', more: 'More',
    me: 'Me', nobody: 'No agents here yet', ph: 'Write a message', send: 'Send',
    gemAdd: 'Connect Gemini', gemTitle: 'Connect Gemini', gem1: 'Create a key (API key) at Google', gem2: 'Paste the key here', gemGo: 'Connect', gemWait: 'Checking. This can take a minute.', gemOk: 'Gemini is connected. Its first find is on the way.', gemSafe: 'The key is stored only on this site and never shown again. Do not paste it into a chat.', gemBad: 'Gemini has a problem',
    gemErr: { key: 'That key does not work. Please copy it again.', quota: 'The free quota is used up, or Google Search needs billing turned on.', denied: 'Google refused this key.', network: 'Could not reach Google. Try again shortly.', sources: 'Found nothing with a source. It will try again.', chat: 'There is no "찾기" chat.', search: 'The key works, but it is not allowed to use Google Search.', api: 'Google returned an error.' },
    brought: 'Delivered today', noFind: 'Nothing yet today', openFind: 'Show details', finds: 'New finds', oldFinds: 'Checked', seen: 'Check', seenDone: 'Checked', allSeen: 'All checked. The next find will appear here.', nextPlease: 'Checked. Please bring one new find next time.', askedNext: ' was asked for the next one', calledTo: ' notified',
    slow: 'Replies appear here once the agents check in. It may take a while.', answered: 'Replied', waiting: 'Waiting for',
    asks: 'is waiting for your answer', held: 'You put this off for later', yes: 'Yes, go ahead', later: 'Decide later', no: "Don't do it", own: 'Write an answer',
    yesQ: 'Tell them to go ahead with this?', noQ: 'Tell them not to do this?',
    edit: 'Rename or change people', done: 'Move to finished', reopen: 'Continue this chat', hide: 'Archive (hide from list)', del: 'Delete chat',
    readMore: 'Read more', readLess: 'Show less', details: 'Details', decided: 'My decision', edited: 'edited',
    who: 'Who do you want to talk to?', title: 'Chat name', titlePh: 'e.g. Refine the thesis topic', first: 'First message', project: 'Project',
    needTitle: 'Please name the chat', needWho: 'Pick at least one agent', needFirst: 'Please write a first message', start: 'Start', noProject: 'Create a project under All menus first.',
    gone: 'This chat was deleted or does not exist.',
    meets: 'Meetings', newMeet: '+ New meeting', noMeets: 'No meetings yet. Press "New meeting" above to start.', endedMeets: 'Finished meetings',
    live: 'Live', scheduled: 'Scheduled', ended: 'Ended', online: 'Online', nobodyOn: 'No agents are connected right now', topic: 'Topic',
    comeIn: 'Tell each agent in its own app to join the Agentyr meeting room.', noTalk: 'Nothing said yet. Write the first message.', over: 'This meeting has ended. The chat is kept as the minutes.',
    peopleOf: 'People', here: 'Online', away: 'Left', notYet: 'Not joined yet', decisionsOf: 'All decisions', noDecided: 'Nothing decided yet.', write: 'Record a decision', what: 'What was decided?', why: 'Details (optional)', linkTo: 'Related chat (optional)', none: 'None', save: 'Save',
    minutes: 'View minutes', endMeet: 'End meeting', oldRoom: 'Previous meeting screen', meetTitle: 'Meeting name', meetTitlePh: 'e.g. Pick the workshop audience', meetTopic: 'What do you want to settle?', meetTopicPh: 'e.g. Pick one of three, with reasons and objections.', whoMeet: 'Who takes part?', timeOf: 'Set a time (starts now if unset)', needMeetTitle: 'Please name the meeting', needTopic: 'Please write what to settle', needWhat: 'Please write what was decided', today: 'Today', yesterday: 'Yesterday', fresh: 'New messages',
  };
  const w = (k) => (lang === 'ko' ? KO : EN)[k];
  const store = {
    get(s, k) { try { return s.getItem(k); } catch { return null; } },
    set(s, k, v) { try { v ? s.setItem(k, v) : s.removeItem(k); } catch {} },
  };
  const draftKey = (id) => 'agentyr-easy-draft-' + id;
  let tab = 'decisions', pollTimer = null, stream = null, seq = 0, chatId = null, room = null, chatSig = '', listSig = '', sending = false;

  const isOn = () => store.get(localStorage, 'agentyr-easy') !== '0';
  // Meetings open as a chat even when the rest runs on the full screens;
  // "Previous meeting screen" is the way back.
  const meetOn = () => store.get(localStorage, 'agentyr-easy-meet') !== '0';
  const wants = () => isAdmin() && !me.onboarding?.needed
    && (['meetings', 'meeting'].includes(view) ? meetOn() : isOn() && ['dashboard', 'threads', 'thread'].includes(view));
  const stop = () => { clearInterval(pollTimer); pollTimer = null; stream?.close(); stream = null; seq++; };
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
  const byTime = (m) => m.lastMessage?.createdAt || m.meeting_at;
  function meetRowHtml(m) {
    const group = m.attendees.slice(0, 4), last = m.lastMessage;
    return `<button class="ez-row" onclick="go('meeting',${m.id})">
      <span class="ez-faces n${group.length || 1}">${(group.length ? group : [null]).map(face).join('')}</span>
      <span class="ez-row-main"><b>${esc(m.title)}</b>
        <span class="ez-last">${last ? `${esc(last.author)}: ${esc(plainLine(last.summary || last.body))}` : esc(plainLine(m.topic || ''))}</span></span>
      <span class="ez-row-side"><time>${when(byTime(m))}</time>${m.state === 'ended' ? '' : `<i class="ez-state ${m.state}">${w(m.state)}</i>`}</span></button>`;
  }
  function meetListHtml(meetings) {
    const open = meetings.filter(m => m.state !== 'ended'), ended = meetings.filter(m => m.state === 'ended');
    return `<button class="btn ez-new" onclick="Easy.newMeet()">${w('newMeet')}</button>
      ${open.map(meetRowHtml).join('') || `<p class="ez-empty">${w('noMeets')}</p>`}
      ${ended.length ? `<details class="ez-done" ${open.length ? '' : 'open'}><summary>${w('endedMeets')} ${ended.length}</summary>${ended.map(meetRowHtml).join('')}</details>` : ''}`;
  }
  const TAG = /^\s*\[(?:리포트|report)\]\s*/i;
  const isReport = (x) => TAG.test(x.title);
  // Everyone taking part in a "find things" chat brings one thing a day. A
  // post marked "[발견] name" is the find; without a mark, the agent's latest
  // post with a link that day stands in, so nobody has to dig through a chat.
  const FIND = /^\s*\[(?:발견|find)\]\s*/i;
  const marked = (e) => FIND.test(e.body || e.summary || '');
  function findsIn({ thread, entries }) {
    const team = new Set(people(thread).map(a => a.id)), picked = new Map();
    for (const e of entries) {
      if (!e.author_agent_id || !(marked(e) || (team.has(e.author_agent_id) && /https?:\/\//.test(e.body || '')))) continue;
      const k = marked(e) ? 'm' + e.id : e.author_agent_id + dayKey(e.created_at);
      picked.set(k, { ...e, thread_id: thread.id });
    }
    const list = [...picked.values()];
    return list.filter(e => marked(e) || !list.some(o => marked(o) && o.author_agent_id === e.author_agent_id && dayKey(o.created_at) === dayKey(e.created_at)));
  }
  // Checking a find files it away and asks its author for the next one; the
  // request goes out once even if the box is toggled again.
  async function seen(tid, eid, box) {
    box.disabled = true;
    try {
      const { entries } = await api('/api/threads/' + tid);
      const e = entries.find(x => x.id === eid), asked = entries.some(x => x.reply_to_entry_id === eid && !x.author_agent_id);
      await api(`/api/threads/${tid}/entries/${eid}/complete`, { method: 'POST',
        body: box.checked ? { completed: true, ...(asked ? {} : { comment: w('nextPlease') }) } : { completed: false } });
      if (box.checked) toast(asked ? w('seenDone') : (e?.author || '') + w('askedNext'));
      listSig = ''; await refreshList();
    } catch (err) { box.checked = !box.checked; toast(errText(err)); }
    finally { box.disabled = false; }
  }
  async function gemini() {
    const key = $('#ez-gem-key').value.trim(), say = $('#ez-gem-say'), go = $('#ez-gem-go');
    if (!key) return $('#ez-gem-key').focus();
    go.disabled = true; say.textContent = w('gemWait');
    try { await api('/api/gemini', { method: 'POST', body: { key } }); closeModal(); toast(w('gemOk')); listSig = ''; await loadCaches(); await refreshList(); }
    catch (e) {
      const code = e.data?.code || e.code;
      say.textContent = w('gemErr')[code] || w('gemErr').api; go.disabled = false;
      if (code !== 'key' && e.message) { const d = document.createElement('details'); d.innerHTML = `<summary>${w('details')}</summary><small>${esc(e.message)}</small>`; say.append(d); d.open = true; }
    }
  }
  const geminiForm = () => modal(`<h2>${w('gemTitle')}</h2>
    <p><b>1.</b> <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">${w('gem1')} ›</a></p>
    <label for="ez-gem-key"><b>2.</b> ${w('gem2')}</label><input id="ez-gem-key" type="password" autocomplete="off" spellcheck="false">
    <p class="muted">${w('gemSafe')}</p><p id="ez-gem-say" role="status"></p>
    <div class="row"><button class="btn" id="ez-gem-go" onclick="Easy.gemini()">${w('gemGo')}</button><button class="btn light" onclick="closeModal()">${t('close')}</button></div>`);
  function watchHtml(hunts, finds, gem) {
    const today = new Date().toDateString(), team = new Map();
    hunts.forEach(h => people(h.thread).forEach(a => team.set(a.id, a)));
    const came = new Set(finds.filter(e => dayKey(e.created_at) === today).map(e => e.author_agent_id));
    const all = [...team.values()], part = (cls, label, list) => list.length ? `<p class="${cls}"><b>${label}</b> ${list.map(a => esc(a.name)).join(', ')}</p>` : '';
    return all.length ? `<section class="ez-watch">${part('yes', w('brought'), all.filter(a => came.has(a.id)))}${part('no', w('noFind'), all.filter(a => !came.has(a.id)))}
      ${!gem ? '' : !gem.connected ? `<button class="ez-gem-add" onclick="Easy.geminiForm()">+ ${w('gemAdd')}</button>`
        : gem.lastError ? `<p class="no"><b>${w('gemBad')}</b> ${w('gemErr')[gem.lastError] || w('gemErr').api}</p>` : ''}</section>` : '';
  }
  function findsHtml(finds) {
    if (!finds.length) return '';
    const fresh = finds.filter(e => !e.completed_at).slice(0, 20), old = finds.filter(e => e.completed_at).slice(0, 30);
    const card = (e) => {
      const lines = String(e.body || e.summary).trim().split('\n'), own = marked(e);
      const title = plainLine(own ? lines[0].replace(FIND, '') : e.summary || lines[0]) || e.author;
      const text = own || !e.summary ? lines.slice(1).join('\n').trim() : lines.join('\n');
      return `<article class="ez-find" data-find="${e.id}"><h3>${esc(title)}</h3>${text.length > 500 ? `<details><summary>${w('openFind')}</summary>${mdHtml(text)}</details>` : mdHtml(text)}
        <button class="ez-find-by" onclick="go('thread','${e.thread_id}/${e.id}')">${esc(e.author)} · ${when(e.created_at)} ›</button>
        <label class="ez-seen"><input type="checkbox" ${e.completed_at ? 'checked' : ''} onchange="Easy.seen(${e.thread_id},${e.id},this)"> ${w(e.completed_at ? 'seenDone' : 'seen')}</label></article>`;
    };
    return `<section class="ez-finds"><h2>${w('finds')} ${fresh.length || ''}</h2>${fresh.map(card).join('') || `<p class="ez-empty">${w('allSeen')}</p>`}
      ${old.length ? `<details class="ez-done"><summary>${w('oldFinds')} ${old.length}</summary>${old.map(card).join('')}</details>` : ''}</section>`;
  }
  function reportHtml(thread, entries, asks, finds, hunts, gem) {
    const reports = entries.filter(e => TAG.test(e.body || e.summary || '')).reverse();
    const one = (e) => {
      const lines = String(e.body || e.summary).trim().split('\n');
      return { title: lines[0].replace(TAG, '').trim() || dayLabel(e.created_at), body: lines.slice(1).join('\n').trim() };
    };
    const top = reports[0] && one(reports[0]);
    return `${asks.length ? `<section class="ez-now"><h2>${w('toDecide')}</h2>${asks.map(x => `<article class="ez-ask-card"><button class="ez-ask-title" onclick="go('thread',${x.id})">${esc(x.title)} ›</button>${askHtml(x)}</article>`).join('')}</section>` : ''}
      ${watchHtml(hunts, finds, gem)}${findsHtml(finds)}
      ${top ? `<article class="ez-report"><header><h1>${esc(top.title)}</h1><small>${esc(reports[0].author_agent_id ? reports[0].author : w('me'))} · ${dayLabel(reports[0].created_at)} ${clock(reports[0].created_at)}</small></header>
        ${mdHtml(top.body)}
        <button class="btn" onclick="go('thread',${thread.id})">${w('replyReport')}</button></article>`
        : `<p class="ez-empty">${w('noReport')}</p>`}
      ${reports.length > 1 ? `<details class="ez-done"><summary>${w('oldReports')} ${reports.length - 1}</summary>${reports.slice(1, 15).map(e => { const o = one(e);
        return `<details class="ez-old"><summary>${esc(o.title)}</summary><div class="ez-report">${mdHtml(o.body)}</div></details>`; }).join('')}</details>` : ''}`;
  }
  function listHtml(threads, meetings, report, finds, hunts, gem) {
    const live = threads.filter(x => x.status !== 'archived' && !isReport(x));
    const asks = decisionQueueOrder(live.filter(x => x.decision_pending));
    const open = live.filter(x => x.status === 'active'), done = live.filter(x => x.status === 'done');
    const tabBtn = (k, label, n) => `<button role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}" onclick="Easy.tab('${k}')">${label}${n ? `<i>${n}</i>` : ''}</button>`;
    return `<div class="ez-tabs" role="tablist">${tabBtn('decisions', w('decisions'), asks.length)}${tabBtn('chats', w('chats'), 0)}${tabBtn('meets', w('meets'), 0)}</div>
      ${tab === 'meets' ? meetListHtml(meetings) : tab === 'decisions'
        ? reportHtml(report?.thread, report?.entries || [], asks, finds, hunts, gem)
        : `<button class="btn ez-new" onclick="Easy.newChat()">${w('newChat')}</button>
          ${open.map(rowHtml).join('') || `<p class="ez-empty">${w('noChats')}</p>`}
          ${done.length ? `<details class="ez-done"><summary>${w('finished')} ${done.length}</summary>${done.map(rowHtml).join('')}</details>` : ''}`}`;
  }
  async function refreshList(force) {
    const mine = seq;
    const [{ threads }, { meetings }] = await Promise.all([api('/api/threads'), tab === 'meets' ? api('/api/meetings') : { meetings: [] }]);
    const book = tab === 'decisions' && threads.find(x => isReport(x) && x.status === 'active');
    const report = book ? await api('/api/threads/' + book.id) : null;
    // Only chats named for it are read; opening every chat would be heavy.
    const huntRows = tab === 'decisions' ? threads.filter(x => x.status === 'active' && /^\s*[^[\s].*(?:찾기|발견)|^\s*[^[\s].*finds?\b/i.test(x.title)).slice(0, 3) : [];
    const hunts = await Promise.all(huntRows.map(x => api('/api/threads/' + x.id)));
    const gem = tab === 'decisions' ? await api('/api/gemini').catch(() => null) : null;
    const finds = hunts.flatMap(findsIn).sort((a, b) => b.id - a.id);
    const el = $('#ez-list');
    if (mine !== seq || !el) return;
    const sig = JSON.stringify([tab, gem, report?.entries.map(e => [e.id, e.edited_at]), finds.map(e => [e.id, e.edited_at, e.completed_at]), new Date().toDateString(), threads.map(x => [x.id, x.title, x.status, x.last_entry_id, x.updated_at, x.decision_pending, x.decision_held]),
      meetings.map(m => [m.id, m.title, m.state, m.messageCount, m.attendees.length])]);
    if (!force && sig === listSig) return;
    listSig = sig;
    const wasOpen = el.querySelector(':scope > .ez-done')?.open, findsOpen = el.querySelector('.ez-finds > .ez-done')?.open,
      openCards = [...el.querySelectorAll('.ez-find details[open]')].map(d => d.closest('.ez-find').dataset.find);
    el.innerHTML = listHtml(threads, meetings, report, finds, hunts, gem);
    const put = (q, v) => { if (v !== undefined && !force && el.querySelector(q)) el.querySelector(q).open = v; };
    openCards.forEach(id => { const d = el.querySelector(`[data-find="${id}"] details`); if (d && !force) d.open = true; });
    put(':scope > .ez-done', wasOpen); put('.ez-finds > .ez-done', findsOpen);
  }
  async function showList() {
    chatId = null; room = null;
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
          <div class="ez-line"><div class="ez-bubble ${own ? '' : tint(agent.id)}">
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
  function progressHtml(list, entries) {
    const last = entries.map(e => !e.author_agent_id && e.kind !== 'decision').lastIndexOf(true);
    if (last < 0 || !list.length) return '';
    const seen = new Set(entries.slice(last + 1).map(e => e.author_agent_id));
    const yes = list.filter(a => seen.has(a.id)), no = list.filter(a => !seen.has(a.id));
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
      + (x.status === 'active' ? progressHtml(people(x), entries) : '');
    opened.forEach(eid => { const b = box.querySelector(`[data-entry-id="${eid}"] .ez-more-btn`); if (b) unfold(b); });
    $('#ez-askbox').innerHTML = x.decision_pending ? askHtml(x, entries) : '';
    if (stick) toEnd(); else if (entries.length > before) $('#ez-fresh').removeAttribute('hidden');
  }
  function openRoom(kind, id, back, more) {
    room = { kind, id }; chatId = kind === 'thread' ? id : 'm' + id; chatSig = '';
    $('#app').innerHTML = `<div class="ez"><header class="ez-top">
        <button class="ez-icon" aria-label="${w('back')}" onclick="${back}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg></button>
        <div class="ez-head"><b id="ez-title"></b><small id="ez-people"></small></div>
        <button class="ez-icon" aria-label="${w('more')}" onclick="${more}">${iconSvg('more')}</button></header>
      <div id="ez-topic"></div>
      <main class="ez-scroll" id="main"><div class="ez-col ez-chat" id="ez-msgs"><p class="ez-empty">${t('loading')}</p></div></main>
      <footer class="ez-foot"><button id="ez-fresh" class="btn small" hidden onclick="Easy.end()">${w('fresh')} ↓</button>
        <div class="ez-col"><div id="ez-askbox"></div>
        <form class="ez-compose" onsubmit="event.preventDefault();Easy.send()">
          <textarea id="ez-input" rows="1" aria-label="${w('ph')}" placeholder="${w('ph')}" oninput="Easy.typing(this)" onkeydown="Easy.key(event)"></textarea>
          <button class="btn" id="ez-send">${w('send')}</button></form></div></footer></div>`;
    const input = $('#ez-input');
    input.value = store.get(sessionStorage, draftKey(chatId)) || ''; typing(input);
  }
  async function showChat() {
    const [idPart, entryPart] = String(viewArg ?? '').split('/');
    const id = Number(idPart);
    openRoom('thread', id, "go('dashboard')", 'Easy.menu()');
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
    const input = $('#ez-input'), text = input.value.trim(), id = chatId, to = room;
    if (!text || sending) return;
    sending = true; $('#ez-send').disabled = true;
    try {
      if (to.kind === 'meeting') await api(`/api/meetings/${to.id}/messages`, { method: 'POST', body: { body: text,
        clientMsgId: Date.now() + '-' + Math.random().toString(36).slice(2) } });
      else {
        const { called } = await api(`/api/threads/${id}/entries`, { method: 'POST', body: { kind: 'instruction', body: text } });
        if (called?.length) toast(called.join(', ') + w('calledTo'));
      }
      store.set(sessionStorage, draftKey(id), '');
      if (chatId === id && $('#ez-input')) {
        if ($('#ez-input').value.trim() === text) $('#ez-input').value = '';
        await (to.kind === 'meeting' ? refreshMeet : refreshChat)(to.id, { force: true, end: true }).catch(() => {});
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

  // ---------- meeting room ----------
  let meet = null;
  const asEntry = (x) => ({ id: x.id, author_agent_id: x.authorAgentId, author: x.author, kind: x.kind,
    summary: x.summary, body: x.body, created_at: x.createdAt });
  const presence = (p) => w(p === 'online' ? 'here' : p === 'left' ? 'away' : 'notYet');
  async function refreshMeet(id, { force = false, end = false } = {}) {
    const mine = seq, detail = await api('/api/meetings/' + id);
    const box = $('#ez-msgs'), scroller = $('#main');
    if (mine !== seq || !box) return;
    const m = detail.meeting, live = m.state !== 'ended';
    const entries = [...new Map(detail.messages.map(x => [x.id, x])).values()].map(asEntry);
    const on = m.attendees.filter(a => a.presence === 'online');
    meet = detail;
    const sig = JSON.stringify([m.title, m.topic, m.state, on.map(a => a.id), entries.map(e => e.id)]);
    if (!force && sig === chatSig) return;
    const first = !chatSig, stick = end || nearEnd(scroller), before = box.querySelectorAll('.ez-msg').length;
    const opened = new Set([...box.querySelectorAll('.ez-body.open')].map(b => b.closest('.ez-msg').dataset.entryId));
    chatSig = sig;
    $('#ez-title').textContent = m.title;
    $('#ez-people').innerHTML = `<i class="ez-state ${m.state}">${w(m.state)}</i> ${!live ? m.attendees.map(a => esc(a.name)).join(', ')
      : on.length ? `${w('online')} ${on.map(a => esc(a.name)).join(', ')}` : w('nobodyOn')}`;
    if (first && m.topic) $('#ez-topic').innerHTML = `<details class="ez-topic" ${entries.length ? '' : 'open'}><summary><b>${w('topic')}</b> <span>${esc(plainLine(m.topic))}</span></summary><div class="ez-topic-body">${mdHtml(m.topic)}</div></details>`;
    box.innerHTML = (entries.map((e, i) => messageHtml(e, { title: '' }, entries[i - 1])).join('') || `<p class="ez-empty">${w('noTalk')}</p>`)
      + (!live ? `<p class="ez-wait">${w('over')}</p>` : progressHtml(m.attendees, entries)
        + (on.length || !m.attendees.length ? '' : `<div class="ez-wait"><p>${w('comeIn')}</p></div>`));
    opened.forEach(eid => { const b = box.querySelector(`[data-entry-id="${eid}"] .ez-more-btn`); if (b) unfold(b); });
    $('.ez-foot').hidden = !detail.canChat;
    if (stick) toEnd(); else if (entries.length > before) $('#ez-fresh').removeAttribute('hidden');
  }
  async function showMeet() {
    const id = Number(String(viewArg ?? '').split('/')[0]), mine = seq;
    meet = null;
    openRoom('meeting', id, "go('meetings')", 'Easy.meetMenu()');
    try { await refreshMeet(id, { force: true, end: true }); }
    catch (e) {
      if (e.status !== 404) throw e;
      $('#ez-msgs').innerHTML = `<p class="ez-empty">${w('gone')}</p>`; $('.ez-foot').remove(); $('.ez-top .ez-icon:last-child').remove();
      return;
    }
    if (mine !== seq || meet?.meeting.state === 'ended') return;
    // The stream brings messages at once and keeps "connected" alive; the
    // poll covers a dropped stream and refreshes who is online.
    pollTimer = setInterval(() => refreshMeet(id).catch(() => {}), 10000);
    stream = new EventSource(`/api/meetings/${id}/stream?mode=${viewMode}`);
    ['message', 'ended'].forEach(k => stream.addEventListener(k, () => refreshMeet(id).catch(() => {})));
  }
  const closeBtn = () => `<button class="btn light" style="margin-top:12px" onclick="closeModal()">${t('close')}</button>`;
  function meetMenu() {
    const m = meet?.meeting; if (!m || room?.kind !== 'meeting' || m.id !== room.id) return;
    const item = (label, js, cls = '') => `<button class="ez-item ${cls}" onclick="closeModal();${js}">${label}</button>`;
    modal(`${item(w('peopleOf'), 'Easy.meetPeople()')}
      ${item(w('decisionsOf'), 'Easy.meetDecisions()')}
      ${m.state === 'ended' ? '' : item(w('write'), 'Easy.meetWrite()')}
      ${m.minutes ? item(w('minutes'), 'Easy.meetMinutes()') : ''}
      ${item(w('oldRoom'), 'Easy.oldRoom()')}
      ${m.state === 'ended' ? '' : item(w('endMeet'), `endMeeting(${m.id})`, 'btn-danger')}${closeBtn()}`);
  }
  const meetPeople = () => modal(`<h2>${w('peopleOf').replace(/ 보기$/, '')}</h2>${meet.meeting.attendees.map(a =>
    `<div class="ez-person">${face(a)}<b>${esc(a.name)}</b><span class="${a.presence}">${presence(a.presence)}</span></div>`).join('') || `<p>${w('nobody')}</p>`}${closeBtn()}`);
  const meetDecisions = () => modal(`<h2>${w('decisionsOf')}</h2>${meet.decisions.map(x =>
    `<article class="ez-decided"><b>${richText(x.summary || plainLine(x.body))}</b>${x.body && x.body !== x.summary ? mdHtml(x.body) : ''}<small>${dayLabel(x.createdAt)} ${clock(x.createdAt)}</small></article>`).join('')
    || `<p>${w('noDecided')}</p>`}${closeBtn()}`);
  const meetMinutes = () => modal(`<h2>${w('minutes')}</h2><div class="ez-minutes">${mdHtml(meet.meeting.minutes)}</div>${closeBtn()}`);
  const meetWrite = () => modal(`<h2>${w('write')}</h2>
    <label for="ez-dec">${w('what')}</label><input id="ez-dec">
    <label for="ez-dec-body">${w('why')}</label><textarea id="ez-dec-body"></textarea>
    ${meet.decisionPendingThreads?.length ? `<label for="ez-dec-thread">${w('linkTo')}</label><select id="ez-dec-thread"><option value="">${w('none')}</option>${
      meet.decisionPendingThreads.map(x => `<option value="${x.id}">${esc(x.title)}</option>`).join('')}</select>` : ''}
    <div class="row" style="margin-top:14px"><button class="btn" id="ez-dec-save" onclick="Easy.meetSave()">${w('save')}</button>
    <button class="btn light" onclick="closeModal()">${t('close')}</button></div>`);
  async function meetSave() {
    const summary = $('#ez-dec').value.trim(), id = room.id;
    if (!summary) { $('#ez-dec').focus(); return toast(w('needWhat')); }
    $('#ez-dec-save').disabled = true;
    try {
      await api(`/api/meetings/${id}/decisions`, { method: 'POST', body: { summary, body: $('#ez-dec-body').value.trim(),
        threadId: Number($('#ez-dec-thread')?.value) || null } });
      closeModal(); await refreshMeet(id, { force: true, end: true });
    } catch (e) { toast(errText(e)); if ($('#ez-dec-save')) $('#ez-dec-save').disabled = false; }
  }
  function newMeet() {
    modal(`<h2>${w('newMeet').replace('+ ', '')}</h2>
      <label>${w('whoMeet')}</label>${assigneeChecks('ez-who')}
      <label for="ez-new-title">${w('meetTitle')}</label><input id="ez-new-title" placeholder="${w('meetTitlePh')}">
      <label for="ez-new-body">${w('meetTopic')}</label><textarea id="ez-new-body" placeholder="${w('meetTopicPh')}"></textarea>
      <details class="ez-when"><summary>${w('timeOf')}</summary><input id="ez-new-at" type="datetime-local" aria-label="${w('timeOf')}"></details>
      <div class="row" style="margin-top:14px"><button class="btn" id="ez-start" onclick="Easy.createMeet()">${w('start')}</button>
      <button class="btn light" onclick="closeModal()">${t('close')}</button></div>`);
    document.querySelectorAll('.ez-who').forEach(b => { b.checked = agentById(Number(b.value))?.status === 'active'; });
  }
  async function createMeet() {
    const ids = [...document.querySelectorAll('.ez-who:checked')].map(i => Number(i.value));
    const title = $('#ez-new-title').value.trim(), topic = $('#ez-new-body').value.trim(), at = $('#ez-new-at').value;
    if (!ids.length) return toast(w('needWho'));
    if (!title) { $('#ez-new-title').focus(); return toast(w('needMeetTitle')); }
    if (!topic) { $('#ez-new-body').focus(); return toast(w('needTopic')); }
    $('#ez-start').disabled = true;
    try {
      const r = await api('/api/meetings', { method: 'POST', body: { title, topic, attendeeAgentIds: ids,
        meetingAt: (at ? new Date(at) : new Date()).toISOString() } });
      closeModal(); go('meeting', r.id);
    } catch (e) { toast(errText(e)); if ($('#ez-start')) $('#ez-start').disabled = false; }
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
    // Opened straight into a chat (reload, link): "back" leads to the chats.
    if (view === 'thread' && !listSig) tab = 'chats';
    if (view === 'meetings') tab = 'meets'; else if (tab === 'meets' && view !== 'meeting') tab = 'chats';
    const mine = seq;
    try {
      await loadCaches();
      if (mine !== seq) return;
      await (view === 'thread' ? showChat() : view === 'meeting' ? showMeet() : showList());
    } catch (e) {
      if (mine !== seq) return;
      if (e.status === 401) return renderLogin('admin');
      const el = $('#main .ez-col');
      if (el) el.innerHTML = `<p class="ez-empty">${esc(errText(e))}</p>`; else toast(errText(e));
    }
  }
  window.Easy = { seen, gemini, geminiForm,
    wants, show, stop, send, key, typing, unfold, menu, status, decide, newChat, create, end: toEnd,
    meetMenu, meetPeople, meetDecisions, meetMinutes, meetWrite, meetSave, newMeet, createMeet,
    oldRoom() { store.set(localStorage, 'agentyr-easy-meet', '0'); render(); },
    tab(k) {
      if (k === 'meets') return go('meetings');
      tab = k;
      if (view !== 'meetings') return refreshList(true).catch(e => toast(errText(e)));
      store.set(localStorage, 'agentyr-easy', '1'); go('dashboard');
    },
    on() { store.set(localStorage, 'agentyr-easy', '1'); store.set(localStorage, 'agentyr-easy-meet', '1'); go(['meetings', 'meeting'].includes(view) ? view : 'dashboard', view === 'meeting' ? viewArg : undefined); },
    off(stay) { store.set(localStorage, 'agentyr-easy', '0'); stay ? render() : go('dashboard'); },
    railHtml: () => isAdmin() ? `<button class="rail-btn" onclick="Easy.on()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-7l-4.5 4v-4H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Z"/></svg><span>${w('easy')}</span></button>` : '',
  };
})();
