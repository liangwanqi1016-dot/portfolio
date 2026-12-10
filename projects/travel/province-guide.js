// Province-level themes are illustrative travel motifs, with official tourism information linked in every guide.
const provinceRows=[
['110000','北京','siguniang','故宫|长城|胡同','红墙、屋脊与城市街角','whlyj.beijing.gov.cn','北京|故宫|长城|天坛'],
['120000','天津','lake','海河|五大道|摩天轮','沿河建筑与桥的倒影','whly.tj.gov.cn','天津|海河|五大道'],
['130000','河北','huangshan','长城|承德|太行山','山脊、古建筑与蜿蜒城墙','whly.hebei.gov.cn','河北|承德|秦皇岛|石家庄|张家口'],
['140000','山西','huangshan','古建|石窟|古城','木构细节与古城街巷','wlt.shanxi.gov.cn','山西|太原|大同|平遥'],
['150000','内蒙古','meadow','草原|沙地|蒙古包','草原地平线与风的方向','wlt.nmg.gov.cn','内蒙古|呼伦贝尔|呼和浩特|阿尔山'],
['210000','辽宁','coast','滨海|宫殿|老街','海岸线与城市建筑','whly.ln.gov.cn','辽宁|沈阳|大连|丹东'],
['220000','吉林','siguniang','长白山|天池|白桦林','火山湖与白桦林的层次','whhlyt.jl.gov.cn','吉林|长白山|长春|延吉'],
['230000','黑龙江','forest','冰雪|森林|城市建筑','冰雪质感与森林光线','wlt.hlj.gov.cn','黑龙江|哈尔滨|漠河|伊春'],
['310000','上海','lake','外滩|江景|街区','江岸天际线与老建筑','whlyj.sh.gov.cn','上海|外滩|浦东'],
['320000','江苏','lake','园林|水巷|古城','窗框借景与小桥流水','wlt.jiangsu.gov.cn','江苏|苏州|南京|扬州|无锡'],
['330000','浙江','lake','西湖|竹林|山海','柳影、湖面和竹林小径','ct.zj.gov.cn','浙江|杭州|西湖|莫干山|安吉|宁波|舟山'],
['340000','安徽','huangshan','黄山|徽派建筑|古村','奇松、山峰与白墙黛瓦','ct.ah.gov.cn','安徽|黄山|宏村|合肥'],
['350000','福建','coast','土楼|海岸|山林','土楼曲线与海风街巷','wlt.fujian.gov.cn','福建|厦门|福州|泉州|土楼|武夷山'],
['360000','江西','wugong','青花瓷|庐山|草甸','瓷器纹样与云海草坡','dct.jiangxi.gov.cn','江西|景德镇|庐山|武功山|南昌'],
['370000','山东','coast','泰山|海滨|古城','山顶轮廓与海滨街角','whhly.shandong.gov.cn','山东|青岛|威海|济南|泰山|烟台'],
['410000','河南','huangshan','石窟|古都|山岳','石刻细节与古都建筑','hct.henan.gov.cn','河南|洛阳|郑州|开封|少林|龙门'],
['420000','湖北','lake','长江|黄鹤楼|山水','楼阁、江面与岸边生活','wlt.hubei.gov.cn','湖北|武汉|黄鹤楼|神农架|宜昌'],
['430000','湖南','huangshan','奇峰|古城|湖泊','峰林层次与古城夜色','whhlyt.hunan.gov.cn','湖南|张家界|长沙|凤凰|衡山'],
['440000','广东','coast','岭南建筑|城市|海岸','骑楼、榕树与城市天际线','whly.gd.gov.cn','广东|广州|深圳|珠海|潮州|汕头'],
['450000','广西','lake','喀斯特|漓江|梯田','山水倒影与梯田线条','wlt.gxzf.gov.cn','广西|桂林|阳朔|南宁|北海|龙脊'],
['460000','海南','coast','椰林|海浪|热带植物','椰影与海浪的明暗','lwt.hainan.gov.cn','海南|三亚|海口|万宁|陵水'],
['500000','重庆','huangshan','山城|江桥|轨道','立体街巷与两江夜景','whlyw.cq.gov.cn','重庆|洪崖洞|武隆'],
['510000','四川','siguniang','雪山|竹林|熊猫','雪峰、云线与林间小路','wlt.sc.gov.cn','四川|成都|四姑娘|长坪沟|双桥沟|毕棚沟|稻城|亚丁|贡嘎'],
['520000','贵州','forest','瀑布|村寨|山地','水流、木屋与层叠山色','whhly.guizhou.gov.cn','贵州|贵阳|黄果树|荔波|西江'],
['530000','云南','lake','苍山洱海|梯田|古城','湖岸、雪山与村落层次','dct.yn.gov.cn','云南|大理|丽江|昆明|洱海|雨崩|梅里|香格里拉'],
['540000','西藏','siguniang','雪域|宫殿|高原湖泊','高山、宫殿与辽阔天空','wlt.xizang.gov.cn','西藏|拉萨|布达拉|林芝|纳木错'],
['610000','陕西','desert','古城墙|古塔|历史遗迹','城墙转角与古建筑剪影','whhlyt.shaanxi.gov.cn','陕西|西安|华山|兵马俑|延安'],
['620000','甘肃','desert','敦煌|沙丘|石窟','沙丘曲线与丝路线索','wlt.gansu.gov.cn','甘肃|敦煌|兰州|鸣沙山|张掖'],
['630000','青海','lake','高原湖泊|雪山|草地','湖岸色带与辽阔地平线','whlyt.qinghai.gov.cn','青海|西宁|青海湖|茶卡'],
['640000','宁夏','desert','黄河|沙漠|古迹','沙丘、河流与荒野建筑','whhlyt.nx.gov.cn','宁夏|银川|中卫|沙坡头'],
['650000','新疆','meadow','雪山|草原|绿洲','草坡、雪线与多彩织纹','wlt.xinjiang.gov.cn','新疆|伊犁|夏特|喀拉|那拉提|阿勒泰|喀纳斯|乌鲁木齐'],
['710000','台湾','forest','山林|湖泊|海岸','森林铁路与湖畔层次','www.taiwan.net.tw','台湾|台北|阿里山|日月潭|垦丁'],
['810000','香港','coast','维港|山径|电车','海港、街道与山顶城市线','www.discoverhongkong.com','香港|维港|太平山'],
['820000','澳门','lake','历史街区|建筑|海滨','石板路、立面与街巷色彩','www.macaotourism.gov.mo','澳门|大三巴']
];
const provinceThemes=provinceRows.map((p,i)=>({id:p[0],name:p[1],look:p[2],highlights:p[3].split('|'),shot:p[4],official:'https://'+p[5]+'/',match:new RegExp(p[6]),atlas:Math.floor(i/9),slot:i%9}));
let provinceGeo,provinceQuery='',provinceFilter='all',provinceForPrint;
function provinceArtCss(p){return `background-image:url('assets/provinces/province-atlas-${p.atlas}.png');background-size:300% 300%;background-position:${p.slot%3*50}% ${Math.floor(p.slot/3)*50}%`}
function provinceForTrip(t){if(!t)return null;let key=t.province;if(!key&&provinceGeo&&t.coords)key=locateRegion(t.coords,provinceGeo).provinceKey;return provinceThemes.find(p=>p.id===key)||provinceThemes.find(p=>p.match.test(t.place))||null}
function visitedProvinceIds(){return new Set(actualLocatedTrips().map(t=>provinceForTrip(t)?.id).filter(Boolean))}
function renderProvinceGuides(){const visited=visitedProvinceIds(),wanted=state.wantedProvinces||[];$('#content').innerHTML=`<section class="province-lead"><div><span>PROVINCE QUEST / 省份攻略</span><h2>选一省，开新篇！</h2><p>34 个省级主题 · 当地特色漫画 · 你的旅行护照</p></div><strong>${visited.size}<small>/34 已点亮</small></strong></section><div class="province-toolbar"><label><input id="provinceSearch" placeholder="搜省份、城市或特色" aria-label="搜索省份攻略" value="${esc(provinceQuery)}"></label><div>${[['all','全部省份'],['wanted','想去'],['visited','已点亮']].map(([id,title])=>`<button class="chip ${provinceFilter===id?'active':''}" onclick="filterProvinces('${id}')">${title}</button>`).join('')}</div></div><div class="province-grid" id="provinceGrid"></div><p class="province-note">漫画是当地特色意象，不是实景复刻。玩法为出行灵感，开放、预约和线路以官方信息为准。已点亮状态来自照片 GPS 或手动选点。</p>`;drawProvinceCards();$('#provinceSearch').oninput=e=>{provinceQuery=e.target.value;drawProvinceCards()};if(!provinceGeo)passportData().then(data=>{provinceGeo=data;if(page==='wish')renderProvinceGuides()}).catch(()=>{})}
function drawProvinceCards(){const visited=visitedProvinceIds(),wanted=state.wantedProvinces||[],query=provinceQuery.trim();const list=provinceThemes.filter(p=>(!query||[p.name,...p.highlights,p.match.source].join(' ').includes(query))&&(provinceFilter==='all'||(provinceFilter==='wanted'?wanted.includes(p.id):visited.has(p.id))));$('#provinceGrid').innerHTML=list.length?list.map(p=>`<button class="province-card ${visited.has(p.id)?'is-visited':''}" onclick="openProvinceGuide('${p.id}')"><span class="province-card-art" style="${provinceArtCss(p)}"><strong>${p.name}</strong><i>${visited.has(p.id)?'已盖章':wanted.includes(p.id)?'想去':'待出发'}</i></span><span class="province-card-copy"><b>${p.highlights.join(' · ')}</b><small>看攻略 · 选漫画 · 留足迹</small></span></button>`).join(''):'<p class="empty">还没有匹配的省份，换个关键词试试。</p>'}
function filterProvinces(filter){provinceFilter=filter;renderProvinceGuides()}
function openProvinceGuide(id){const p=provinceThemes.find(p=>p.id===id);if(!p)return;let dialog=$('#provinceDialog');if(!dialog){dialog=document.createElement('dialog');dialog.id='provinceDialog';document.body.append(dialog)}const wanted=(state.wantedProvinces||[]).includes(id);dialog.innerHTML=`<div class="dialog-head"><h2>${p.name} · 出发攻略</h2><button aria-label="关闭省份攻略" onclick="document.querySelector('#provinceDialog').close()">✕</button></div><div class="province-guide-art" style="${provinceArtCss(p)}"></div><div class="province-highlights">${p.highlights.map(t=>`<span>${t}</span>`).join('')}</div><h3>这次怎么玩</h3><p>从「${p.highlights[0]}」或「${p.highlights[1]}」相关的开放景点中选一处，按体力安排一段游览，再留时间拍照与记录。路线不必塞满，一次留下一段完整回忆。</p><h3>四格拍照任务</h3><ol><li>远景：${p.shot}。</li><li>人物：拍下你在旅途中的一刻。</li><li>细节：找一个 ${p.highlights[0]} 相关的纹理或颜色。</li><li>收尾：留下当天最想记住的瞬间。</li></ol><p class="guide-practical">山区先看天气和开放公告；高原按身体状况安排行程；海岸留意潮汐。具体预约、交通和开放信息请查看本省官方文旅入口。</p><a class="official-link" href="${p.official}" target="_blank" rel="noopener noreferrer">${p.name}官方文旅信息</a><div class="province-guide-actions"><button class="primary" onclick="startProvinceRecord('${id}')">记录 / 打卡</button><button class="chip" onclick="tryProvincePrint('${id}')">用这省漫画冲印</button><button class="text-button" id="wantProvince" onclick="toggleWantedProvince('${id}')">${wanted?'已收藏 · 取消想去':'加入想去'}</button></div>`;dialog.showModal()}
function toggleWantedProvince(id){state.wantedProvinces||=[];const old=[...state.wantedProvinces];state.wantedProvinces=old.includes(id)?old.filter(p=>p!==id):[...old,id];if(!persist()){state.wantedProvinces=old;return}$('#wantProvince').textContent=state.wantedProvinces.includes(id)?'已收藏 · 取消想去':'加入想去';if(page==='wish')drawProvinceCards()}
function startProvinceRecord(id){const p=provinceThemes.find(p=>p.id===id);$('#provinceDialog').close();$('#add').onclick();tripForm.elements.place.value=p.name+' · ';tripForm.elements.place.focus()}
function tryProvincePrint(id){const p=provinceThemes.find(p=>p.id===id);$('#provinceDialog').close();provinceForPrint=p;go('studio');$('#printProvince').value=id;setPrintProvince(id);$('#printTitle').value=p.name+' · 我的旅行';paintCollage()}
const renderProvinceBase=render;
render=function(){renderProvinceBase();if(page==='wish'){$('#heading').textContent='省份攻略';$('#subtitle').textContent='看特色、选玩法，准备下一次出发。';renderProvinceGuides()}if(page==='map')passportData().then(data=>{provinceGeo=data}).catch(()=>{})};
navNames.wish='♡ 省份攻略';navNames.map='⌘ 足迹护照';navNames.journal='▤ 我的记录';
const provinceRoutes=[
'故宫周边与景山城市漫游|长城观景与山脊摄影|胡同街巷生活记录','海河沿岸建筑慢走|五大道街区摄影|古文化街细节观察','山海关长城观景|承德古建筑记录|太行山开放步道看山','平遥古城街巷漫游|大同石窟艺术观察|应县木塔建筑摄影','呼伦贝尔草原观景|阿尔山森林记录|响沙湾沙地摄影','沈阳故宫古建摄影|大连海岸慢走|丹东江畔城市漫游','长白山景区观景|延吉城市漫游|吉林雾凇季景观记录','哈尔滨建筑与冰雪摄影|伊春森林慢走|漠河城市与林地记录','外滩与黄浦江街景|苏州河沿岸慢走|老街区建筑细节摄影','苏州园林借景摄影|扬州瘦西湖慢走|南京城墙与古城记录','西湖湖畔慢走|安吉竹林观察|舟山海岸摄影','黄山景区奇松与云海|宏村徽派建筑记录|九华山景区山色观察','厦门海岸与街区漫游|永定或南靖土楼观察|武夷山景区山水摄影','景德镇陶瓷纹样记录|庐山景区云雾摄影|武功山开放步道看草甸','青岛栈桥与八大关漫游|泰山景区山色记录|济南泉水街巷观察','洛阳龙门石窟观察|开封古城街景记录|登封少林景区山色摄影','武汉黄鹤楼与长江江景|宜昌三峡景区观景|神农架景区森林记录','张家界景区峰林摄影|长沙城市漫游|凤凰古城街巷记录','广州骑楼与江景慢走|潮州古城建筑观察|珠海海岸漫游','桂林或阳朔山水观景|龙脊梯田景区摄影|北海海岸慢走','海口骑楼街区记录|万宁海岸摄影|三亚椰林与沙滩漫游','两江江岸与山城街巷|轨道交通城市摄影|武隆景区喀斯特观景','四姑娘山景区雪峰记录|成都城市与竹林漫游|九寨沟景区水色摄影','黄果树景区瀑布摄影|西江村寨建筑观察|荔波景区山水记录','大理洱海湖畔慢走|丽江古城建筑记录|元阳梯田景区观景','拉萨宫殿建筑观景|林芝景区山林摄影|高原湖泊景区记录','西安城墙与古城漫游|兵马俑博物馆观察|华山景区山色记录','敦煌石窟文化参观|鸣沙山景区沙丘摄影|张掖丹霞景区观景','青海湖开放区域观景|茶卡盐湖景区摄影|西宁城市与人文记录','中卫沙坡头景区观景|银川城市漫游|贺兰山景区山色摄影','伊犁草原景区观景|阿勒泰景区森林记录|吐鲁番绿洲人文漫游','阿里山景区森林记录|日月潭湖畔观景|台北城市街景摄影','维多利亚港江岸记录|山顶景区城市观景|电车沿线街道漫游','澳门历史城区慢走|大三巴建筑细节摄影|海滨街区与铺地纹样记录'];
provinceThemes.forEach((p,i)=>p.routes=provinceRoutes[i].split('|'));
const openProvinceBase=openProvinceGuide;
openProvinceGuide=function(id){openProvinceBase(id);const p=provinceThemes.find(p=>p.id===id),heading=[...$('#provinceDialog').querySelectorAll('h3')].find(h=>h.textContent==='这次怎么玩');if(heading){const paragraph=heading.nextElementSibling;paragraph.innerHTML=p.routes.map((route,i)=>`<span class="guide-route"><b>${['城市与人文','风景与镜头','探索与记录'][i]}</b>${esc(route)}</span>`).join('');paragraph.insertAdjacentHTML('afterend','<p class="guide-route-note">任选一项作为这一程的主题，不必一天走完。具体游览范围、预约和体力要求请查官方信息。</p>')}};
function renderProvincePassport(){if(page!=='map')return;const visited=visitedProvinceIds();let section=$('#provincePassport');if(!section){section=document.createElement('section');section.id='provincePassport';$('.layout')?.after(section)}section.innerHTML=`<div class="section-title"><div><span class="eyebrow">旅行护照 / 省份收集册</span><h2>我的省份印章 ${visited.size}/34</h2></div><button class="text-button" onclick="go('wish')">查看省份攻略</button></div><div class="province-passport-grid">${provinceThemes.map(p=>`<button class="province-passport-stamp ${visited.has(p.id)?'is-lit':''}" onclick="openProvinceGuide('${p.id}')"><span style="${provinceArtCss(p)}"></span><strong>${p.name}</strong><small>${visited.has(p.id)?'已到访 · 已盖章':'未到访'}</small></button>`).join('')}</div><p class="province-note">只记录你自己的脚步，初始示例不计入。照片带 GPS 或手动选点后，相应省份会自动点亮。</p>`}
const renderPassportCollectionBase=render;
render=function(){renderPassportCollectionBase();if(page==='map')passportData().then(data=>{provinceGeo=data;renderProvincePassport()}).catch(()=>{})};
