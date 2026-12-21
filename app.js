
const $=id=>document.getElementById(id);
const symbol=$('symbol');
const vision=$('vision');
const panel=$('panel');
const closePanel=$('closePanel');
const names=$('names');
const team=$('team');
const gap=$('gap');
const spacing=$('spacing');
const place=$('place');
const queue=$('queue');
const count=$('count');
const roster=$('roster');
const board=$('board');
const tools=$('tools');
const pan=$('pan');
const add=$('add');
const locate=$('locate');
const undo=$('undo');
const notice=$('notice');
const pct=$('pct');
const coords=$('coords');
const files=$('files');
const dataTitle=$('dataTitle');
const jsonText=$('jsonText');
const dataMsg=$('dataMsg');
const copyMap=$('copyMap');
const importMap=$('importMap');
const clearMap=$('clearMap');
const target=$('target');
const targetTitle=$('targetTitle');
const picker=$('picker');
const qInput=$('qInput');
const rInput=$('rInput');
const hint=$('hint');
const apply=$('apply');
const edit=$('edit');
const who=$('who');
const position=$('position');
const move=$('move');
const del=$('del');
const c=board.getContext('2d'),colors=['#66e6d2','#a2e782','#efa5ed','#ffe081','#ffb37c','#ff939b','#87c5ff','#ced8e0','#c8adff'],safe=['#56ccff','#ffe591','#f6a7dc','#fff47a','#ffae68','#ff9277','#91baff','#eee','#c2afff'],marks='ABCDEFGHI',styles=['Cyan','Lime','Magenta','Yellow','Orange','Red','Blue','Gray','Purple','Random'];
team.innerHTML=styles.map((s,i)=>'<option>'+ (marks[i]?marks[i]+' · ':'')+s+'</option>').join('');
let h=[],historyList=[],x=0,y=0,z=1,k,w,v,cb=false,mode=-1,sel,drag;
const pt=(q,r)=>[w/2+x+k*1.73205*(q+r/2),v/2+y+k*1.5*r],next=()=>names.value.split(',').map(s=>s.trim()).filter(Boolean);
function hex(a,b,r,fill,line){c.beginPath();for(let i=0;i<6;i++)c.lineTo(a+r*Math.sin(i*Math.PI/3),b+r*Math.cos(i*Math.PI/3));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=line;c.stroke()}
function draw(){w=board.clientWidth;v=board.clientHeight;let d=devicePixelRatio;board.width=w*d;board.height=v*d;c.scale(d,d);k=Math.min(w/102,v/89)*z;pct.textContent=Math.round(z*100)+'%';let pal=cb?safe:colors;
const rowLimit=(v/2+k)/(1.5*k),center=-y/(1.5*k);
for(let r=Math.max(-90,Math.ceil(center-rowLimit));r<=Math.min(90,center+rowLimit);r++){
const colLimit=(w/2+k)/(1.73205*k),mid=-x/(1.73205*k)-r/2;
for(let q=Math.max(-90,Math.ceil(mid-colLimit));q<=Math.min(90,mid+colLimit);q++){let [a,b]=pt(q,r),n=dist(q,r);if(a<-k||b<-k||a>w+k||b>v+k||n>90)continue;let t=n<=17?0:n<=35?1:2;hex(a,b,k,(cb?['#171e30','#565158','#14394f']:['#382632','#403b2c','#123837'])[t],['#593847','#62573c','#23504e'][t]);if(cb&&t<2){c.fillStyle='#ffffff63';if(t)c.fillRect(a-1,b-1,2,2);else{c.strokeStyle='#ffffff54';c.beginPath();c.moveTo(a-k*.45,b+k*.45);c.lineTo(a+k*.45,b-k*.45);c.stroke()}}}
}
function tag(a,b,s){c.font='bold 13px system-ui';c.textAlign='center';let l=c.measureText(s).width+18;c.fillStyle='#091320';c.beginPath();c.roundRect(a-l/2,b-12,l,24,6);c.fill();c.fillStyle='white';c.fillText(s,a,b+5)}
tur.forEach(([q,r],i)=>{for(let j=-3;j<=3;j++)for(let l=-3;l<=3;l++)if(dist(j,l)<=3)hex(...pt(q+j,r+l),k,cb?'#f4bb69':'#db796d','#733f42');tag(...pt(q,r),'T'+(i+1))});
h.forEach(([q,r,name,id])=>{let [a,b]=pt(q,r);for(let j=-1;j<=1;j++)for(let l=-1;l<=1;l++)if(dist(j,l)<=1)hex(...pt(q+j,r+l),k,pal[id],'#122437');hex(a,b,Math.max(12,k),pal[id],'#fff');c.fillStyle='#071425';c.font='bold 14px system-ui';c.fillText(marks[id],a,b+5);tag(a,b+Math.max(28,k*3+12),name.slice(0,14))})}
function refresh(){draw();count.textContent='HQs · '+h.length;roster.replaceChildren();h.forEach(([q,r,n,i],j)=>{let b=document.createElement('button');b.className='entry';b.innerHTML='<i style="background:'+(cb?safe:colors)[i]+'">'+marks[i]+'</i><span></span><small class=push>'+q+', '+r+' ›</small>';b.children[1].textContent=n;b.onclick=()=>openHQ(j);roster.append(b)});place.textContent='Place '+(next()[0]||'HQ')}
function openHQ(j){sel=j;who.textContent=h[j][2];position.textContent='Q '+h[j][0]+' · R '+h[j][1]+' · S '+(-h[j][0]-h[j][1]);edit.showModal()}
function setMode(m){mode=m;pan.setAttribute('aria-pressed',m===-1);add.setAttribute('aria-pressed',m!==-1);notice.textContent=m===-1?'':m===-2?'Tap a hex for '+next()[0]:'Move '+h[m][2]+' · Tap a destination';board.style.cursor=m===-1?'grab':'crosshair'}
function scale(f){let old=z;z=Math.max(.6,Math.min(12,z*f));x*=z/old;y*=z/old;draw()}
vision.onclick=()=>{cb=!cb;vision.setAttribute('aria-pressed',cb);refresh()};spacing.oninput=()=>gap.textContent=spacing.value+' hex'+(spacing.value==1?'':'es');names.oninput=()=>{refresh();setMode(-1);queue.textContent=''};pan.onclick=()=>setMode(-1);place.onclick=add.onclick=()=>{if(!next().length){panel.classList.add('open');queue.textContent='Enter a player name first.';names.focus();return}panel.classList.remove('open');setMode(-2);locate.focus()};
function save(){if(historyList.length>=100)historyList.shift();historyList.push([structuredClone(h),names.value,spacing.value])}
undo.onclick=()=>{if(!historyList.length){notice.textContent='Nothing to undo';return}[h,names.value,spacing.value]=historyList.pop();spacing.oninput();setMode(-1);refresh()};move.onclick=()=>{edit.close();panel.classList.remove('open');setMode(sel)};del.onclick=()=>{save();h.splice(sel,1);edit.close();setMode(-1);refresh()};
function cell(e){let r=(e.offsetY-v/2-y)/(1.5*k),q=(e.offsetX-w/2-x)/(1.73205*k)-r/2,s=-q-r,Q=Math.round(q),R=Math.round(r),S=Math.round(s),a=Math.abs(q-Q),b=Math.abs(r-R),f=Math.abs(s-S);if(a>b&&a>f)Q=-R-S;else if(b>f)R=-Q-S;return [Q,R]}
function tap(q,r){
if(mode===-1){let i=h.findIndex(([a,b])=>dist(q-a,r-b)<=1);if(i>=0)openHQ(i);return}
let err=collision(q,r,h,mode,Number(spacing.value));if(err){notice.textContent=err+' · Try another hex';return}save();if(mode>=0){h[mode].splice(0,2,q,r);setMode(-1)}else{let a=next(),i=team.selectedIndex;h.push([q,r,a.shift(),i===9?Math.floor(Math.random()*9):i]);names.value=a.join(', ');setMode(a.length?-2:-1)}refresh()};
window.onresize=draw;window.onkeydown=e=>{if(document.querySelector("dialog[open]"))return;if(e.key==='Escape'){setMode(-1);panel.classList.remove('open')}};refresh();

