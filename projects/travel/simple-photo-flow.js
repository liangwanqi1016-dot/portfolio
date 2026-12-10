let photoPositions=Array.from({length:4},()=>({zoom:1,x:0,y:0}));
const fillPhotoBeforeAdjustment=fillIntegratedPhoto;
fillIntegratedPhoto=function(ctx,image,hole,filter,overlap,illustrated){

 const p=photoPositions[hole.photoIndex||0],scale=Math.max(hole.w/image.width,hole.h/image.height)*p.zoom,w=image.width*scale,h=image.height*scale;
 ctx.save();ctx.beginPath();ctx.rect(hole.x,hole.y,hole.w,hole.h);ctx.clip();ctx.drawImage(image,hole.x+(hole.w-w)/2+p.x*(w-hole.w)/2,hole.y+(hole.h-h)/2+p.y*(h-hole.h)/2,w,h);ctx.restore();
};
const renderBeforeSimplePhotos=render;
render=function(){renderBeforeSimplePhotos();if(page!=='studio')return;
 const panel=document.querySelector('.local-studio .panel');if(!panel)return;
 document.querySelector('.booth-style-board').hidden=true;

 Array.from(panel.children).forEach(child=>{const keep=child.contains(document.querySelector('#printProvince'))||child.contains(document.querySelector('#studioPhotos'))||child.id==='download'||child.id==='sharePrint';if(!keep)child.hidden=true});
 const heading=document.createElement('h2');heading.textContent='选个省份，上传就出片';panel.prepend(heading);
 const styleLabel=document.createElement('label');styleLabel.textContent='底片风格';const styleSelect=document.createElement('select');styleSelect.setAttribute('aria-label','选择底片风格');styleSelect.innerHTML=boothStyles.map(s=>`<option value="${s.id}" ${currentBoothStyle().id===s.id?'selected':''}>${s.name}</option>`).join('');styleSelect.onchange=()=>{setBoothStyle(styleSelect.value);mountQuietPaperControls();paintCollage()};styleLabel.append(styleSelect);heading.after(styleLabel);
 const province=document.querySelector('#printProvince');if(!province.value){province.value='110000';provinceForPrint=provinceThemes.find(p=>p.id==='110000')}
 const title=document.querySelector('#printTitle');if(title){title.closest('label').hidden=false;title.value=(!state.fourCustomTitle||state.fourCustomTitle==='我的人生四格')?'我的25号底片':state.fourCustomTitle;title.placeholder='给这段旅程取个名字';title.oninput=()=>{state.fourCustomTitle=title.value;paintCollage()}}
 const meta=document.createElement('details');meta.className='simple-photo-adjust';meta.innerHTML='<summary>地点与日期（自动读取，可修改）</summary><label>地点<input id="fourPlace" maxlength="60"></label><label>日期<input id="fourDate" type="date"></label><p id="fourLocationStatus" class="muted">优先读取照片定位；没有定位时使用所选省份。</p>';panel.insertBefore(meta,document.querySelector('#download'));
 const place=meta.querySelector('#fourPlace'),date=meta.querySelector('#fourDate'),status=meta.querySelector('#fourLocationStatus');place.value=provinceThemes.find(p=>p.id===province.value)?.name||'';date.value=new Date().toLocaleDateString('sv-SE');place.oninput=date.oninput=paintCollage;
 const changeProvince=province.onchange;province.onchange=e=>{if(changeProvince)changeProvince(e);place.value=provinceThemes.find(p=>p.id===province.value)?.name||'';paintCollage()};
 const uploader=document.querySelector('#studioPhotos');uploader.onchange=async e=>{try{const files=Array.from(e.target.files);uploaded=await readFiles(files);photoPositions=Array.from({length:4},()=>({zoom:1,x:0,y:0}));pictureCache={key:'',promise:null};status.textContent='照片没有定位，地点使用所选省份，可自行修改。';
 if(files[0]&&window.exifr){try{const gps=await exifr.gps(files[0]);if(gps){const data=await passportData(),region=locateRegion([gps.latitude,gps.longitude],data);place.value=region.name||region.countryName||place.value;if(region.provinceKey){province.value=region.provinceKey;setPrintProvince(region.provinceKey)}status.textContent='已从照片定位读取地点，可自行修改。'}const info=await exifr.parse(files[0],['DateTimeOriginal']);if(info?.DateTimeOriginal){const d=new Date(info.DateTimeOriginal);if(!isNaN(d))date.value=d.toLocaleDateString('sv-SE')}}catch{status.textContent='未能读取照片地点或日期，可自行修改。'}}paintCollage()}catch{toast('照片读取失败，请换一张试试')}};

 const adjust=document.createElement('details');adjust.className='simple-photo-adjust';adjust.innerHTML='<summary>调整照片位置（可选）</summary><label>选择照片<select id="adjustPhotoIndex">'+[1,2,3,4].map((n,i)=>`<option value="${i}">第 ${n} 张</option>`).join('')+'</select></label><label>缩放<input id="adjustZoom" type="range" min="1" max="3" step="0.01" value="1"></label><label>左右移动<input id="adjustX" type="range" min="-1" max="1" step="0.01" value="0"></label><label>上下移动<input id="adjustY" type="range" min="-1" max="1" step="0.01" value="0"></label><button type="button" class="chip" id="resetPhotoPosition">还原这张照片</button>';
 panel.insertBefore(adjust,document.querySelector('#download'));
 const fields={zoom:adjust.querySelector('#adjustZoom'),x:adjust.querySelector('#adjustX'),y:adjust.querySelector('#adjustY')},index=adjust.querySelector('#adjustPhotoIndex');
 const sync=()=>Object.entries(fields).forEach(([key,input])=>input.value=photoPositions[+index.value][key]);index.onchange=sync;
 Object.entries(fields).forEach(([key,input])=>input.oninput=()=>{photoPositions[+index.value][key]=Number(input.value);paintCollage()});
 adjust.querySelector('#resetPhotoPosition').onclick=()=>{photoPositions[+index.value]={zoom:1,x:0,y:0};sync();paintCollage()};
 paintCollage();
};
render();
