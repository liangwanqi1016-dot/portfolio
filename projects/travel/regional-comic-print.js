function regionalPrintPalette(province=provinceForPrint){
 const look=province?.look||localLook.id;
 const palettes={siguniang:{paper:'#f3f9fc',ink:'#23435e',title:'#cce9f4'},coast:{paper:'#f3fbfd',ink:'#174e69',title:'#bdebf3'},bamboo:{paper:'#f5faf0',ink:'#2b5747',title:'#dcebc9'},wugong:{paper:'#f8faef',ink:'#416044',title:'#e3edba'},huangshan:{paper:'#f4f8fb',ink:'#34536a',title:'#d1e5ed'},lake:{paper:'#f3faf7',ink:'#285b5b',title:'#d1ede5'},desert:{paper:'#fff7eb',ink:'#78523c',title:'#f8ddaa'},meadow:{paper:'#f5f9ed',ink:'#41613d',title:'#dce9b8'},forest:{paper:'#f0f8f2',ink:'#2e554e',title:'#cce6d7'}};
 if(province?.id==='110000')return {paper:'#fff7ee',ink:'#673f39',title:'#f4d6b0'};
 if(province?.id==='360000')return {paper:'#f6f9ff',ink:'#234e91',title:'#dbe7fa'};
 return palettes[look]||palettes.siguniang;
}
const quietPaperBeforeRegional=chosenQuietPaper;
chosenQuietPaper=function(){const base=quietPaperBeforeRegional(),palette=regionalPrintPalette(),style=currentBoothStyle();if(style.id==='ink')return {...base,paper:'#fcfcf8',ink:'#263747',accent:'#667581'};if(style.id==='film')return {...base,paper:'#fbf0dd',ink:palette.ink,accent:palette.title};return {...base,paper:palette.paper,ink:palette.ink,accent:palette.title}};
// The rich regional comic is an explicit alternative to the quiet photo papers.
const prepareQuietPhotoFrame=prepareIntegratedFrame;
prepareIntegratedFrame=async function(id){
 const province=provinceForPrint||provinceThemes.find(p=>p.look===localLook.id)||provinceThemes[0];
 const canvas=document.createElement('canvas');canvas.width=1000;canvas.height=1560;const ctx=canvas.getContext('2d'),palette=regionalPrintPalette(province);
 if(province.id==='510000'){
  const bg=await loadCanvasImage('assets/sichuan-comic-rebuilt.png'),scale=Math.max(1000/bg.width,1560/bg.height);ctx.drawImage(bg,(1000-bg.width*scale)/2,(1560-bg.height*scale)/2,bg.width*scale,bg.height*scale);
 }else{
  const index=provinceThemes.findIndex(p=>p.id===province.id),atlas=Math.floor(index/6),slot=index%6,image=await loadCanvasImage('assets/province-refresh/atlas-'+atlas+'.png'),sw=image.width/3,sh=image.height/2,sx=slot%3*sw,sy=Math.floor(slot/3)*sh,scale=Math.max(1000/sw,1560/sh),cropW=1000/scale,cropH=1560/scale;ctx.drawImage(image,sx+(sw-cropW)/2,sy+(sh-cropH)/2,cropW,cropH,0,0,1000,1560);
 }
 // Atmospheric fades are part of the page, with no extra title plaque or photo borders.
 const fade=ctx.createLinearGradient(0,60,0,330);fade.addColorStop(0,'#f5fcff00');fade.addColorStop(.5,'#f5fcffde');fade.addColorStop(.7,'#f5fcffde');fade.addColorStop(1,'#f5fcff00');ctx.fillStyle=fade;ctx.fillRect(0,60,1000,270);
 const bottom=ctx.createLinearGradient(0,1380,0,1560);bottom.addColorStop(0,'#fffdf000');bottom.addColorStop(1,'#fffdf0ef');ctx.fillStyle=bottom;ctx.fillRect(0,1380,1000,180);
 const holes=[[50,330],[510,330],[50,810],[510,810]].map(([x,y])=>{const hole=solidQuietHole(x,y,440);ctx.fillStyle='#fff';ctx.fillRect(x,y,440,440);return hole});
 let panda,foreground;
 const index=provinceThemes.findIndex(p=>p.id===province.id),atlas=Math.floor(index/6),slot=index%6;
 if(province.id==='510000')panda=await loadCanvasImage('assets/sichuan-panda-foreground.png');
 else foreground=await loadCanvasImage('assets/province-foregrounds/atlas-'+atlas+'.png');
 const drawForeground=target=>{
  if(panda){const width=650,height=width*panda.height/panda.width;target.drawImage(panda,-65,1490-height,width,height);return}
  if(!foreground)return;
  const sw=foreground.width/3,sh=foreground.height/2,scale=Math.max(1000/sw,1560/sh),cropW=1000/scale,cropH=1560/scale;
  target.save();target.beginPath();holes.forEach(h=>target.rect(h.x,h.y,h.w,h.h));target.clip();target.drawImage(foreground,slot%3*sw+(sw-cropW)/2,Math.floor(slot/3)*sh+(sh-cropH)/2,cropW,cropH,0,0,1000,1560);target.restore();
 };

 return {canvas,holes,drawForeground,foregroundLayer:!!(panda||foreground),title:{x:50,y:160,w:900,h:110},footer:{x:65,y:1490,w:870,h:50},whitePlaceholder:!uploaded.length,fullProvince:true,nativeTitle:false,noTitlePlate:true,singleTitle:true,ink:palette.ink,paper:palette.paper,composition:'regional-comic-rebuilt',backgroundId:province.id+':rebuilt',motifCount:2,decorCoverage:0};

};
const duplicateComicIndex=boothStyles.findIndex(s=>s.id==='comic');
if(duplicateComicIndex>=0)boothStyles.splice(duplicateComicIndex,1);
if(state.boothStyle==='comic'){state.boothStyle='collage';persist()}
boothStyles.find(s=>s.id==='collage').name='地域漫画四格';
boothStyles.find(s=>s.id==='collage').detail='当地地标 · 山海画卷 · 照片嵌入分镜';
render();
function useBeijingComicBackground(){setBoothStyle('collage');const select=document.querySelector('#printProvince');if(select)select.value='110000';setPrintProvince('110000')}
let applyReferenceBackground=state.comicBackgroundReference!==1;
if(applyReferenceBackground){state.boothStyle='collage';state.comicBackgroundReference=1;persist()}
const renderWithRegionalBackground=render;
render=function(){renderWithRegionalBackground();if(page==='studio'){const board=document.querySelector('.booth-style-board');if(board){const button=document.createElement('button');button.type='button';button.className='chip';button.style.marginTop='18px';button.textContent='使用北京漫画背景 · 故宫 / 石狮 / 玉兰';button.onclick=useBeijingComicBackground;board.append(button)}if(applyReferenceBackground){applyReferenceBackground=false;useBeijingComicBackground()}}};
render();
