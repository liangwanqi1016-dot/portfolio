// A small recording app: four destinations, one clear action per screen.
function refineMapActions(){
 const card=document.querySelector('.map-card'),tabs=card?.querySelector('.map-top'),mapNode=card?.querySelector('#realMap');
 if(!tabs||!mapNode||card.querySelector('.map-actionbar'))return;
 tabs.setAttribute('role','group');tabs.setAttribute('aria-label','地图范围');
 const upload=tabs.querySelector('#photoLocate'),manual=[...tabs.querySelectorAll('button')].find(b=>!['chinaView','worldView','photoLocate'].includes(b.id));
 const bar=document.createElement('div');bar.className='map-actionbar';
 if(upload){upload.classList.add('refined-upload');upload.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 10h6l2-4h7l2 4h5v17H5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="16" cy="18" r="5" fill="none" stroke="currentColor" stroke-width="2"/></svg><span>上传照片，点亮足迹<small>读取照片定位，收下一枚旅行印章</small></span>';bar.append(upload)}
 if(manual){manual.classList.add('refined-manual');manual.textContent='手动选点';bar.append(manual)}
 mapNode.after(bar);
}
function refineProvinceShelf(){
 const section=document.querySelector('#provincePassport');if(!section||section.querySelector('.province-shelf'))return;
 section.dataset.refined='true';const grid=section.querySelector('.province-passport-grid'),note=section.querySelector('.province-note');
 if(!grid)return;const details=document.createElement('details');details.className='province-shelf';const summary=document.createElement('summary');
 summary.innerHTML='<span>我的省份印章</span><small>'+visitedProvinceIds().size+' / 34 已点亮</small>';details.append(summary,grid);if(note)details.append(note);section.replaceChildren(details);
}
function refineCollections(){
 const section=document.querySelector('.comic-collection');if(!section)return;
 const all=ownComicCollections(),items=['passport','wanted','prints'].map(id=>all.find(x=>x.id===id)).filter(Boolean);
 section.className='refined-collection';section.innerHTML='<h2>我的漫画收藏册</h2><div>'+items.map(c=>'<button type="button" onclick="openComicCollection(\''+c.id+'\')"><span>'+esc(c.label)+'</span><b>'+c.value+'<small>'+esc(c.unit)+'</small></b></button>').join('')+'</div>';
}
function refineApp(){
 const nav=document.querySelector('aside nav');if(nav){
  const names={journal:'记录',map:'足迹',studio:'底片',wish:'攻略'};
  nav.querySelectorAll('button').forEach(button=>{const id=button.dataset.page;button.hidden=id==='explore';if(names[id]){const label=button.querySelector('.nav-ink-label');if(label)label.textContent=names[id]}if(page==='explore')button.classList.toggle('active',id==='wish');if(button.classList.contains('active')&&!button.hidden)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current')});
 }
 document.querySelector('.quest-shortcuts')?.remove();document.querySelector('#friendSettings')?.remove();
 document.querySelectorAll('aside button').forEach(b=>{if(b.textContent.includes('旅伴设置'))b.hidden=true});
 if(page==='journal'){refineCollections();document.querySelector('#journeyTitle')?.parentElement?.parentElement?.querySelector('button')?.remove()}
 if(page==='map'){refineMapActions();refineProvinceShelf();const progress=document.querySelector('.cast-passport-meta>span');if(progress)progress.textContent='点亮进度';const recent=[...document.querySelectorAll('#content h2')].find(el=>el.textContent==='最近，走过这里'),row=recent?.closest('.section-title');if(row){if(row.nextElementSibling?.classList.contains('cards'))row.nextElementSibling.remove();row.remove()}}
 if(page==='wish'||page==='explore'){
  const existing=document.querySelector('.refined-guide-tabs');if(!existing){const tabs=document.createElement('div');tabs.className='refined-guide-tabs';tabs.setAttribute('role','group');tabs.setAttribute('aria-label','出发灵感');tabs.innerHTML='<button type="button" class="'+(page==='wish'?'active':'')+'" onclick="go(\'wish\')">省份攻略</button><button type="button" class="'+(page==='explore'?'active':'')+'" onclick="go(\'explore\')">出游玩法</button>';document.querySelector('.cast-banner')?.after(tabs)}
 }
 requestAnimationFrame(()=>{if(typeof moveGlassTab==='function')moveGlassTab();if(page==='map'&&realMap)realMap.invalidateSize({pan:false})});
}
const upgradeBeforeRefinement=upgradeMap;
upgradeMap=function(){upgradeBeforeRefinement();refineMapActions()};
const paintStampsBeforeRefinement=paintPassportStamps;
paintPassportStamps=function(...args){paintStampsBeforeRefinement(...args);const source=document.querySelector('.passport-source');if(source)source.textContent='照片定位取自原图 · 地图：DataV / Natural Earth';refineProvinceShelf()};
const provinceShelfBeforeRefinement=renderProvincePassport;
renderProvincePassport=function(...args){provinceShelfBeforeRefinement(...args);refineProvinceShelf()};
const renderBeforeRefinement=render;
render=function(){renderBeforeRefinement();refineApp()};
render();
