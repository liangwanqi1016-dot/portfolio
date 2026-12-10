const notebookRender=render;
let diaryQuery='';
const navNames={journal:'▤ 我的手账',map:'⌘ 足迹地图',studio:'✿ 25号底片',wish:'♡ 想去的地方',explore:'♧ 出游灵感'};
const nav=document.querySelector('nav');nav.prepend(nav.querySelector('[data-page="journal"]'));nav.querySelectorAll('button').forEach(b=>{b.textContent=navNames[b.dataset.page];b.onclick=()=>go(b.dataset.page)});
document.querySelector('.brand').innerHTML='<span class="brand-icon">✿</span><span>25号底片<small>记录 · 打卡 · 点亮</small></span>';
document.querySelector('aside>.eyebrow').textContent='我的旅行漫画手账';document.querySelector('header>span').textContent='25号底片 / 一个人的山海与日常';document.querySelector('#add').textContent='＋ 记录 / 打卡';
function refreshSidebar(){document.querySelector('.aside-bottom').innerHTML=`<div class="wild-side-note"><span>⛰</span><p>山川为伴，自有方向。</p><small>一个人，也可以记录一路风景。</small></div><button class="quiet-companion" type="button" onclick="openFriends()">旅伴设置 · ${currentFriend().name}</button><div class="profile"><b>山</b><span>我的记录空间<small>生活 · 足迹 · 远方</small></span></div>`;document.body.dataset.friend=state.companion;document.body.dataset.characterStyle=state.characterStyle}
render=function(){document.body.dataset.page=page;refreshSidebar();if(page==='explore'){document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));document.querySelector('#heading').textContent='留一点，下一次的灵感';document.querySelector('#subtitle').textContent='想好了怎么玩，也可以先记在这里。';document.querySelector('#intro .eyebrow').textContent='25号底片 / 出游灵感';document.querySelector('#add').style.display='';renderIdeas();document.querySelector('.forest-friend')?.remove();return}notebookRender();document.querySelectorAll('.forest-friend').forEach(n=>n.remove());const titles={journal:['我的山海连载','记录每一次出发，点亮自己的旅行地图。'],map:['把回忆，放回地图里','点开一枚足迹，想起那天的风。'],studio:['把生活，冲印成 25 号底片','让当地的风景，成为这段回忆的相框。'],wish:['下一站，去哪里','不着急出发，先留住这一点向往。']};document.querySelector('#heading').textContent=titles[page][0];document.querySelector('#subtitle').textContent=titles[page][1];document.querySelector('#intro .eyebrow').textContent='25号底片 / '+navNames[page].slice(2);if(page==='journal')renderNotebook();if(page==='map'){document.querySelector('.side-card')?.remove();document.querySelector('.layout').style.gridTemplateColumns='1fr';document.querySelector('.stats')?.classList.add('quiet-stats')}};
card=function(t){const s=tripStickers.find(s=>s.id===t.sticker);return `<article class="trip diary-entry"><button class="entry-photo photo" style="background-image:url('${t.photos[0]||photos[0]}')" onclick="openTrip(${t.id})" aria-label="打开${esc(t.place)}的记录">${t.note?`<span class="record-photo-bubble">${esc(t.note.slice(0,18))}${t.note.length>18?'…':''}</span>`:''}<span class="photo-corner">${t.id<=3?'示例记录':(!t.photos.length?'未添加照片 · 示意封面':(lifeScenes[t.scene]||'旅行记录'))}</span>${s?`<span class="memory-sticker" aria-label="${s.label}">${s.emoji}</span>`:''}</button><div class="trip-body"><div class="entry-date">${esc(t.date).replaceAll('-',' / ')} ${moodTag(t)||'<span>✿</span>'}</div><h3><button class="entry-title" onclick="openTrip(${t.id})">${esc(t.place)}</button></h3><p>${esc(t.note||'这一天的故事，还等着你慢慢写。')}</p><div class="entry-footer"><span>⌁ ${t.km} km · ${t.photos.length} 张照片</span><button class="text-button" onclick="openTrip(${t.id})">翻开这页</button></div></div></article>`};
let journeyFilter='all';
function journeyScene(t){
  if(t.scene==='daily')return {key:'daily',label:'日常番',line:'普通日子，也有高光。',motif:'camera'};
  if(t.scene==='coast')return {key:'coast',label:'海风篇',line:'精神靠海，快乐开摆。',motif:'sea'};
  if(t.scene==='city')return {key:'city',label:'漫游篇',line:'出门加载新剧情。',motif:'camera'};
  const moodLines={healed:'快乐是大自然给的。',quiet:'今日放空，暂停内耗。',wonder:'这波风景，直接封神。',tired:'腿：累了。心：值了！',sunny:'快乐浓度，有点超标。'};
  const mountainLine=moodLines[t.mood]||(/云/.test(t.place)?'云海上线，烦恼下线。':/竹|森林|林间/.test(t.place)?'人已出门，电量回满。':'把自己，还给山野。');
  return {key:'mountain',label:'山野篇',line:mountainLine,motif:'mountain'};
}
function journeyCard(t){
  const scene=journeyScene(t),mood=tripMoods.find(m=>m.id===t.mood),cover=t.photos?.[0];
  return `<article class="trip diary-entry journey-entry" data-scene="${scene.key}">
    <div class="journey-panel-head"><span>${scene.label}</span><small>${t.id<=3?'示例记录':'我的连载'}</small></div>
    <button type="button" class="journey-photo" onclick="openTrip(${t.id})" aria-label="翻开${esc(t.place)}的记录">
      ${cover?`<img src="${esc(cover)}" alt="${esc(t.place)}的旅行照片" loading="lazy">`:'<span class="journey-no-photo">镜头歇会儿，文字也能存档。</span>'}
      <span class="journey-theme">${scene.line}</span>
    </button>
    <div class="journey-body"><div class="journey-meta"><time datetime="${esc(t.date)}">${esc(t.date).replaceAll('-',' / ')}</time>${mood?`<span>${mood.emoji} ${esc(mood.label)}</span>`:'<span>这一话，已收录</span>'}</div>
      <h3><button class="entry-title" type="button" onclick="openTrip(${t.id})">${esc(t.place)}</button></h3>
      <div class="journey-narration"><span>主角旁白</span><p>${esc(t.note||'这一话的旁白，等你来写。')}</p></div>
      <div class="journey-footer"><span>${Number(t.km)||0} km · ${t.photos?.length||0} 张照片</span><button type="button" onclick="openTrip(${t.id})">翻开这一话</button></div>
    </div></article>`;
}
function renderNotebook(){
  document.querySelector('#content').innerHTML=friendHero()+`<section class="journey-series" aria-labelledby="journeyTitle">
    <div class="journey-series-cover"><div class="journey-series-copy"><span class="journey-kicker">旅程与日常 · 生活持续更新中</span><h2 id="journeyTitle">我的旅程与日常<span aria-hidden="true">!</span></h2><p>旅程是番外，日常也有高光。</p><button type="button" class="journey-write" onclick="document.querySelector('#add').click()">＋ 添加记录</button></div>
    <div class="journey-cast-panel" aria-hidden="true"><span>主角是你</span><i class="journey-cover-landscape" aria-hidden="true"></i><i>咔嚓！</i></div></div>
    <div class="diary-toolbar journey-toolbar"><div class="journey-filters" role="group" aria-label="筛选旅程与日常">${[['all','全部记录'],['travel','旅行'],['daily','日常']].map(([id,label])=>`<button type="button" data-journey-filter="${id}" aria-pressed="${journeyFilter===id}" onclick="setJourneyFilter('${id}')">${label}</button>`).join('')}</div><label class="diary-search journey-search"><span aria-hidden="true">⌕</span><input id="diarySearch" type="search" placeholder="搜一搜，你的名场面" aria-label="搜索地点、旁白或日期" value="${esc(diaryQuery)}"></label></div>
    <p class="journey-result" id="journeyResult" role="status" aria-live="polite"></p><div class="cards notebook-cards journey-cards" id="diaryEntries"></div><p class="journey-next">未完待续<span>下一个名场面，等你出门解锁。</span></p></section>`+pocketHtml()+`<p class="diary-end">初始 3 篇为示例 · 记录保存在此浏览器</p>`;
  drawEntries();document.querySelector('#diarySearch').oninput=e=>{diaryQuery=e.target.value;drawEntries()};
}
function setJourneyFilter(filter){journeyFilter=filter;drawEntries()}
function resetJourneySearch(){diaryQuery='';journeyFilter='all';document.querySelector('#diarySearch').value='';drawEntries()}
function drawEntries(){
  const query=diaryQuery.trim().toLowerCase(),trips=[...state.trips].sort((a,b)=>b.date.localeCompare(a.date)).filter(t=>(t.place+' '+t.note+' '+t.date).toLowerCase().includes(query)&&(journeyFilter==='all'||(journeyFilter==='daily'?t.scene==='daily':t.scene!=='daily'))),samples=trips.filter(t=>t.id<=3).length;
  document.querySelectorAll('[data-journey-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.journeyFilter===journeyFilter));
  const result=document.querySelector('#journeyResult');if(result)result.textContent=`${trips.length} 篇记录${samples?` · 含 ${samples} 篇示例`:''} · 按日期倒序`;
  document.querySelector('#diaryEntries').innerHTML=trips.length?trips.map(journeyCard).join(''):`<div class="journey-empty"><b>${query?'没有找到相关记录。':'还没有这类记录。'}</b><p>${query?'换个地点、日期或旁白里的词试试。':'散步、发呆、看海，都值得被记录。'}</p><div><button type="button" onclick="document.querySelector('#add').click()">添加一条记录</button><button type="button" onclick="resetJourneySearch()">查看全部记录</button></div></div>`;
}
const detail=document.createElement('dialog');detail.id='diaryDetail';document.body.append(detail);
openTrip=function(id){selected=state.trips.find(t=>t.id===id);uploaded=[];const t=selected;detail.innerHTML=`<div class="dialog-head"><span class="handwritten">我的一页旅行日记</span><button type="button" onclick="detail.close()" aria-label="关闭日记">✕</button></div><div class="detail-photos">${t.photos.map(p=>`<img src="${p}" alt="旅程照片">`).join('')}</div><form id="editDiary"><label>去了哪里<input name="place" value="${esc(t.place)}" required maxlength="50"></label><div class="fields"><label>哪一天<input name="date" type="date" value="${esc(t.date)}" required></label><label>走了多少公里<input name="km" type="number" min="0" max="1000" step="0.1" value="${t.km}" required></label></div>${moodFields(t.mood,t.sticker)}<label>那天的心情和故事<textarea name="note" maxlength="200" placeholder="那天的天气、风景，或想留给自己的话。">${esc(t.note)}</textarea></label><div class="detail-actions"><button class="primary" type="submit">保存这一页</button><button type="button" class="chip" id="makeFour">✿ 冲印 25 号底片</button></div></form>`;detail.querySelector('form').onsubmit=e=>{e.preventDefault();const f=e.target,old={...t};Object.assign(t,{place:f.elements.place.value.trim(),date:f.elements.date.value,km:Number(f.elements.km.value),note:f.elements.note.value,mood:f.elements.mood.value,sticker:f.elements.sticker.value,companion:t.companion||state.companion});if(!persist()){Object.assign(t,old);return}detail.close();render();toast('这一页，已经好好收起来了')};document.querySelector('#makeFour').onclick=()=>{detail.close();go('studio')};detail.showModal()};
document.querySelector('#tripForm textarea').placeholder='今天看到了什么？有没有想留下的小心情？';document.querySelector('#tripForm h2').textContent='记下这段小旅行';document.querySelector('#tripForm [type="submit"]').textContent='收进我的手账';document.querySelector('#tripForm [name="place"]').placeholder='今天走到了哪里？';document.querySelector('#tripForm textarea').closest('label').insertAdjacentHTML('beforebegin',moodFields());
page='journal';render();
