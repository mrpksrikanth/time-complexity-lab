const byId = id => document.getElementById(id);
function element(tag, label) {
    const node = document.createElement(tag);
    node.textContent = label;
    return node;
}
function button(label, action) {
    const node = element('button', label);
    node.onclick = action;
    return node;
}
function example([title, code, solution]) {
    const card = document.createElement('article');
    const reveal = document.createElement('details');
    const summary = element('summary','Show Solution');
    reveal.append(summary, element('p',solution));
    reveal.ontoggle = () => summary.textContent = reveal.open ? 'Hide Solution' : 'Show Solution';
    card.append(element('h3',title),element('pre',code),reveal);
    return card;
}
byId('loops').append(example(iterative[1]),example(iterative[5]));
byId('calls').append(example(recursive[0]),example(['Count halvings','int halves(int n) {\n    if (n <= 1) return 0;\n    return 1 + halves(n / 2);\n}','At n = 16 the calls visit 16, 8, 4, 2 and 1. Each level costs Θ(1). T(n) = T(⌊n/2⌋) + Θ(1) gives Θ(log n).']));
function mark(parent, selected) {
    for (const item of parent.children) item.setAttribute('aria-pressed',String(item === selected));
}
function choose(group, tab) {
    mark(byId('tabs'),tab);
    byId('viewer').replaceChildren();
    byId('bank').replaceChildren();
    for (const item of group) {
        const pick = button(item[0],() => {
            mark(byId('bank'),pick);
            byId('viewer').replaceChildren(example(item));
            byId('viewer').scrollIntoView({block:'nearest'});
        });
        byId('bank').append(pick);
    }
}
for (const [name,group] of [['Iterative · 15',iterative],['Recursive · 15',recursive]]) {
    const tab = button(name,() => choose(group,tab));
    byId('tabs').append(tab);
}
byId('tabs').firstChild.click();
const colors = ['#246b54','#ae5026','#4151ac','#80366d'];
const growth = [['1',x=>1],['log₂ n',Math.log2],['n',x=>x],['n²',x=>x*x]];
const bounds = [['2n',x=>2*x],['2n + 3',x=>2*x+3],['5n',x=>5*x]];
let inputSize = 8;
function chart(id,series,n) {
    const c = byId(id), w = c.clientWidth, h = 215, ratio = devicePixelRatio || 1;
    c.width = w*ratio; c.height = h*ratio;
    const ctx = c.getContext('2d'); ctx.scale(ratio,ratio);
    const max = Math.max(...series.map(([,fn])=>fn(n)));
    const px = x=>40+(x-1)/(n-1)*(w-55), py = y=>185-y/max*167;
    ctx.font='13px system-ui';ctx.fillStyle='#31483d';
    for (const v of [0,max/2,max]) {
        ctx.strokeStyle='#cad9ce';ctx.beginPath();ctx.moveTo(40,py(v));ctx.lineTo(w-15,py(v));ctx.stroke();ctx.fillText(v,3,py(v)+4);
    }
    ctx.fillText('1',36,208);ctx.fillText('input size n',w/2-30,208);ctx.fillText(n,w-25,208);
    series.forEach(([,fn],i)=>{
        ctx.strokeStyle=colors[i];ctx.lineWidth=2.6;ctx.beginPath();
        for(let x=1;x<=n;x++) { if(x===1) ctx.moveTo(px(x),py(fn(x))); else ctx.lineTo(px(x),py(fn(x))); }
        ctx.stroke();
    });
}
for(const [id,set] of [['growthKey',growth],['boundKey',bounds]]) {
    set.forEach(([label],i)=>{ const key=element('b','━ '+label);key.style.color=colors[i];byId(id).append(key); });
}
function redraw(){chart('growth',growth,inputSize);chart('bounds',bounds,8);}
for(const n of [4,8,16]) {
    const pick=button('n = '+n,()=>{inputSize=n;mark(byId('sizes'),pick);redraw();byId('counts').textContent='At n = '+n+' · '+Math.log2(n)+' halvings · '+n+' checks · '+n*n+' pairs';});
    byId('sizes').append(pick);
}
byId('sizes').children[1].click();
window.addEventListener('resize',redraw);
