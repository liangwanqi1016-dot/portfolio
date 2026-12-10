// Small geographic annotations sit below real travel routes, never pretending to be visits.
const terrainSymbols={mountain:'<path d="M2 18L11 3L18 14L23 7L30 18ZM8 8L11 3L15 10M19 12L23 7L26 12"/>',dune:'<path d="M1 18Q10 4 20 18M12 18Q21 7 31 18M7 18Q10 14 13 18"/>',forest:'<path d="M4 18V5M0 11L4 5L8 11M1 15L4 10L7 15M16 18V2M10 10L16 2L22 10M11 15L16 7L21 15M28 18V8M24 13L28 8L32 13"/>',grass:'<path d="M5 18Q5 9 1 6M5 18Q6 6 10 3M5 18Q10 11 14 11M21 18Q20 8 16 6M21 18Q23 5 27 3M21 18Q27 12 31 12"/>',wave:'<path d="M1 8Q5 2 9 8T17 8T25 8T33 8M1 16Q5 10 9 16T17 16T25 16T33 16"/>'};
let terrainObserver;
const mapBeforeTerrain=upgradeMap;
upgradeMap=function(){
 mapBeforeTerrain();if(!realMap||!document.querySelector('#realMap'))return;
 terrainObserver?.disconnect();const map=realMap,node=document.querySelector('#realMap');map.createPane('terrainDecor');map.getPane('terrainDecor').style.zIndex=430;map.getPane('terrainDecor').style.pointerEvents='none';
 const china=[[[33,89],'青藏高原','mountain'],[[39,82],'塔克拉玛干','dune'],[[44,113],'草原','grass'],[[48,128],'林海','forest'],[[25,109],'喀斯特','mountain'],[[26,126],'东海','wave']];
 const world=[[[44,-111],'洛基山','mountain'],[[-13,-60],'雨林','forest'],[[23,15],'撒哈拉','dune'],[[-24,135],'荒原','grass'],[[-9,-145],'太平洋','wave']];
 const layer=items=>L.layerGroup(items.map(([coords,label,type])=>L.marker(coords,{pane:'terrainDecor',interactive:false,keyboard:false,icon:L.divIcon({className:'terrain-motif motif-'+type,html:'<span aria-hidden="true"><svg viewBox="0 0 34 22">'+terrainSymbols[type]+'</svg><small>'+label+'</small></span>',iconSize:[66,35],iconAnchor:[33,17]})})));
 const chinaLayer=layer(china),worldLayer=layer(world);const update=()=>{const isWorld=node.dataset.view==='world';if(map.hasLayer(chinaLayer))map.removeLayer(chinaLayer);if(map.hasLayer(worldLayer))map.removeLayer(worldLayer);if(isWorld||map.getZoom()<5)(isWorld?worldLayer:chinaLayer).addTo(map)};
 terrainObserver=new MutationObserver(update);terrainObserver.observe(node,{attributes:true,attributeFilter:['data-view']});map.on('zoomend',update);update();
};
