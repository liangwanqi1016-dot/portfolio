// The fifth tab is a personal space, using the same browser-local records.
navNames.profile='◎ 我的';
const profilePersonIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4.5 21v-2a7.5 7.5 0 0 1 15 0v2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
function ensurePersonalNav(){
 const nav=document.querySelector('aside nav');if(!nav)return;
 let button=nav.querySelector('[data-page="profile"]');if(!button){button=document.createElement('button');button.type='button';button.dataset.page='profile';button.onclick=()=>go('profile');nav.append(button)}
 button.hidden=false;button.innerHTML='<span class="nav-ink-icon profile-nav-icon"><img src="assets/brand-mountain-spirit.png" alt="" aria-hidden="true"></span><span class="nav-ink-label">我的</span>';
 button.classList.toggle('active',page==='profile');if(page==='profile')button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
}
function openMyWishes(){provinceFilter='wanted';provinceQuery='';go('wish')}
function showMyPrints(){
 let dialog=document.querySelector('#myPrintsDialog');if(!dialog){dialog=document.createElement('dialog');dialog.id='myPrintsDialog';document.body.append(dialog)}
 const prints=state.printHistory||[];
 dialog.innerHTML='<div class="dialog-head"><h2>我的底片记录</h2><button type="button" aria-label="关闭底片记录" onclick="document.querySelector(\'#myPrintsDialog\').close()">✕</button></div>'+(prints.length?'<div class="personal-print-list">'+prints.map(p=>{const province=provinceThemes.find(x=>x.id===p.province),date=p.createdAt?new Date(p.createdAt).toLocaleDateString('sv-SE'):'';return '<article><span class="personal-film-icon" aria-hidden="true">25</span><div><strong>'+esc(p.title||'我的25号底片')+'</strong><small>'+esc([province?.name,date].filter(Boolean).join(' · '))+'</small></div></article>'}).join('')+'</div><p class="personal-storage-note">这里保存冲印信息，成图请保存在相册。</p>':'<div class="personal-empty"><b>第一张底片，等你来拍。</b><p>选个省份，上传照片，就能开始制作。</p></div>')+'<button type="button" class="primary" id="personalMakePrint">制作一张底片</button>';
 dialog.querySelector('#personalMakePrint').onclick=()=>{dialog.close();go('studio')};dialog.showModal();
}
function editMyProfile(){
 let dialog=document.querySelector('#myProfileDialog');if(!dialog){dialog=document.createElement('dialog');dialog.id='myProfileDialog';document.body.append(dialog)}
 const profile=state.profile||{};let avatar=profile.avatar||'';
 dialog.innerHTML='<div class="dialog-head"><h2>编辑我的资料</h2><button type="button" aria-label="关闭个人资料" onclick="document.querySelector(\'#myProfileDialog\').close()">✕</button></div><form id="myProfileForm"><label class="personal-avatar-upload"><img id="myAvatarPreview" src="'+esc(avatar||'assets/brand-mountain-spirit.png')+'" alt="头像预览"><span>更换头像<input id="myAvatarFile" type="file" accept="image/*"></span></label><label>昵称<input name="nickname" maxlength="16" required value="'+esc(profile.nickname||'山海记录员')+'" placeholder="给自己取个名字"></label><label>我的一句话<textarea name="bio" aria-label="我的一句话" maxlength="60" rows="2" placeholder="一个人，也能出发，记录生活。">'+esc(profile.bio||'一个人，也能出发，记录生活。')+'</textarea></label><p class="profile-form-status" role="status"></p><button type="submit" class="primary">保存资料</button></form>';
 const file=dialog.querySelector('#myAvatarFile'),status=dialog.querySelector('.profile-form-status');
 file.onchange=async()=>{if(!file.files[0])return;const save=dialog.querySelector('button[type=submit]');save.disabled=true;try{const images=await readFiles([file.files[0]]);if(images[0]){avatar=images[0];dialog.querySelector('#myAvatarPreview').src=avatar;status.textContent='头像已就绪'}}catch{status.textContent='这张图片没能读取，请换一张试试'}finally{save.disabled=false}};
 dialog.querySelector('form').onsubmit=e=>{e.preventDefault();const form=e.currentTarget,nickname=form.elements.nickname.value.trim();if(!nickname){form.elements.nickname.focus();return}const before=state.profile;state.profile={nickname,bio:form.elements.bio.value.trim(),avatar};if(!persist()){state.profile=before;return}dialog.close();render();toast('个人资料已保存')};dialog.showModal();
}
function renderMyProfile(){
 document.body.dataset.page='profile';refreshSidebar();refreshAppMasthead();
 document.querySelector('#heading').textContent='我的';document.querySelector('#subtitle').textContent='';
 document.querySelectorAll('aside nav button').forEach(b=>b.classList.toggle('active',b.dataset.page==='profile'));
 const mine=state.trips.filter(t=>t.id>3),profile=state.profile||{},latest=[...mine].sort((a,b)=>String(b.date).localeCompare(String(a.date)))[0],prints=(state.printHistory||[]).length,wanted=(state.wantedProvinces||[]).length;
 document.querySelector('#content').innerHTML='<section class="personal-hero"><span class="personal-chapter">25号底片 / 我的生活连载</span><div class="personal-identity"><img class="personal-avatar" src="'+esc(profile.avatar||'assets/brand-mountain-spirit.png')+'" alt="我的头像"><div><h2>'+esc(profile.nickname||'山海记录员')+'</h2><p>'+esc(profile.bio||'一个人，也能出发，记录生活。')+'</p><button type="button" class="personal-edit" onclick="editMyProfile()">编辑资料</button></div></div><span class="personal-hero-caption">这一页，主角是我！</span></section><section class="personal-stats" aria-label="我的记录统计"><button onclick="go(\'journal\')"><b>'+mine.length+'</b><span>生活记录</span></button><button onclick="go(\'map\')"><b id="myProvinceCount">'+visitedProvinceIds().size+'</b><span>点亮地区</span></button><button onclick="showMyPrints()"><b>'+prints+'</b><span>底片记录</span></button></section><section class="personal-library"><h2>我的收藏</h2><div class="personal-entry-list"><button onclick="go(\'journal\')"><span class="personal-entry-icon icon-journal">▤</span><span><strong>我的旅程与日常</strong><small>翻看自己留下的故事</small></span><b>›</b></button><button onclick="showMyPrints()"><span class="personal-entry-icon icon-film">25</span><span><strong>我的25号底片</strong><small>'+prints+' 次冲印记录</small></span><b>›</b></button><button onclick="openMyWishes()"><span class="personal-entry-icon icon-wish">✦</span><span><strong>想去的地方</strong><small>'+wanted+' 个地区，等下一次出发</small></span><b>›</b></button></div></section>'+(latest?'<section class="personal-latest"><div><span>最近一次，生活开更</span><h2>'+esc(latest.place)+'</h2><p>'+esc(latest.date||'')+'</p><button class="personal-edit" onclick="openTrip('+Number(latest.id)+')">翻开这段记录</button></div>'+(latest.photos?.[0]?'<img src="'+esc(latest.photos[0])+'" alt="最近一篇记录的照片">':'')+'</section>':'<section class="personal-empty"><h2>把第一段故事，留给今天。</h2><p>去记录页，拍下或写下生活里的一刻。</p><button class="personal-edit" onclick="go(\'journal\')">开始记录</button></section>')+'<section class="personal-settings"><button onclick="openFriends()"><span>我的旅行搭子</span><small>'+esc(currentFriend().name)+'　›</small></button></section><p class="personal-storage-note">资料与记录保存在当前浏览器。</p>';
 refineApp();ensurePersonalNav();requestAnimationFrame(moveGlassTab);
 if(!provinceGeo)passportData().then(data=>{provinceGeo=data;const counter=document.querySelector('#myProvinceCount');if(page==='profile'&&counter)counter.textContent=visitedProvinceIds().size}).catch(()=>{});
}
const renderBeforePersonalPage=render;
render=function(){if(page==='profile')renderMyProfile();else{renderBeforePersonalPage();ensurePersonalNav();requestAnimationFrame(moveGlassTab)}};
ensurePersonalNav();requestAnimationFrame(moveGlassTab);

if(page==='map')render();