function showData() {
    jsonText.value = exportPlan(h,Number(spacing.value));
    dataMsg.textContent = '';
    files.showModal();
}
copyMap.onclick = async () => {
    jsonText.value = exportPlan(h,Number(spacing.value));
    try {
        await navigator.clipboard.writeText(jsonText.value);
        dataMsg.textContent = 'Map copied.';
    } catch {
        jsonText.select();
        dataMsg.textContent = 'Copy the selected JSON manually.';
    }
};
function replacePlan(players,gapValue) {
    save();
    h = players;
    spacing.value = gapValue;
    spacing.oninput();
    files.close();
    setMode(-1);
    x=y=0;
    z=1;
    refresh();
}
importMap.onclick = () => {
    try {
        const plan = parsePlan(jsonText.value);
        if (!h.length || confirm('Replace existing HQs with the imported map?'))
            replacePlan(plan.players,plan.spacing);
    } catch (error) {
        dataMsg.textContent = error instanceof SyntaxError ? 'Invalid JSON.' : error.message;
    }
};
clearMap.onclick = () => {
    if (confirm('Clear all HQs? The three turrets will remain.')) replacePlan([],spacing.value);
};

locate.onclick = () => {
    hint.textContent = mode===-1 ? 'Center on a hex.' : notice.textContent;
    apply.textContent = mode===-1 ? 'Center map' : mode===-2 ? 'Place HQ' : 'Move HQ';
    target.showModal();
    qInput.focus();
};
picker.onsubmit = event => {
    event.preventDefault();
    const q = Number(qInput.value), r = Number(rInput.value);
    if (dist(q,r)>90) {hint.textContent='Outside map.';return;}
    if (mode!==-1) {
        const error=collision(q,r,h,mode,Number(spacing.value));
        if (error) {hint.textContent=error;return;}
        tap(q,r);
    }
    target.close();
    x=-k*1.73205*(q+r/2);
    y=-k*1.5*r;
    draw();
};

