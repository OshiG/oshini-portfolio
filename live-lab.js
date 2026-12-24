/*
 * Oshini Gunarathna | Interactive visualization laboratory.
 * No data, metrics or project findings are fabricated or retrieved.
 * Everything below is locally GENERATED synthetic demonstration data.
 * The particles and plots animate in real-time in the browser.
 */
(() => {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  let seed = 381104;
  const rand = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
  const gauss = () => Math.sqrt(-2 * Math.log(Math.max(1e-8,rand()))) * Math.cos(Math.PI * 2 * rand());
  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
  const TAU = Math.PI * 2;
  const colors = ['#7ceee0', '#b7a7ff', '#ffb9d6', '#f8d998'];

  function highDpi(canvas) {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
    }
    const ctx = canvas.getContext('2d', { alpha: true });
    if (ctx) ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return {ctx, w, h};
  }

  /* 3D-inspired neural constellation behind the existing actual portrait. */
  const neuralCanvas = document.getElementById('hero-neural');
  const heroComposition = document.getElementById('hero-composition');
  const neural = neuralCanvas && heroComposition ? highDpi(neuralCanvas) : null;
  const fieldNodes = Array.from({length:62},(_,i) => {
    const lat = Math.acos(1-2*(i+.5)/62);
    const lng = Math.PI * (1 + Math.sqrt(5)) * i;
    return {
      x: Math.sin(lat)*Math.cos(lng),
      y: Math.sin(lat)*Math.sin(lng),
      z: Math.cos(lat),
      phase: rand()*TAU,
      size: rand()*1.5+.7
    };
  });
  let heroVisible = true;
  let mouseX = 0, mouseY = 0;
  if (finePointer && heroComposition) {
    heroComposition.addEventListener('pointermove', e => {
      const b = heroComposition.getBoundingClientRect();
      mouseX = ((e.clientX-b.left)/b.width-.5)*2;
      mouseY = ((e.clientY-b.top)/b.height-.5)*2;
    }, {passive:true});
    heroComposition.addEventListener('pointerleave', () => { mouseX = 0; mouseY = 0; });
  }
  function renderNeural(time) {
    if (!neuralCanvas) return;
    const {ctx,w,h} = highDpi(neuralCanvas);
    if (!ctx) return;
    ctx.clearRect(0,0,w,h);
    const radius = Math.min(w,h)*.39;
    const x0 = w*.52, y0 = h*.48;
    const spin = time*.00010 + mouseX*.16;
    const tilt = -.30 + Math.sin(time*.00012)*.12 - mouseY*.15;
    const sn = Math.sin(spin), cs = Math.cos(spin);
    const st = Math.sin(tilt), ct = Math.cos(tilt);
    const projected = fieldNodes.map(n => {
      const ax=n.x*cs-n.z*sn, az=n.x*sn+n.z*cs;
      const by=n.y*ct-az*st, bz=n.y*st+az*ct;
      const perspective = 1.12 + bz*.18;
      return {x:x0+ax*radius*perspective, y:y0+by*radius*perspective,z:bz,phase:n.phase,size:n.size};
    });
    ctx.save();
    ctx.globalCompositeOperation='screen';
    for(let i=0;i<projected.length;i++) {
      const a=projected[i];
      for(let j=i+1;j<projected.length;j++) {
        const b=projected[j];
        const dx=a.x-b.x,dy=a.y-b.y;
        const d=dx*dx+dy*dy;
        if(d>5500 || d<250) continue;
        const alpha = (1-d/5500) * (.12 + Math.max(0,(a.z+b.z)*.075));
        ctx.strokeStyle=`rgba(136,188,255,${alpha})`;
        ctx.lineWidth=.7;
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
        if((i+j)%21===0) {
          const progress=(time*.00017 + (i*17+j*11)*.07)%1;
          const bx=a.x+(b.x-a.x)*progress,by=a.y+(b.y-a.y)*progress;
          ctx.fillStyle='rgba(123,244,226,.86)';
          ctx.beginPath();ctx.arc(bx,by,1.8,0,TAU);ctx.fill();
        }
      }
    }
    projected.forEach((p,i) => {
      const alpha=.22+(.5+.5*Math.sin(time*.0014+p.phase))*.35 + (p.z+1)*.11;
      ctx.fillStyle=i%4===0?`rgba(224,178,255,${alpha})`:`rgba(113,240,227,${alpha})`;
      ctx.beginPath();ctx.arc(p.x,p.y,p.size*(1+.15*Math.sin(time*.002+p.phase)),0,TAU);ctx.fill();
      if(i%11===0){ctx.strokeStyle=`rgba(132,210,243,${alpha*.22})`;ctx.beginPath();ctx.arc(p.x,p.y,6,0,TAU);ctx.stroke();}
    });
    ctx.restore();
  }

  /* Functional data science laboratory / three distinct synthetic experiments. */
  const lab = document.getElementById('lab-console');
  const scatterCanvas = document.getElementById('lab-scatter');
  const signalCanvas = document.getElementById('lab-signal');
  const count = document.getElementById('lab-count');
  const modeStat = document.getElementById('lab-mode-stat');
  const modeLabel = document.getElementById('lab-mode-label');
  const modeShort = document.getElementById('scatter-mode-short');
  const legend = document.getElementById('scatter-legend');
  const histogram = document.getElementById('lab-histogram');
  const signalValue = document.getElementById('signal-value');
  const toggle = document.getElementById('lab-toggle');
  const reset = document.getElementById('lab-reset');
  const footer = document.getElementById('lab-footer-status');
  const scatterShell = document.getElementById('scatter-shell');
  const crosshair = document.getElementById('scatter-crosshair');
  const coords = document.getElementById('scatter-coords');
  if (!lab || !scatterCanvas || !signalCanvas) return;

  const modes = {
    clusters: {label:'Pattern groups', short:'CLUSTER VIEW', stat:'03', keys:['Cluster A','Cluster B','Cluster C']},
    regression: {label:'Fitted line',short:'REGRESSION VIEW', stat:'01', keys:['Sample points','Linear fit']},
    anomalies: {label:'Outlier analysis',short:'ANOMALY VIEW',stat:'02',keys:['Typical samples','Outliers']}
  };
  let mode='clusters', isPaused=reduceMotion.matches, labVisible=false;
  let points=[], signals=[], total=0, lastData=0, frameId=null, lastDraw=0;
  let signalPhase=0;
  const maxPoints=180, maxSignals=72;

  function generatePoint(now=performance.now()) {
    let x=0,y=0,c=0;
    if(mode==='clusters') {
      const centers=[[.25,.69],[.66,.72],[.59,.26]];
      c=Math.floor(rand()*3);
      x=centers[c][0]+gauss()*.085; y=centers[c][1]+gauss()*.083;
    } else if (mode==='regression') {
      x=rand()*.91+.045;
      y=.18 + .63*x + gauss()*.075;
      c=0;
    } else {
      const anomaly=rand()<.13;
      c=anomaly?1:0;
      if (anomaly) {x=.08+rand()*.84;y=.08+rand()*.84;}
      else {x=.5+gauss()*.115;y=.53+gauss()*.12;}
    }
    return {x:clamp(x,.045,.96),y:clamp(y,.045,.94),c,birth:now,phase:rand()*TAU};
  }
  function addPoint(now) {
    points.push(generatePoint(now));
    if(points.length>maxPoints)points.shift();
    total++;
    const v = clamp(.5+.25*Math.sin(signalPhase*.45)+.14*Math.sin(signalPhase*1.73)+gauss()*.045,.05,.95);
    signalPhase+=.27;
    signals.push(v);
    if(signals.length>maxSignals) signals.shift();
    if(count) count.textContent=String(total).padStart(3,'0');
    if(signalValue)signalValue.textContent=v.toFixed(2);
    updateHistogram();
  }
  function updateHistogram(){
    if(!histogram)return;
    const bins=Array(10).fill(0);
    points.forEach(p=>bins[Math.min(9,Math.floor(p.x*10))]++);
    const max=Math.max(1,...bins);
    Array.from(histogram.children).forEach((bar,i)=>{
      const fill=bar.firstElementChild;
      if(fill) fill.style.height = `${Math.max(8,(bins[i]/max)*100)}%`;
      bar.setAttribute('title',`Bin ${i+1}: ${bins[i]} generated samples`);
    });
  }
  function updateLabels(){
    const m=modes[mode];
    modeStat.textContent=m.stat;modeLabel.textContent=m.label;modeShort.textContent=m.short;
    legend.innerHTML=m.keys.map((t,i)=>`<span><i style="--key:${colors[mode==='regression'&&i===1?1:i]}"></i>${t}</span>`).join('');
    lab.querySelectorAll('[data-lab-mode]').forEach(btn => {
      const active = btn.dataset.labMode === mode;
      btn.classList.toggle('is-active',active);
      btn.setAttribute('aria-pressed',String(active));
    });
  }
  function resetSamples(){
    points=[];signals=[];total=0;signalPhase=0;lastData=performance.now();
    for (let i=0;i<52;i++) addPoint(lastData-i*90);
    updateLabels();
    drawLab(lastData);
  }
  function drawGrid(ctx,w,h,pad){
    ctx.save();
    ctx.strokeStyle='rgba(178,206,253,.08)';ctx.lineWidth=1;
    for(let i=0;i<=10;i++) {
      const x=pad+(w-2*pad)*i/10;
      ctx.beginPath();ctx.moveTo(x,pad);ctx.lineTo(x,h-pad);ctx.stroke();
    }
    for(let i=0;i<=7;i++){
      const y=pad+(h-2*pad)*i/7;
      ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(w-pad,y);ctx.stroke();
    }
    ctx.strokeStyle='rgba(147,238,226,.24)';
    ctx.beginPath();ctx.moveTo(pad,h-pad);ctx.lineTo(w-pad,h-pad);ctx.moveTo(pad,h-pad);ctx.lineTo(pad,pad);ctx.stroke();
    ctx.restore();
  }
  function drawScatter(now) {
    const {ctx,w,h}=highDpi(scatterCanvas); if(!ctx)return;
    ctx.clearRect(0,0,w,h);
    const pad=Math.max(27,Math.min(43,w*.075));
    const px=x=>pad+x*(w-pad*2),py=y=>pad+(1-y)*(h-pad*2);
    drawGrid(ctx,w,h,pad);
    if(mode==='clusters'){
      const centers=[[.25,.69],[.66,.72],[.59,.26]];
      centers.forEach((p,i)=>{
        const x=px(p[0]),y=py(p[1]);
        const r=38+3*Math.sin(now*.001+i);
        ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.strokeStyle=`${colors[i]}23`;ctx.lineWidth=1;ctx.stroke();
        ctx.beginPath();ctx.arc(x,y,11,0,TAU);ctx.strokeStyle=`${colors[i]}99`;ctx.setLineDash([3,5]);ctx.stroke();ctx.setLineDash([]);
        ctx.strokeStyle=colors[i];ctx.lineWidth=1.2;
        ctx.beginPath();ctx.moveTo(x-7,y);ctx.lineTo(x+7,y);ctx.moveTo(x,y-7);ctx.lineTo(x,y+7);ctx.stroke();
      });
    } else if(mode==='regression' && points.length>2) {
      const n=points.length;
      let sx=0,sy=0,sxy=0,sxx=0;
      points.forEach(p=>{sx+=p.x;sy+=p.y;sxy+=p.x*p.y;sxx+=p.x*p.x;});
      const den=n*sxx-sx*sx;
      if(Math.abs(den)>1e-8){
        const slope=(n*sxy-sx*sy)/den;
        const intercept=(sy-slope*sx)/n;
        ctx.save();ctx.shadowBlur=18;ctx.shadowColor='rgba(187,170,255,.6)';
        ctx.strokeStyle='#bdaeff';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(px(0),py(clamp(intercept,0,1)));ctx.lineTo(px(1),py(clamp(intercept+slope,0,1)));ctx.stroke();ctx.restore();
      }
    } else if(mode==='anomalies') {
      const midx=px(.5),midy=py(.53);
      ctx.save();ctx.setLineDash([5,7]);ctx.strokeStyle='rgba(130,242,223,.35)';
      ctx.beginPath();ctx.ellipse(midx,midy,(w-pad*2)*.28,(h-pad*2)*.29,0,0,TAU);ctx.stroke();ctx.restore();
    }
    points.forEach((p,i)=>{
      const age=Math.max(0,now-p.birth);
      const glow = age<1200 ? 1-age/1200 : 0;
      const x=px(p.x),y=py(p.y);
      const color=colors[mode==='regression'?0:p.c];
      const rad=mode==='anomalies'&&p.c===1?4.8:2.9;
      if(glow>.02){
        ctx.beginPath();ctx.arc(x,y,rad+glow*13,0,TAU);
        ctx.strokeStyle=mode==='anomalies'&&p.c===1?`rgba(255,185,214,${glow*.42})`:`rgba(144,246,227,${glow*.25})`;
        ctx.lineWidth=1.3;ctx.stroke();
      }
      ctx.fillStyle=color;ctx.globalAlpha=.47+glow*.50;
      ctx.beginPath();ctx.arc(x,y,rad+glow*1.4,0,TAU);ctx.fill();ctx.globalAlpha=1;
      if(p.c===1 && mode==='anomalies'){
        ctx.strokeStyle='rgba(255,210,229,.48)';ctx.lineWidth=1;
        ctx.beginPath();ctx.arc(x,y,rad+4,0,TAU);ctx.stroke();
      }
    });
    // Shimmering browser-local scan line, not an actual sensor/feed.
    const scanX=pad+((now*.00007)%1)*(w-2*pad);
    const scanGrad=ctx.createLinearGradient(scanX-33,0,scanX+15,0);
    scanGrad.addColorStop(0,'rgba(122,244,222,0)');scanGrad.addColorStop(.75,'rgba(122,244,222,.07)');scanGrad.addColorStop(1,'rgba(122,244,222,0)');
    ctx.fillStyle=scanGrad;ctx.fillRect(scanX-33,pad,48,h-2*pad);
  }
  function drawSignal(now){
    const {ctx,w,h}=highDpi(signalCanvas);if(!ctx)return;
    ctx.clearRect(0,0,w,h);
    const padX=6,padY=15;
    ctx.strokeStyle='rgba(143,218,231,.13)';ctx.lineWidth=1;
    for(let i=0;i<=3;i++){const y=padY+(h-2*padY)*i/3;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
    if(signals.length<2)return;
    const step=(w-padX*2)/(maxSignals-1);
    const start=Math.max(0,maxSignals-signals.length);
    const yFor=v=>h-padY-(h-padY*2)*v;
    const drawPath=()=>{
      ctx.beginPath();signals.forEach((v,i)=>{
        const x=padX+(start+i)*step,y=yFor(v);
        i?ctx.lineTo(x,y):ctx.moveTo(x,y);
      });
    };
    const gradient=ctx.createLinearGradient(0,0,0,h);
    gradient.addColorStop(0,'rgba(123,242,229,.28)');gradient.addColorStop(1,'rgba(123,242,229,0)');
    drawPath();
    const last=signals[signals.length-1];
    const xLast=padX+(start+signals.length-1)*step;
    ctx.lineTo(xLast,h);ctx.lineTo(padX+start*step,h);ctx.closePath();ctx.fillStyle=gradient;ctx.fill();
    drawPath();ctx.strokeStyle='#7cf5e3';ctx.lineWidth=2.2;ctx.lineJoin='round';ctx.lineCap='round';ctx.shadowBlur=11;ctx.shadowColor='rgba(90,235,220,.5)';ctx.stroke();ctx.shadowBlur=0;
    const yLast=yFor(last);
    ctx.beginPath();ctx.arc(xLast,yLast,4,0,TAU);ctx.fillStyle='#e9fff9';ctx.fill();
    ctx.beginPath();ctx.arc(xLast,yLast,8+Math.sin(now*.005)*2,0,TAU);ctx.strokeStyle='rgba(115,253,234,.27)';ctx.stroke();
  }
  function drawLab(time) {drawScatter(time);drawSignal(time);}

  function syncPauseUI(){
    const active=!isPaused;
    lab.classList.toggle('lab-is-paused',isPaused);
    toggle.setAttribute('aria-pressed',String(isPaused));
    toggle.querySelector('.control-symbol').textContent=active?'Ⅱ':'▶';
    toggle.querySelector('.control-label').textContent=active?'Pause stream':'Resume stream';
    footer.textContent=active?'LIVE GENERATION ACTIVE':'STREAM PAUSED';
    if(active) lastData=performance.now();
  }
  lab.querySelectorAll('[data-lab-mode]').forEach(b=>b.addEventListener('click',()=>{
    if(b.dataset.labMode===mode)return;
    mode=b.dataset.labMode;
    resetSamples();
  }));
  toggle.addEventListener('click',()=>{isPaused=!isPaused;syncPauseUI();drawLab(performance.now());schedule();});
  reset.addEventListener('click',()=>{resetSamples();schedule();});

  // Cursor readout: coordinates from the actual chart region.
  if(finePointer && scatterShell){
    scatterShell.addEventListener('pointermove',e=>{
      const r=scatterCanvas.getBoundingClientRect();
      const x=clamp((e.clientX-r.left)/r.width,0,1),y=clamp(1-(e.clientY-r.top)/r.height,0,1);
      crosshair.style.setProperty('--cursor-x',`${clamp((e.clientX-r.left),18,r.width-20)}px`);
      crosshair.style.setProperty('--cursor-y',`${clamp((e.clientY-r.top),18,r.height-20)}px`);
      coords.textContent=`x: ${x.toFixed(2)} / y: ${y.toFixed(2)}`;
      crosshair.classList.add('is-visible');
    },{passive:true});
    scatterShell.addEventListener('pointerleave',()=>crosshair.classList.remove('is-visible'));
  }

  if ('IntersectionObserver' in window) {
    const visibility = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.target===lab)labVisible=entry.isIntersecting;
        if(entry.target===heroComposition)heroVisible=entry.isIntersecting;
      });
      schedule();
    },{rootMargin:'130px',threshold:0});
    visibility.observe(lab);
    if(heroComposition)visibility.observe(heroComposition);
  } else {labVisible=true;heroVisible=true;}

  function shouldRun(){return !document.hidden && !reduceMotion.matches && (heroVisible || (labVisible && !isPaused));}
  function frame(t){
    frameId=null;
    if(document.hidden || reduceMotion.matches) return;
    if(t-lastDraw>=32){
      if(heroVisible)renderNeural(t);
      if(labVisible && !isPaused){
        const passed=Math.min(1000,Math.max(0,t-lastData));
        if(passed>220){
          const ticks=Math.min(5,Math.floor(passed/220));
          for(let i=0;i<ticks;i++)addPoint(t);
          lastData=t;
        }
        drawLab(t);
      }
      lastDraw=t;
    }
    if(shouldRun())frameId=requestAnimationFrame(frame);
  }
  function schedule(){
    if(frameId!==null && !shouldRun()){cancelAnimationFrame(frameId);frameId=null;return;}
    if(frameId===null && shouldRun()){lastDraw=0;lastData=performance.now();frameId=requestAnimationFrame(frame);}
  }
  document.addEventListener('visibilitychange',schedule);
  reduceMotion.addEventListener?.('change',()=>{
    if(reduceMotion.matches){isPaused=true;syncPauseUI();}
    schedule();renderNeural(performance.now());drawLab(performance.now());
  });
  const resizeObserver='ResizeObserver' in window ? new ResizeObserver(()=>{
    renderNeural(performance.now());drawLab(performance.now());
  }) : null;
  [neuralCanvas,scatterCanvas,signalCanvas].filter(Boolean).forEach(el=>resizeObserver?.observe(el));
  if(!resizeObserver)window.addEventListener('resize',()=>{renderNeural(performance.now());drawLab(performance.now());},{passive:true});

  resetSamples();syncPauseUI();renderNeural(performance.now());drawLab(performance.now());schedule();
})();
