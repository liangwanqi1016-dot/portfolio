// Comic layers are composited into the photo pixels of the exported canvas.
const defaultPanelSpeech=['出发，去看山海。','把这一刻，留下。','一段自己的旅程。','今天，记到这里。'];
function mountPhotoComicControls(){
 const saved=boothDraft,enabled=saved?.embedded??state.embedComic!==false,regional=saved?.regional??state.embedRegion!==false;
 const holder=document.createElement('fieldset');holder.id='photoComicControls';holder.className='photo-comic-controls';holder.innerHTML=`<legend>把漫画融进照片</legend><label class="comic-check"><input id="embedComic" type="checkbox" ${enabled?'checked':''}><span>对话气泡与漫画线条</span></label><label class="comic-check"><input id="embedRegion" type="checkbox" ${regional?'checked':''}><span>当地特色漫画印章</span></label><p>元素放在照片边角。可修改气泡文字，清空某一格即可隐藏该格气泡。</p><div class="panel-speech-fields">${['第一格','第二格','第三格','第四格'].map((name,i)=>`<label>${name}旁白<input id="panelSpeech${i}" maxlength="20" value="${esc(saved?.bubbles?.[i]??defaultPanelSpeech[i])}" placeholder="留空不显示气泡"></label>`).join('')}</div>`;
 $('#caption').closest('label').after(holder);$('#embedComic').onchange=e=>{state.embedComic=e.target.checked;persist();paintCollage()};$('#embedRegion').onchange=e=>{state.embedRegion=e.target.checked;persist();paintCollage()};holder.querySelectorAll('.panel-speech-fields input').forEach(input=>input.oninput=paintCollage);mountActivityControls(holder);syncBoothLayout();
}
function readPhotoComicControls(){return {enabled:$('#embedComic')?.checked??true,regional:$('#embedRegion')?.checked??true,activities:readActivityChoices(),bubbles:Array.from({length:4},(_,i)=>$('#panelSpeech'+i)?.value??defaultPanelSpeech[i])}}
function syncBoothLayout(){const select=$('#boothLayout');if(!select)return;select.disabled=false;const holder=$('.local-preview');if(holder)holder.classList.toggle('is-comic-strip',select.value==='strip')}
function mangaLines(ctx,text,maxWidth){const lines=[];let line='';for(const character of Array.from(text)){if(line&&ctx.measureText(line+character).width>maxWidth){lines.push(line);line=character}else line+=character}if(line)lines.push(line);return lines.slice(0,2)}
function drawEmbeddedComic(ctx,x,y,size,index,style,embedding){
 if(!embedding)return;const ink=style.id==='film'?'#344735':style.ink;
 ctx.save();ctx.beginPath();ctx.rect(x,y,size,size);ctx.clip();
 if(embedding.enabled){
  const text=embedding.bubbles[index].trim();if(text){const font=size>450?22:18,bw=size*.63,bx=x+(index%2?size-bw-15:15),by=y+17;ctx.font='600 '+font+'px sans-serif';const lines=mangaLines(ctx,text,bw-30),bh=lines.length*(font+8)+23;ctx.fillStyle='#fffdf3f5';ctx.strokeStyle=ink;ctx.lineWidth=2.7;ctx.beginPath();ctx.roundRect(bx,by,bw,bh,15);ctx.fill();ctx.stroke();ctx.beginPath();const tailX=bx+(index%2?bw-55:38);ctx.moveTo(tailX,by+bh-2);ctx.lineTo(tailX+5,by+bh+18);ctx.lineTo(tailX+26,by+bh-2);ctx.fill();ctx.stroke();ctx.fillStyle='#fffdf3';ctx.fillRect(tailX+3,by+bh-4,20,5);ctx.fillStyle=ink;ctx.textAlign='left';lines.forEach((line,i)=>ctx.fillText(line,bx+15,by+font+12+i*(font+8)))}
  ctx.strokeStyle=ink;ctx.globalAlpha=.65;ctx.lineWidth=1.8;for(let i=0;i<4;i++){const px=x+size-8-i*9,py=y+size*.33+i*17;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-13,py+14);ctx.stroke()}ctx.globalAlpha=1;const starX=x+28,starY=y+size-36;ctx.strokeStyle=style.id==='ink'?ink:'#d9b15d';ctx.lineWidth=2.7;ctx.beginPath();ctx.moveTo(starX-12,starY);ctx.lineTo(starX+12,starY);ctx.moveTo(starX,starY-14);ctx.lineTo(starX,starY+14);ctx.stroke();
 }
 if(embedding.activities?.length){const id=embedding.activities[index%embedding.activities.length];drawActivitySticker(ctx,id,x+50,y+size-53,size*.28,style,embedding.atlas)}
 if(embedding.regional)drawRegionStamp(ctx,embedding.look,x+size-56,y+size-57,size*.30,style,embedding.atlas);
 ctx.restore();
}