const fingers = new Map();
let frame = 0;
function scheduleDraw() {
    if (!frame) frame=requestAnimationFrame(()=>{frame=0;draw()});
}
function gesture() {
    const [a,b]=fingers.values();
    if (!b) return [...a,0];
    return [(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])];
}
function transform(ax,ay,bx,by,factor) {
    const old=z;
    z=Math.max(.6,Math.min(12,z*factor));
    x=bx-w/2+(x-ax+w/2)*z/old;
    y=by-v/2+(y-ay+v/2)*z/old;
    scheduleDraw();
}
board.onwheel=e=>{
    e.preventDefault();
    transform(e.offsetX,e.offsetY,e.offsetX,e.offsetY,e.deltaY>0?.9:1/.9);
};
board.onpointerdown=e=>{
    if(e.button!==0)return;
    board.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId,[e.offsetX,e.offsetY]);
    drag=fingers.size===1?[e.offsetX,e.offsetY]:null;
};
board.onpointermove=e=>{
    const [q,r]=cell(e);
    coords.textContent='Q '+q+' · R '+r+' · S '+(-q-r);
    if(!fingers.has(e.pointerId))return;
    const [a,b,d]=gesture();
    fingers.set(e.pointerId,[e.offsetX,e.offsetY]);
    const [u,t,l]=gesture();
    if(drag && Math.hypot(u-drag[0],t-drag[1])>6)drag=null;
    transform(a,b,u,t,d && l ? l/d : 1);
};
board.onpointerup=e=>{
    if(!fingers.delete(e.pointerId))return;
    if(drag && Math.hypot(e.offsetX-drag[0],e.offsetY-drag[1])<=6)tap(...cell(e));
    drag=null;
};
board.onpointercancel=board.onlostpointercapture=e=>{
    if(fingers.delete(e.pointerId))drag=null;
};
