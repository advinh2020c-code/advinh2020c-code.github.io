(()=>{
  // Bìa sách cạnh các mốc thời gian
  document.querySelectorAll('.tl').forEach(el=>{
    const t=el.querySelector('h3').textContent;
    const alias={'Dế Mèn và Chí Phèo':'Dế Mèn phiêu lưu ký','Hoa vàng lên màn ảnh':'Tôi thấy hoa vàng trên cỏ xanh','Mắt biếc lên phim':'Mắt biếc'};
    const p=PRODUCTS.find(x=>x.name===(alias[t]||t));
    if(p) el.insertAdjacentHTML('afterbegin',`<a class="tl-cover" href="#product-${p.id}">${art(p)}</a>`);
  });

  // Hoa mai, hoa đào rơi (tự tắt nếu máy bật giảm chuyển động)
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box=document.createElement('div'); box.className='petals'; box.setAttribute('aria-hidden','true');
  for(let i=0;i<14;i++) box.innerHTML+=`<i style="left:${Math.random()*95}%;background:${i%2?'#f2c230':'#ee8fa6'};animation-duration:${9+Math.random()*8}s;animation-delay:-${Math.random()*15}s"></i>`;
  document.body.append(box);
})();

// Cành mai (góc trên phải) và cành đào (góc dưới trái)
(()=>{
  const flower=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(a=>`<ellipse cy="-9" rx="7" ry="9.5" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="3.5" fill="#a8552f"/></g>`;
  const branch=(name,color)=>{
    const d=document.createElementNS('http://www.w3.org/2000/svg','svg');
    d.setAttribute('viewBox','0 0 300 200'); d.setAttribute('class','branch '+name); d.setAttribute('aria-hidden','true');
    d.innerHTML='<g fill="none" stroke="#8a6440" stroke-linecap="round"><path d="M305 20C240 30 215 75 160 80S80 105 25 150" stroke-width="6"/><path d="M225 50C200 90 190 120 150 140M160 80C130 55 110 50 80 55M90 103C85 125 70 135 60 137" stroke-width="3"/></g>'
      +[[250,34,1.2],[205,72,1],[150,140,1.15],[175,115,.7],[160,80,1.3],[80,55,1],[115,54,.7],[25,150,.9],[90,103,1.1],[60,137,.7]].map(([x,y,s])=>flower(x,y,s,color)).join('');
    document.body.append(d);
  };
  branch('mai','#f2c230'); branch('dao','#ee8fa6');
})();

// Đầu trang: 3 cuốn sách xòe hình quạt (đổi số id để chọn cuốn khác)
(()=>{
  const old=document.getElementById('heroArch'); if(!old) return;
  const fan=document.createElement('div'); fan.className='fan'; fan.id='heroArch';
  fan.innerHTML=[[4,'left'],[11,'right'],[1,'mid']].map(([id,pos])=>{
    const p=PRODUCTS.find(x=>x.id===id);
    return `<a class="fan-book ${pos}" href="#product-${id}" aria-label="${p.name}">${art(p)}</a>`;
  }).join('');
  old.replaceWith(fan);
})();
