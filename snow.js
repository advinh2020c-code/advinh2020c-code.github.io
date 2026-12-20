/* =========================================================
   HIỆU ỨNG TUYẾT RƠI GIÁNG SINH ❄
   - 3 lớp chiều sâu (xa nhỏ & mờ → gần to & bokeh), có bông tuyết pha lê 6 cánh
   - Gió thay đổi nhẹ theo thời gian, đẩy theo chuột/ngón tay
   - Tự đổi màu theo giao diện Sáng / Tối
   - Nút bật/tắt trên header, nhớ lựa chọn, tôn trọng "giảm chuyển động"
========================================================= */
(function(){
  'use strict';
  const KEY='sv_snow';
  const btn=document.getElementById('snowBtn');
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDark=()=>document.documentElement.getAttribute('data-theme')==='dark';
  const isEN=()=>document.documentElement.lang==='en';

  /* ---------- canvas ---------- */
  const cv=document.createElement('canvas');
  cv.id='snowCanvas';
  cv.setAttribute('aria-hidden','true');
  document.body.appendChild(cv);
  const ctx=cv.getContext('2d');
  let W=0,H=0,DPR=1;

  /* ---------- sprite (vẽ sẵn 1 lần, sau đó chỉ drawImage → rất nhẹ) ---------- */
  const S=96;
  const mk=draw=>{const c=document.createElement('canvas');c.width=c.height=S;draw(c.getContext('2d'));return c};
  let SPR={};
  function buildSprites(){
    const dark=isDark(), m=S/2;
    // chấm tuyết tròn mềm
    const dot=mk(g=>{
      const gr=g.createRadialGradient(m,m,0,m,m,m);
      gr.addColorStop(0,'rgba(255,255,255,1)');
      gr.addColorStop(.5,dark?'rgba(255,255,255,.92)':'rgba(250,253,255,.97)');
      gr.addColorStop(.82,dark?'rgba(214,232,255,.35)':'rgba(140,178,212,.55)');
      gr.addColorStop(1,'rgba(200,225,255,0)');
      g.fillStyle=gr;g.beginPath();g.arc(m,m,m,0,7);g.fill();
    });
    // bokeh: bông tuyết gần ống kính, nhoè
    const blur=mk(g=>{
      const gr=g.createRadialGradient(m,m,0,m,m,m);
      gr.addColorStop(0,dark?'rgba(255,255,255,.85)':'rgba(255,255,255,.95)');
      gr.addColorStop(.6,dark?'rgba(230,242,255,.5)':'rgba(190,215,238,.55)');
      gr.addColorStop(1,'rgba(220,235,255,0)');
      g.fillStyle=gr;g.beginPath();g.arc(m,m,m,0,7);g.fill();
    });
    // pha lê 6 cánh
    const crystal=mk(g=>{
      g.translate(m,m);
      g.lineCap='round';
      g.strokeStyle=dark?'rgba(255,255,255,.95)':'rgba(255,255,255,1)';
      g.shadowColor=dark?'rgba(190,220,255,.95)':'rgba(70,120,170,.9)';
      g.shadowBlur=dark?7:5;
      for(let i=0;i<6;i++){
        g.save();g.rotate(i*Math.PI/3);
        g.lineWidth=3.2;
        g.beginPath();g.moveTo(0,0);g.lineTo(0,-34);g.stroke();
        g.lineWidth=2.4;
        g.beginPath();g.moveTo(-9,-27);g.lineTo(0,-19);g.lineTo(9,-27);g.stroke();
        g.beginPath();g.moveTo(-6,-16);g.lineTo(0,-10);g.lineTo(6,-16);g.stroke();
        g.restore();
      }
      g.shadowBlur=0;g.fillStyle='#fff';g.beginPath();g.arc(0,0,4,0,7);g.fill();
    });
    SPR={dot,blur,crystal};
  }

  /* ---------- bông tuyết ---------- */
  let flakes=[];
  function makeFlake(initial){
    const d=Math.pow(Math.random(),1.55);          // 0 = xa, 1 = gần (lệch về phía xa cho tự nhiên)
    const f={d};
    f.x=Math.random()*W;
    f.y=initial?Math.random()*H:-20-Math.random()*H*.2;
    f.r=1.6+d*6.2;                                   // bán kính vẽ
    f.vy=22+d*70+Math.random()*14;                   // tốc độ rơi (px/s)
    f.amp=8+Math.random()*22*(.4+d);                 // biên độ lắc ngang
    f.freq=.5+Math.random()*1.1;
    f.ph=Math.random()*6.283;
    f.rot=Math.random()*6.283;
    f.rs=(Math.random()-.5)*1.4;
    f.a=.38+d*.5+Math.random()*.12;
    if(d>.8)      f.type=Math.random()<.55?'crystal':'blur';
    else if(d>.55)f.type=Math.random()<.12?'crystal':'dot';
    else          f.type='dot';
    if(f.type==='crystal'){f.r=Math.max(f.r,5+d*5);f.a=.8}
    if(f.type==='blur'){f.r*=1.5;f.a*=.62}
    return f;
  }
  function targetCount(){
    const n=Math.round(W*H/9500);
    return Math.max(55,Math.min(W<700?95:210,n));
  }
  function fit(){
    DPR=Math.min(devicePixelRatio||1,2);
    W=innerWidth;H=innerHeight;
    cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);
    cv.style.width=W+'px';cv.style.height=H+'px';
    ctx.setTransform(DPR,0,0,DPR,0,0);
    const n=targetCount();
    while(flakes.length<n)flakes.push(makeFlake(true));
    if(flakes.length>n)flakes.length=n;
    flakes.forEach(f=>{if(f.x>W)f.x=Math.random()*W});
  }

  /* ---------- gió & tương tác ---------- */
  const MOUSE_WIND=false;   // true = rê chuột / vuốt ngón tay sẽ thổi tuyết bay theo
  let mouseWind=0,lastPX=null,lastPT=0;
  MOUSE_WIND&&addEventListener('pointermove',e=>{
    const t=performance.now();
    if(lastPX!==null&&t>lastPT){
      const v=(e.clientX-lastPX)/(t-lastPT)*1000;          // px/s
      mouseWind+=Math.max(-90,Math.min(90,v*.05));
      mouseWind=Math.max(-160,Math.min(160,mouseWind));
    }
    lastPX=e.clientX;lastPT=t;
  },{passive:true});
  let lastScroll=scrollY,scrollKick=0;
  addEventListener('scroll',()=>{
    const dy=scrollY-lastScroll;lastScroll=scrollY;
    scrollKick=Math.max(-300,Math.min(300,scrollKick+dy*.6));  // cuộn trang → tuyết "bay" ngược nhẹ
  },{passive:true});

  /* ---------- tuyết đọng ở đáy màn hình (dày dần theo thời gian) ---------- */
  const PILE_MAX=30, PILE_GROW_SEC=120;
  let pileT=0;
  function drawPile(grow){
    if(grow<=.02)return;
    const dark=isDark(), step=10, n=Math.ceil(W/step)+2;
    const hMax=(10+PILE_MAX*grow);
    ctx.save();
    ctx.globalAlpha=fade;
    ctx.beginPath();ctx.moveTo(-step,H+2);
    const pts=[];
    for(let i=0;i<n;i++){
      const x=i*step-step;
      const wave=.55+.28*Math.sin(x*.011+1.3)+.17*Math.sin(x*.037+.4)+.08*Math.sin(x*.09+time*.15);
      pts.push([x,H-hMax*wave*Math.min(1,grow*1.6)]);
    }
    ctx.lineTo(pts[0][0],pts[0][1]);
    for(let i=1;i<pts.length-1;i++){
      const mx=(pts[i][0]+pts[i+1][0])/2, my=(pts[i][1]+pts[i+1][1])/2;
      ctx.quadraticCurveTo(pts[i][0],pts[i][1],mx,my);
    }
    ctx.lineTo(W+step,H+2);ctx.closePath();
    const g=ctx.createLinearGradient(0,H-hMax,0,H);
    g.addColorStop(0,'rgba(255,255,255,.98)');
    g.addColorStop(1,dark?'rgba(205,224,246,.92)':'rgba(214,230,246,.95)');
    ctx.fillStyle=g;
    ctx.shadowColor=dark?'rgba(190,220,255,.55)':'rgba(70,115,160,.38)';
    ctx.shadowBlur=dark?14:9;ctx.shadowOffsetY=-1;
    ctx.fill();
    ctx.restore();
  }

  /* ---------- vòng lặp ---------- */
  let on=false,raf=0,last=0,fade=0,time=0;
  function frame(now){
    raf=requestAnimationFrame(frame);
    let dt=(now-last)/1000;last=now;
    if(dt>.05)dt=.05;if(dt<=0)return;
    time+=dt;
    fade+=((on?1:0)-fade)*Math.min(1,dt*2.6);
    if(!on&&fade<.01){stop();ctx.clearRect(0,0,W,H);return}

    const wind=Math.sin(time*.23)*20+Math.sin(time*.71+1.7)*9+mouseWind;
    mouseWind*=Math.exp(-dt*1.4);
    scrollKick*=Math.exp(-dt*3);

    ctx.clearRect(0,0,W,H);
    for(let i=0;i<flakes.length;i++){
      const f=flakes[i], k=.35+f.d*.9;
      f.ph+=f.freq*dt;
      f.x+=(wind*k+Math.cos(f.ph)*f.amp*f.freq)*dt;
      f.y+=(f.vy-scrollKick*f.d*.5)*dt;
      f.rot+=f.rs*dt;
      if(f.y>H+30){Object.assign(f,makeFlake(false));f.y=-20}
      else if(f.y<-60&&scrollKick>0){f.y=H+20}
      if(f.x>W+30)f.x=-30;else if(f.x<-30)f.x=W+30;

      const tw=f.type==='crystal'?.85+Math.sin(time*2+f.ph)*.15:1;   // lấp lánh nhẹ
      ctx.globalAlpha=f.a*fade*tw;
      const s=f.r;
      if(f.type==='crystal'){
        ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.rot);
        ctx.drawImage(SPR.crystal,-s,-s,s*2,s*2);ctx.restore();
      }else{
        ctx.drawImage(SPR[f.type],f.x-s,f.y-s,s*2,s*2);
      }
    }
    ctx.globalAlpha=1;
    pileT=Math.min(PILE_GROW_SEC,pileT+dt*(on?1:-3));
    pileT=Math.max(0,pileT);
    const gr=pileT/PILE_GROW_SEC;
    drawPile(gr*gr*(3-2*gr));   // tăng mượt
  }
  function start(){if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
  function stop(){cancelAnimationFrame(raf);raf=0}

  /* ---------- dây đèn Giáng sinh trên header ---------- */
  const hdr=document.getElementById('header');
  const lights=document.createElement('div');
  lights.className='xmas-lights';lights.setAttribute('aria-hidden','true');
  hdr&&hdr.insertBefore(lights,hdr.firstChild);
  const BULBS=['#e5484d','#f2b84b','#3fb27f','#4ea3e0','#e873a8'];
  function buildLights(){
    const w=innerWidth, gap=w<700?34:46, seg=4, n=Math.ceil(w/gap)+1;
    const y=x=>{const f=((x/gap)%seg)/seg;return 5+Math.sin(Math.PI*f)*11};
    let d='M0 '+y(0).toFixed(1), html='';
    for(let x=gap/2;x<=w+gap;x+=gap/2) d+=' L'+x.toFixed(1)+' '+y(x).toFixed(1);
    for(let i=0;i<n;i++){
      const x=i*gap, yy=y(x);
      html+='<i class="bulb" style="left:'+x.toFixed(1)+'px;top:'+(yy+1).toFixed(1)+'px;--c:'+BULBS[i%BULBS.length]+';--dl:'+((i%3)*.45).toFixed(2)+'s"></i>';
    }
    lights.innerHTML='<svg width="'+w+'" height="30" viewBox="0 0 '+w+' 30" preserveAspectRatio="none"><path d="'+d+'"/></svg>'+html;
  }
  buildLights();

  /* ---------- bật / tắt ---------- */
  function label(){
    if(!btn)return;
    const t=isEN()?(on?'Turn off Christmas effects':'Turn on Christmas effects'):(on?'Tắt hiệu ứng Giáng sinh':'Bật hiệu ứng Giáng sinh');
    btn.title=t;btn.setAttribute('aria-label',t);
    btn.setAttribute('aria-pressed',on?'true':'false');
  }
  function set(v,save){
    on=v;
    if(save){try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}}
    label();
    document.body.classList.toggle('xmas-on',v);
    if(v){cv.classList.add('show');start()}
    else{cv.classList.remove('show')}   // frame() sẽ tự dừng khi đã mờ hết
  }
  btn&&btn.addEventListener('click',()=>set(!on,true));

  /* ---------- sự kiện hệ thống ---------- */
  buildSprites();fit();
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{fit();buildLights()},120)});
  new MutationObserver(buildSprites).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)stop();else if(on||fade>.01)start();
  });

  let saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
  set(saved===null?!reduceMotion:saved==='1',false);
})();
