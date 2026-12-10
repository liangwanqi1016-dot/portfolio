// One visual family, a different host for each chapter, always landscape.
const sectionCast={journal:{label:'旅行记录 / 手账旅行家',title:'把日子，<br>画成冒险！',text:'山海是番外，日常也是主场。',art:'journal',alt:'珊瑚色外套的马尾旅行家写旅行手账'},map:{label:'足迹护照 / 航线收藏家',title:'我的山海，<br>一站一章！',text:'把走过的地方，收进旅行护照。',art:'passport',alt:'橙衣短发旅行家展示航线手机与护照'},studio:{label:'25号底片 / 旅行摄影师',title:'这次的主角，<br>当然是你！',text:'选个省份，上传照片，留下四格。',art:'studio',alt:'银发摄影师展示四格照片与相机'},wish:{label:'省份攻略 / 山海向导',title:'下一站，<br>换个地图！',text:'34 个地域主题，挑一站去看看。',art:'guide',alt:'戴青色帽子的辫发向导展开旅行地图'},explore:{label:'出游灵感 / 户外探索者',title:'去山海里，<br>冒个泡！',text:'徒步、看海、露营，找到你的玩法。',art:'explore',alt:'紫发户外探索者手持望远镜指向远方'}};
function castBanner(key){const c=sectionCast[key],src=c.art==='passport'?'assets/passport-phone-anime.png':'assets/cast-'+c.art+(c.art==='journal'?'-v2':'')+'.png';return `<section class="cast-banner cast-${key}" aria-label="${c.label}"><div class="cast-copy"><span>${c.label}</span><h2>${c.title}</h2><p>${c.text}</p></div><div class="cast-portrait"><img src="${src}" alt="${c.alt}"></div></section>`}
const heroBeforeSectionCast=friendHero;
friendHero=function(){const prior=heroBeforeSectionCast(),index=prior.indexOf('<div class="quest-shortcuts"');return castBanner('journal')+(index>=0?prior.slice(index):'')};
passportSummary=function(){return castBanner('map')+'<div class="cast-passport-meta"><span>我的真实足迹</span><div class="passport-numbers" id="passportNumbers">正在读取旅行记录…</div></div>'};
const renderBeforeSectionCast=render;
render=function(){renderBeforeSectionCast();if(page==='studio'){const old=document.querySelector('.studio-anime-banner');if(old)old.outerHTML=castBanner('studio')}if(page==='wish'||page==='explore'){const old=document.querySelector('.section-comic-banner');if(old)old.outerHTML=castBanner(page)}};
render();
